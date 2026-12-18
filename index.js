import { readRoles } from './roles.js';
// Native SillyTavern UI extension. The editor is loaded only on explicit open.
const studioURL = new URL('./studio/index.html?v=1.4.0', import.meta.url);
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
    const positionKey = 'paperly-st:position:' + scope;
    let side = 'above', gap = 56;
    try {
        const saved = JSON.parse(localStorage.getItem(positionKey));
        if (saved?.side === 'below') side = 'below';
        if (Number.isFinite(saved?.gap)) gap = Math.min(120, Math.max(12, saved.gap));
    } catch {}
    function savePosition() {
        try { localStorage.setItem(positionKey, JSON.stringify({ side, gap })); } catch {}
        schedule();
    }
    const pop = make('button', { id: 'paperly-st-open', type: 'button', 'aria-label': 'Paperly 排版' });
    pop.title = 'Paperly 排版';
    pop.innerHTML = `<svg width="27" height="27" viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
        <path fill-rule="evenodd" d="M17.8 21C9 19.6 2.6 14.9 3.1 4.8c8.2 1.3 14 8.2 14.7 16.2Zm-2.5-2.4C11.1 10.1 8.5 8.5 5.9 7.4c1 5.6 4.2 9 9.4 11.2Zm3-1C21 10.7 24 9.2 33.4 7.7c-.9 7.6-5 12.2-15.2 13.5l.1-3.6Zm2.1 1.4c6.9-2 9.1-6 10.1-8.6-4.9 1.4-8.2 4.2-10.1 8.6ZM17.6 22C16 29 12 32.6 7.5 31.1 4.4 25.7 8.1 21 17.6 22Zm1.1 0C25 20.8 32 25.5 28 31c-4.5 1-8.4-3.1-9.3-9Z"/>
        <path d="M22 1c.6 3.9 1.1 4.6 4.9 5.2-3.8.5-4.3 1.1-4.9 5.1-.5-4-1.1-4.6-5-5.1C20.9 5.6 21.5 4.9 22 1Z"/>
    </svg>`;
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
    const scheme = window.matchMedia('(prefers-color-scheme: dark)');
    // Prefer the current chat theme even when it differs from the device theme.
    function darkChat(source) {
        const rgb = getComputedStyle(source).color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (!rgb) return scheme.matches;
        const lightness = .2126 * rgb[1] + .7152 * rgb[2] + .0722 * rgb[3];
        return lightness > 150 || (lightness >= 110 && scheme.matches);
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
        const chat = current.source.closest('#chat').getBoundingClientRect();
        const first = rects.reduce((a,b) => a.top < b.top ? a : b);
        const last = rects.reduce((a,b) => a.bottom > b.bottom ? a : b);
        const minY = Math.max(y,chat.top) + 7, maxY = Math.min(bottom,chat.bottom) - 7;
        if (last.bottom <= minY || first.top >= maxY) { pop.hidden = true; return; }
        pop.classList.toggle('paperly-ink', darkChat(current.source));
        pop.hidden = false;
        const w = pop.offsetWidth, h = pop.offsetHeight;
        const up = first.top - minY - h, down = maxY - last.bottom - h;
        // Respect the preferred side when possible, shrinking only the gap at an edge.
        const above = side === 'above' ? up >= 12 || up >= down : down < 12 && up > down;
        const anchor = above ? first : last;
        const top = above ? first.top - gap - h : last.bottom + gap;
        pop.style.top = Math.max(minY, Math.min(maxY - h, top)) + 'px';
        pop.style.left = Math.max(x + 9, Math.min(right - w - 9, (anchor.left + anchor.right - w) / 2)) + 'px';
    }
    function schedule() {
        if (!raf && (!pop.hidden || selection())) raf = requestAnimationFrame(place);
    }
    scheme.addEventListener?.('change', schedule);
    const themeChanges = new MutationObserver(() => { if (!pop.hidden) schedule(); });
    for (const el of [document.documentElement, host, document.getElementById('chat')]) {
        if (el) themeChanges.observe(el, { attributes: true, attributeFilter: ['style','class','data-theme'] });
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
            const drawer = make('div', { class: 'inline-drawer' });
            const header = make('div', { class: 'inline-drawer-toggle inline-drawer-header', role: 'button', tabindex: '0', 'aria-expanded': 'false', 'aria-controls': 'paperly-st-options' });
            const toggle = make('div', { class: 'inline-drawer-icon fa-solid fa-circle-chevron-down down', 'aria-hidden': 'true' });
            header.append(make('strong', {}, 'Paperly 排版'), toggle);
            header.onkeydown = event => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    header.click();
                }
            };
            // SillyTavern owns the slide animation and chevron state.
            new MutationObserver(() => header.setAttribute('aria-expanded', String(toggle.classList.contains('up'))))
                .observe(toggle, { attributes: true, attributeFilter: ['class'] });
            const content = make('div', { id: 'paperly-st-options', class: 'inline-drawer-content' });
            const launch = action('paperly-st-launch', '打开 Paperly 工作室');
            launch.className = 'menu_button menu_button_icon';
            launch.onclick = () => open();
            const label = make('label', { class: 'checkbox_label' });
            const checkbox = make('input', { type: 'checkbox' });
            checkbox.checked = enabled;
            checkbox.onchange = () => {
                enabled = checkbox.checked;
                controls.hidden = !enabled;
                try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
                schedule();
            };
            label.append(checkbox, '选中聊天正文时显示排版按钮');
            const controls = make('div', { class: 'paperly-position' });
            controls.hidden = !enabled;
            const choices = make('div', { role: 'group', 'aria-label': '选文按钮位置' });
            const syncSide = () => {
                for (const choice of choices.children) choice.setAttribute('aria-pressed',String(choice.value === side));
            };
            for (const [value, text, arrow] of [['above','文字上方','up'],['below','文字下方','down']]) {
                const btn = make('button', { type: 'button', value });
                btn.append(make('i', { class: 'fa-solid fa-arrow-' + arrow, 'aria-hidden':'true' }), text);
                btn.onclick = () => { side = value; syncSide(); savePosition(); };
                choices.append(btn);
            }
            syncSide();
            const distance = make('input', { id:'paperly-st-gap', type:'range', min:'12', max:'120', step:'2', value:gap });
            const gapLabel = make('label', { for:'paperly-st-gap' }, '离文字的距离');
            const number = make('output', { for:'paperly-st-gap' }, gap + ' px');
            gapLabel.append(number);
            distance.oninput = () => {
                gap = Number(distance.value);
                number.value = gap + ' px';
                savePosition();
            };
            controls.append(choices, gapLabel, distance, make('small', {}, '靠近屏幕边缘时会自动避让。'));
            content.append(launch, label, controls);
            drawer.append(header, content);
            panel.append(drawer);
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
