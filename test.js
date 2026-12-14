// Run: node test.js
const assert = require('assert');
const SB = require('./core.js');
const wa = o => SB.buildCss('wa', SB.withDefaults('wa', o));
const ig = o => SB.buildCss('ig', SB.withDefaults('ig', o));
const noInput = { name: true, avatar: true, preview: true, message: true, media: true, input: false };

// off or level 0 = no css
assert.strictEqual(wa({ enabled: false }), '');
assert.strictEqual(wa({ level: 0 }), '');

// mode all blurs every item; hover unblurs the item and everything in its row/bubble
let css = wa({ mode: 'all', hover: true, level: 5 });
assert(css.includes('#main footer [contenteditable="true"]{filter:blur(5px)'));
assert(css.includes('#main footer [contenteditable="true"]:hover,'));
assert(css.includes('#main .copyable-text:not(footer *):is(#main [role="row"]:hover *,'));
assert(css.includes('#pane-side img:is(#pane-side [role="listitem"]:hover *,'));
assert(css.includes('#app img:not([data-plain-text])'));

// input box off in pick mode: nothing may target the footer (it uses .selectable-text too)
css = wa({ mode: 'pick', items: noInput });
assert(!css.includes('#main footer [contenteditable'));
assert(css.includes('.selectable-text:not(footer *)'));
assert(!/\.selectable-text(?!:not\(footer \*\))/.test(css));

// pick mode only blurs checked items
css = wa({ mode: 'pick', items: { name: false, avatar: false, preview: false, message: true, media: false, input: false } });
assert(css.includes('#main .copyable-text'));
assert(!css.includes('#pane-side img'));

// hover off: no unblur rules
assert(!wa({ hover: false }).includes(':hover'));

// v1.x settings migrate: hover strings become a boolean, hoverItems dropped
assert.strictEqual(SB.withDefaults('wa', { hover: 'off' }).hover, false);
assert.strictEqual(SB.withDefaults('wa', { hover: 'pick', hoverItems: {} }).hover, true);
assert(!('hoverItems' in SB.withDefaults('wa', { hoverItems: {} })));
assert.strictEqual(SB.withDefaults('wa', { items: { input: true } }).items.name, true);
// v1.2 instagram "text" item splits into name/preview/message
let m = SB.withDefaults('ig', { items: { text: false, media: true, input: false } });
assert.deepStrictEqual([m.items.name, m.items.preview, m.items.message, 'text' in m.items], [false, false, false, false]);
assert.strictEqual(SB.withDefaults('ig', { inbox: false }).items.name, true);

// instagram: untagged elements always blurred, tagged ones per item, hover on whole thread row
css = ig({ inbox: true, popup: false });
assert(css.includes('html.sb-ig-inbox body span:not(span span):not(nav *)'));
assert(css.includes('html.sb-ig-inbox body img:not(nav *):not([data-sb-skip] *):not([data-tp])'));
assert(css.includes('html.sb-ig-inbox body [data-tp="name"]{'));
assert(css.includes(':is(html.sb-ig-inbox body a:hover *,'));
assert(!css.includes('[data-sb-igpop]'));
assert(ig({ popup: true }).includes('[data-sb-igpop] [data-tp="avatar"]'));
css = ig({ mode: 'pick', items: { name: false, avatar: true, preview: false, message: true, media: false, input: false } });
assert(css.includes('[data-tp="avatar"]') && css.includes('[data-tp="message"]'));
assert(!css.includes('[data-tp="name"]') && !css.includes('[data-tp="preview"]') && !css.includes('[data-tp="media"]') && !css.includes('textarea'));
assert(css.includes(':not([data-tp])')); // pick mode still pre-blurs untagged elements
assert(!ig({ hover: false }).includes(':hover'));
assert.strictEqual(ig({ inbox: false, popup: false }), '');

console.log('ok');
