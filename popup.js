// Both tabs share one form template; Instagram adds the "Where" card.
const tpl = document.getElementById('form-tpl');
for (const site of ['wa', 'ig']) {
  const f = document.getElementById(site);
  f.append(tpl.content.cloneNode(true));
  if (site === 'ig') f.children[0].after(document.getElementById('ig-where').content.cloneNode(true));
  const box = f.querySelector('.chips');
  for (const [k, it] of Object.entries(SB.ITEMS[site])) {
    box.insertAdjacentHTML('beforeend', `<label><input type="checkbox" data-group="items" name="${k}">${it.label}</label>`);
  }
}

function render(site, s) {
  const f = document.getElementById(site);
  for (const el of f.querySelectorAll('[name]')) {
    const v = el.dataset.group ? s[el.dataset.group][el.name] : s[el.name];
    if (el.type === 'checkbox') el.checked = v;
    else if (el.type === 'radio') el.checked = el.value === v;
    else el.value = v;
  }
  f.querySelector('output').value = s.level + 'px';
  f.querySelector('.chips').hidden = s.mode !== 'pick';
}

function read(site) {
  const s = { items: {} };
  for (const el of document.getElementById(site).querySelectorAll('[name]')) {
    if (el.type === 'radio' && !el.checked) continue;
    const v = el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
    if (el.dataset.group) s[el.dataset.group][el.name] = v; else s[el.name] = v;
  }
  return s;
}

chrome.storage.sync.get(['wa', 'ig'], r => {
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
  for (const site of ['wa', 'ig']) {
    render(site, SB.withDefaults(site, r[site]));
    document.getElementById(site).addEventListener('input', () => {
      const s = read(site);
      render(site, s);
      chrome.storage.sync.set({ [site]: s });
    });
  }
});

for (const tab of document.querySelectorAll('[role="tab"]')) {
  tab.addEventListener('click', () => {
    document.body.dataset.site = tab.dataset.site;
    for (const t of document.querySelectorAll('[role="tab"]')) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      document.getElementById(t.dataset.site).hidden = !on;
    }
  });
}
