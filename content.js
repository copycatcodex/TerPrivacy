const site = location.hostname === 'web.whatsapp.com' ? 'wa' : 'ig';
const style = document.createElement('style');
document.documentElement.appendChild(style);
let settings = SB.DEFAULTS[site];

function apply() { style.textContent = SB.buildCss(site, settings); }
apply(); // blur with defaults right away so chats never flash unblurred

chrome.storage.sync.get(site, r => { settings = SB.withDefaults(site, r[site]); apply(); });
chrome.storage.onChanged.addListener(ch => {
  if (ch[site]) { settings = SB.withDefaults(site, ch[site].newValue); apply(); }
});

// Alt+Shift+B: toggle blur for this site.
window.addEventListener('keydown', e => {
  if (!(e.altKey && e.shiftKey && e.code === 'KeyB')) return;
  e.preventDefault();
  e.stopPropagation();
  chrome.storage.sync.set({ [site]: { ...settings, enabled: !settings.enabled } });
}, true);

if (site === 'ig') {
  // Instagram is a single-page app: re-check the URL, the left menu and the popup chat after DOM changes.
  // shortcut: the popup chat is found by heuristics (a fixed box narrower than 60% of the window, holding a DM link or
  // DM textbox, or sitting in the bottom-right corner); upgrade if IG moves its popup.
  const markPopup = start => {
    for (let p = start; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      if (getComputedStyle(p).position !== 'fixed') continue;
      // never mark the left menu or a full-screen dialog as the popup
      if (p.getBoundingClientRect().width < innerWidth * 0.6 && !p.closest('[data-sb-skip]') && !p.querySelector(SB.IG_MENU_LINKS)) {
        p.setAttribute('data-sb-igpop', '');
      }
      return;
    }
  };
  let timer = 0;
  const scan = () => {
    timer = 0;
    const inbox = location.pathname.startsWith('/direct');
    document.documentElement.classList.toggle('sb-ig-inbox', inbox);
    SB.markIgSidebar(document);
    if (inbox) { SB.classifyIg(document.body); return; }
    for (const el of document.querySelectorAll('a[href^="/direct/t/"], div[role="textbox"][contenteditable="true"]')) {
      if (!el.closest('main, [data-sb-igpop], [data-sb-skip]')) markPopup(el);
    }
    // Bottom-right corner: the collapsed "Messages" bubble, new-message previews and the popup chat list.
    for (let y = innerHeight - 30; y > 0 && y > innerHeight - 700; y -= 60) {
      const el = document.elementFromPoint(innerWidth - 60, y);
      if (el && !el.closest('[data-sb-igpop]')) markPopup(el);
    }
    for (const p of document.querySelectorAll('[data-sb-igpop]')) SB.classifyIg(p);
  };
  new MutationObserver(() => { if (!timer) timer = setTimeout(scan, 100); })
    .observe(document.documentElement, { childList: true, subtree: true });
  setInterval(scan, 1000); // catches previews that slide in after the DOM change
}
