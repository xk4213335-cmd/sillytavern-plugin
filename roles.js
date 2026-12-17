// Only the local, displayed identities are needed. Never forward the chat object.
function localAvatar(raw) {
    if (!raw) return '';
    try {
        if (/^data:image\/(png|jpeg|webp|gif|avif);base64,/i.test(raw)) return raw;
        const url = new URL(raw, location.href);
        if (url.origin !== location.origin) return '';
        if (url.protocol === 'blob:') return url.href;
        if (url.pathname === '/thumbnail' && ['persona', 'avatar'].includes(url.searchParams.get('type'))) return url.href;
        if (/^\/(characters|User%20Avatars|img|user\/images)\//i.test(url.pathname)) return url.href;
    } catch {}
    return '';
}

async function portrait(url) {
    if (!url) return '';
    const img = new Image();
    let timer;
    try {
        img.src = url;
        await Promise.race([img.decode(), new Promise((_, reject) => { timer = setTimeout(reject, 2200); })]);
        const canvas = document.createElement('canvas');
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        canvas.width = canvas.height = Math.min(side, 320);
        canvas.getContext('2d').drawImage(img, (img.naturalWidth-side)/2, (img.naturalHeight-side)/2, side, side, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/png');
    } catch { return ''; }
    finally { clearTimeout(timer); }
}

export async function readRoles(source) {
    const selected = source?.closest('.mes');
    const ctx = globalThis.SillyTavern?.getContext?.() || (await import('../../../st-context.js').catch(()=>null))?.getContext?.() || {};
    const messages = [...document.querySelectorAll('#chat .mes')].reverse();
    const entry = el => ctx.chat?.[el?.getAttribute('mesid')];
    function role(el) {
        if (!el || entry(el)?.is_system || el.getAttribute('is_system') === 'true') return '';
        return (entry(el)?.is_user ?? (el.getAttribute('is_user') === 'true')) ? 'user' : 'char';
    }
    const speaker = role(selected);
    const character = ctx.characters?.[ctx.characterId];
    const personas = await import('../../../personas.js').catch(()=>null);
    const persona = ctx.userAvatar || personas?.user_avatar;
    async function read(id) {
        const mine = id === 'user';
        const el = speaker === id ? selected : messages.find(m=>role(m) === id);
        const msg = entry(el);
        const label = msg?.name || el?.querySelector('.ch_name .name_text')?.textContent?.trim();
        const fallback = mine ? ctx.name1 : ctx.groupId ? '' : character?.name || ctx.name2;
        const name = String((speaker === id || (!mine && ctx.groupId) ? label : fallback) || label || fallback || '');
        const image = el?.querySelector('.avatar img');
        const shown = localAvatar(image?.currentSrc || image?.src) || localAvatar(msg?.force_avatar);
        let file = mine ? persona : ctx.groupId ? msg?.original_avatar : character?.avatar;
        let url = '';
        if (file && file !== 'none') {
            url = localAvatar(mine ? personas?.getUserAvatar?.(file) : ctx.getThumbnailUrl?.('avatar', file));
            url ||= localAvatar('/thumbnail?type='+(mine?'persona':'avatar')+'&file='+encodeURIComponent(file));
        }
        const first = (speaker === id || (!mine && ctx.groupId)) ? shown : url;
        const other = first === url ? shown : url;
        const avatar = await portrait(first) || (first !== other ? await portrait(other) : '');
        return { name, avatar };
    }
    const [user, char] = await Promise.all([read('user'), read('char')]);
    return { speaker, user, char };
}
