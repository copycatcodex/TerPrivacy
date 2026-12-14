// Shared by content.js, popup.js and test.js.
// WhatsApp/Instagram change their markup often: when a blur stops working, fix the selectors here.
// sel  = elements that get blurred.
// unit = containers that unblur everything inside them on hover (a whole chat row, a whole bubble),
//        so hover does not depend on hitting one exact span.
const WA_LIST = ['#pane-side [role="listitem"]', '#pane-side [role="row"]'];
const WA_BUBBLE = ['#main [role="row"]', '#main .message-in', '#main .message-out'];
const IG_UNIT = ['a', '[role="button"]', '[role="listitem"]', '[role="row"]', '[role="gridcell"]'];
// Instagram: the left menu is not a <nav>, so content.js marks it [data-sb-skip] (see markIgSidebar) and it stays readable.
const IG_SKIP = ':not(nav *):not([data-sb-skip] *)';
const IG_NOT = IG_SKIP + ':not([contenteditable] *):not([role="textbox"] *)';
// Instagram text holders. span:not(span span) = outermost spans only, so nested text is not blurred twice;
// div:not(:has(*)) = innermost divs, for text placed straight in a div (e.g. reply bubbles).
const IG_TEXT = [`span:not(span span)${IG_NOT}`, `div[dir="auto"]:not(:has(span))${IG_NOT}`, `div:not(:has(*))${IG_NOT}`];
const IG_PIC = [`img${IG_SKIP}`, `video${IG_SKIP}`];
const IG_ROW = 'a, [role="button"], [role="link"], [role="listitem"]';
const IG_AVATAR_MAX = 64; // px: thread-list and chat avatars are 24-56px, message photos are larger
const tp = k => [`[data-tp="${k}"]`];

const SB = {
  ITEMS: {
    wa: {
      name: { label: 'Contact/group names', sel: ['#pane-side span[title][dir="auto"]', '#main header span[dir="auto"]'], unit: [...WA_LIST, '#main header'] },
      avatar: { label: 'Profile photos', sel: ['#pane-side img', 'header img'], unit: [...WA_LIST, '#main header'] },
      preview: { label: 'Last message preview', sel: ['#pane-side span[title]:not([dir="auto"])', '#pane-side span[dir="ltr"]'], unit: WA_LIST },
      // The compose box also uses .selectable-text, so footer is excluded here and handled by "input".
      message: { label: 'Message text', sel: ['#main .copyable-text:not(footer *)', '#main .selectable-text:not(footer *)'], unit: WA_BUBBLE },
      // Any picture outside the chat list and headers: chat bubbles (also groups), the contact/group info panel, the viewer.
      // Emoji are <img data-plain-text> and are left alone.
      media: {
        label: 'Media (photos/videos/stickers)',
        sel: ['#app img:not([data-plain-text]):not(#pane-side img):not(header img)', '#app video', '#main canvas', '#main [role="row"] [style*="background-image"]'],
        unit: WA_BUBBLE,
      },
      input: { label: 'Message input box', sel: ['#main footer [contenteditable="true"]'], unit: ['#main footer'] },
    },
    // Instagram class names are random, so content.js tags elements with data-tp (see classifyIg) and these select the tags.
    ig: {
      name: { label: 'Names', sel: tp('name'), unit: IG_UNIT },
      avatar: { label: 'Profile photos', sel: tp('avatar'), unit: IG_UNIT },
      preview: { label: 'Last message preview', sel: tp('preview'), unit: IG_UNIT },
      message: { label: 'Message text', sel: tp('message'), unit: IG_UNIT },
      media: { label: 'Media (photos/videos)', sel: tp('media'), unit: IG_UNIT },
      input: { label: 'Message input box', sel: ['[contenteditable="true"]', '[role="textbox"]', 'textarea'], unit: [] },
    },
  },

  // Marks Instagram's left menu (logo, Home, Search, Explore, Reels, Messages, ...) as [data-sb-skip].
  // shortcut: found by its Explore and Reels links (exact paths appear only in the menu), then widened while
  // the column stays narrower than 400px, which also takes in the logo and "More"; upgrade if IG renames these routes.
  IG_MENU_LINKS: 'a[href="/explore/"], a[href="/reels/"]',
  markIgSidebar(doc) {
    const links = [...doc.querySelectorAll(SB.IG_MENU_LINKS)].filter(a => !a.closest('[data-sb-skip]'));
    if (links.length < 2) return null;
    let box = links[0].parentElement;
    while (box && !links.every(a => box.contains(a))) box = box.parentElement;
    const narrow = el => el && el !== doc.body && el.getBoundingClientRect().width < 400;
    if (!narrow(box)) return null;
    while (narrow(box.parentElement)) box = box.parentElement;
    box.setAttribute('data-sb-skip', '');
    return box;
  },

  // Tags Instagram text and pictures inside root with data-tp = name | avatar | preview | message | media.
  // shortcut: by layout, not by markup: small picture = avatar; in a chat row (clickable, under 120px tall, with an
  // avatar) the first text is the name and the rest is the preview; other text = message. Upgrade if rows misclassify.
  classifyIg(root) {
    for (const el of root.querySelectorAll(IG_PIC.map(x => x + ':not([data-tp])').join(','))) {
      const w = el.getBoundingClientRect().width;
      if (el.tagName === 'VIDEO') el.dataset.tp = 'media';
      else if (w > 0) el.dataset.tp = w <= IG_AVATAR_MAX ? 'avatar' : 'media'; // width 0 = not loaded yet, try later
    }
    const textSel = IG_TEXT.join(',');
    for (const el of root.querySelectorAll(IG_TEXT.map(x => x + ':not([data-tp])').join(','))) {
      const row = SB.igRow(el);
      if (row === false) continue; // row avatar still loading: decide on a later scan
      const first = row && [...row.querySelectorAll(textSel)].find(t => t.textContent.trim());
      el.dataset.tp = !row ? 'message' : el === first ? 'name' : 'preview';
    }
  },
  igRow(el) {
    for (let r = el.closest(IG_ROW); r; r = r.parentElement && r.parentElement.closest(IG_ROW)) {
      if (r.querySelector('[role="textbox"], [contenteditable="true"]') || r.getBoundingClientRect().height > 120) return null;
      if (r.querySelector('img[data-tp="avatar"]')) return r;
      if (r.querySelector('img:not([data-tp])')) return false;
    }
    return null;
  },

  IG_SCOPE: { inbox: 'html.sb-ig-inbox body', popup: '[data-sb-igpop]' },

  DEFAULTS: {
    wa: {
      enabled: true, level: 8, mode: 'all', hover: true,
      items: { name: true, avatar: true, preview: true, message: true, media: true, input: false },
    },
    ig: {
      enabled: true, level: 8, mode: 'all', hover: true, inbox: true, popup: true,
      items: { name: true, avatar: true, preview: true, message: true, media: true, input: false },
    },
  },

  withDefaults(site, stored) {
    const d = SB.DEFAULTS[site];
    const s = { ...d, ...stored, items: { ...d.items, ...(stored && stored.items) } };
    if (typeof s.hover === 'string') s.hover = s.hover !== 'off'; // v1.x stored 'off' | 'all' | 'pick'
    delete s.hoverItems;
    if ('text' in s.items) { // v1.2 Instagram had one "text" item
      for (const k of ['name', 'preview', 'message']) if (!(stored.items && k in stored.items)) s.items[k] = s.items.text;
      delete s.items.text;
    }
    return s;
  },

  rule(sels, units, level, hover) {
    let css = `${sels.join(',')}{filter:blur(${level}px)!important;transition:filter .15s}`;
    if (hover) {
      const inUnit = units.length ? `:is(${units.map(u => u + ':hover *').join(',')})` : '';
      const on = sels.flatMap(x => inUnit ? [x + ':hover', x + inUnit] : [x + ':hover']);
      css += `${on.join(',')}{filter:none!important}`;
    }
    return css;
  },

  buildCss(site, s) {
    if (!s.enabled || s.level <= 0) return '';
    const scopes = site === 'wa' ? [''] : ['inbox', 'popup'].filter(k => s[k]).map(k => SB.IG_SCOPE[k] + ' ');
    if (!scopes.length) return '';
    const items = Object.entries(SB.ITEMS[site]).filter(([k]) => s.mode === 'all' || s.items[k]).map(([, it]) => it);
    // Instagram: anything not tagged yet stays blurred, so nothing flashes readable before classifyIg runs.
    if (site === 'ig') items.unshift({ sel: [...IG_TEXT, ...IG_PIC].map(x => x + ':not([data-tp])'), unit: IG_UNIT });
    return items.map(it => SB.rule(
      scopes.flatMap(sc => it.sel.map(x => sc + x)),
      scopes.flatMap(sc => it.unit.map(u => sc + u)),
      s.level, s.hover)).join('');
  },
};

if (typeof module !== 'undefined') module.exports = SB;
