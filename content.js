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
  // Instagram is a single-page app: re-check the URL and look for the popup chat after DOM changes.
  // shortcut: popup chat is found by a heuristic (fixed-position box holding a DM link or DM textbox); upgrade if IG changes its popup.
  let timer = 0;
  const scan = () => {
    timer = 0;
    const inbox = location.pathname.startsWith('/direct');
    document.documentElement.classList.toggle('sb-ig-inbox', inbox);
    if (inbox) { SB.markIgSidebar(document); return; }
    for (const el of document.querySelectorAll('a[href^="/direct/t/"], div[role="textbox"][contenteditable="true"]')) {
      if (el.closest('main, [data-sb-igpop], [data-sb-skip]')) continue;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        if (getComputedStyle(p).position !== 'fixed') continue;
        // never mark the left menu as a popup
        if (p.getBoundingClientRect().width < innerWidth * 0.6 && !p.querySelector(SB.IG_MENU_LINKS)) p.setAttribute('data-sb-igpop', '');
        break;
      }
    }
  };
  new MutationObserver(() => { if (!timer) timer = setTimeout(scan, 300); })
    .observe(document.documentElement, { childList: true, subtree: true });
}
