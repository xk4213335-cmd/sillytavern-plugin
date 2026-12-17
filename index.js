import { readRoles } from './roles.js';
// Native SillyTavern UI extension. The editor is loaded only on explicit open.
const studioURL = new URL('./studio/index.html?v=1.2.0', import.meta.url);
const host = document.body;
const make = (tag, attrs = {}, label) => {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, val);
    if (label !== undefined) node.textContent = label;
    return node;
};
const logo = () => make('i', { class: 'fa-solid fa-feather-pointed', 'aria-hidden': 'true' });
const action = (id, label) => {
    const button = make('button', { id, type: 'button', 'aria-label': label });
    button.append(logo(), make('span', {}, label));
    return button;
};

async function install() {
    if (document.getElementById('paperly-st-open')) return;
    let scope = 'local';
    try {
        const users = await import('../../../user.js');
        scope = users.getCurrentUserHandle?.() || users.currentUser?.handle || scope;
    } catch { /* Older single-user releases. */ }
    const key = 'paperly-st:selection:' + scope;
    let enabled = true;
    try { enabled = localStorage.getItem(key) !== 'off'; } catch {}
    const pop = action('paperly-st-open', 'Paperly 排版');
    pop.hidden = true;
    const shell = make('dialog', { id: 'paperly-st-shell', 'aria-label': 'Paperly 排版工作室' });
    const back = make('button', { type: 'button', 'aria-label': '关闭 Paperly，返回聊天' }, '‹  返回酒馆');
    const bar = make('div', { class: 'paperly-st-bar', tabindex: '-1', autofocus: '' });
    bar.append(back, make('span', {}, 'Paperly'), make('small', {}, '本机工作室'));
    const body = make('div', { class: 'paperly-st-body' });
    const info = make('div', { class: 'paperly-st-load', role: 'status' });
    const retry = make('button', { type: 'button' }, '重新加载');
    shell.append(bar, body);
    host.append(pop, shell);
    let frame, ready, pending = '', previous, expiry;
    function fail() {
        if (ready) return;
        info.replaceChildren('工作室加载失败，请检查扩展目录是否完整。', retry);
    }
    function boot() {
        clearTimeout(expiry);
        ready = null;
        info.textContent = '正在打开 Paperly…';
        frame = make('iframe', { title: 'Paperly 图文工作室', allow: 'clipboard-write', referrerpolicy: 'no-referrer' });
        frame.dataset.paperlyScope = scope;
        frame.src = studioURL.href;
        body.replaceChildren(frame, info);
        frame.addEventListener('error', fail, { once: true });
        expiry = setTimeout(fail, 20000);
    }
    retry.onclick = boot;
    async function deliver() {
        if (!ready || !shell.open) return;
        const job = pending;
        if (!job) return;
        const roles = await job.roles;
        if (pending !== job || !shell.open || !ready) return;
        pending = '';
        ready.open(job.text, roles);
    }
    // No message listener on the global window and no excerpts in a URL.
    shell.addEventListener('paperly:ready', event => {
        if (event.target !== frame || !frame.contentWindow?.paperlyLocal) return;
        clearTimeout(expiry);
        ready = frame.contentWindow.paperlyLocal;
        info.remove();
        deliver();
    });
    function open(text = '', source) {
        pending = { text, roles: readRoles(source).catch(() => ({})) };
        previous = document.activeElement;
        pop.hidden = true;
        if (!shell.open) shell.showModal();
        if (!frame) boot();
        else deliver();
    }
    function close() {
        if (!shell.open) return;
        pending = '';
        ready?.pause();
        shell.close();
        if (previous?.isConnected && previous !== pop) previous.focus?.({ preventScroll: true });
    }
    back.onclick = close;
    shell.oncancel = event => { event.preventDefault(); close(); };
    shell.addEventListener('paperly:close', event => { if (event.target === frame) close(); });
    document.addEventListener('keydown', event => {
        if (shell.open && event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            close();
        }
    }, true);

    // Limit the selection to a single rendered message. Ignore composers,
    // settings, translation widgets and other selected text on the page.
    function selection() {
        if (!enabled || shell.open) return;
        const sel = window.getSelection();
        if (!sel || sel.rangeCount !== 1 || sel.isCollapsed) return;
        const range = sel.getRangeAt(0);
        const message = node => (node.nodeType === 1 ? node : node.parentElement)?.closest('#chat .mes .mes_text');
        const source = message(range.startContainer);
        if (!source || !source.isConnected || message(range.endContainer) !== source) return;
        return { sel, range, source };
    }
    let raf = 0;
    function place() {
        raf = 0;
        const current = selection();
        if (!current) { pop.hidden = true; return; }
        const { range } = current;
        const vv = window.visualViewport;
        const x = vv?.offsetLeft || 0, y = vv?.offsetTop || 0;
        const right = x + (vv?.width || innerWidth), bottom = y + (vv?.height || innerHeight);
        const rects = Array.from(range.getClientRects()).filter(r => r.width && r.height && r.bottom > y && r.top < bottom && r.left < right && r.right > x);
        if (!rects.length) { pop.hidden = true; return; }
        const start = rects[0], end = rects.at(-1);
        pop.hidden = false;
        const w = pop.offsetWidth, h = pop.offsetHeight;
        const below = end.bottom + 16;
        // Leave breathing room above native iOS selection handles and menus.
        const top = below + h < bottom - 12 ? below : start.top - h - 56;
        pop.style.top = Math.max(y + 9, Math.min(bottom - h - 12, top < y ? bottom - h - 14 : top)) + 'px';
        pop.style.left = Math.max(x + 9, Math.min(right - w - 9, (end.left + end.right - w) / 2)) + 'px';
    }
    function schedule() {
        if (!raf && (!pop.hidden || selection())) raf = requestAnimationFrame(place);
    }
    document.addEventListener('selectionchange', schedule);
    document.addEventListener('scroll', schedule, { capture: true, passive: true });
    window.addEventListener('resize', schedule);
    window.visualViewport?.addEventListener('resize', schedule);
    window.visualViewport?.addEventListener('scroll', schedule);
    function importSelected() {
        const current = selection();
        if (!current) return;
        const text = current.sel.toString();
        if (!text.trim()) return;
        current.sel.removeAllRanges();
        open(text, current.source);
    }
    // Prevent WebKit dismissing the selection before click.
    let press;
    pop.onpointerdown = event => {
        if (event.button !== 0) return;
        if (event.isPrimary && event.pointerType !== 'mouse') {
            press = { id: event.pointerId, x: event.clientX, y: event.clientY };
        }
        event.preventDefault();
        event.stopPropagation();
    };
    pop.onpointercancel = () => { press = null; };
    pop.onpointerup = event => {
        if (press?.id !== event.pointerId) return;
        const distance = Math.hypot(press.x - event.clientX, press.y - event.clientY);
        press = null;
        if (distance > 12) return;
        event.preventDefault();
        event.stopPropagation();
        importSelected();
    };
    pop.onmousedown = event => event.preventDefault();
    pop.onclick = event => { event.stopPropagation(); importSelected(); };

    function mount() {
        const settings = document.querySelector('#extensions_settings2, #extensions_settings');
        const menu = document.querySelector('#extensionsMenu');
        if (settings && !document.getElementById('paperly-st-panel')) {
            const panel = make('div', { id: 'paperly-st-panel', class: 'extension_container' });
            const launch = action('paperly-st-launch', 'Paperly 排版');
            launch.className = 'menu_button menu_button_icon';
            launch.onclick = () => open();
            const label = make('label', { class: 'checkbox_label' });
            const checkbox = make('input', { type: 'checkbox' });
            checkbox.checked = enabled;
            checkbox.onchange = () => {
                enabled = checkbox.checked;
                try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
                schedule();
            };
            label.append(checkbox, '选中聊天正文时显示排版按钮');
            panel.append(launch, label);
            settings.append(panel);
        }
        if (menu && !document.getElementById('paperly-st-wand')) {
            const item = make('div', { class: 'extension_container' });
            const launch = action('paperly-st-wand', 'Paperly 排版');
            launch.className = 'list-group-item flex-container flexGap5';
            launch.onclick = () => open();
            item.append(launch);
            menu.append(item);
        }
        return settings && menu;
    }
    if (!mount()) {
        const observer = new MutationObserver(() => { if (mount()) observer.disconnect(); });
        observer.observe(host, { childList: true, subtree: true });
        setTimeout(() => observer.disconnect(), 60000);
    }
}
install().catch(error => console.error('Paperly 初始化失败', error));
