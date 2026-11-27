let binding = DEFAULT_BINDING;
browser.storage.local.get('binding').then((r) => { if (r.binding) binding = r.binding; });
browser.storage.onChanged.addListener((c) => { if (c.binding) binding = c.binding.newValue; });

const DIALOG = '[role=dialog],[role=alertdialog]';

const waitFor = (fn, ms = 2000) =>
  new Promise((resolve) => {
    const start = Date.now();
    const tick = () => {
      const v = fn();
      if (v || Date.now() - start > ms) return resolve(v);
      requestAnimationFrame(tick);
    };
    tick();
  });

const isVisible = (el) => el.offsetParent !== null;

async function deleteCurrent(target) {
  // The photo viewer may itself be a dialog, so only look at dialogs that open after we act.
  const before = new Set(document.querySelectorAll(DIALOG));

  // ponytail: matches the toolbar button by its label, so add your UI language here if it is not listed.
  const btn = [...document.querySelectorAll('[aria-label]')].find(
    (b) => isVisible(b) && /^(delete|move to (trash|bin)|削除|ゴミ箱に移動|apagar|eliminar|mover para o lixo)/i.test(b.getAttribute('aria-label'))
  );
  if (btn) btn.click();
  else target.dispatchEvent(new KeyboardEvent('keydown', { key: '#', code: 'Digit3', shiftKey: true, bubbles: true }));

  const dialog = await waitFor(() => [...document.querySelectorAll(DIALOG)].find((d) => !before.has(d) && isVisible(d)));
  if (!dialog) return;
  // Material dialogs put the confirm action last ("Cancel", "Move to trash").
  const buttons = [...dialog.querySelectorAll('button')].filter(isVisible);
  buttons.at(-1)?.click();
}

// ponytail: English label only, add yours here if the UI language changes.
const clickNext = () => [...document.querySelectorAll('[aria-label^="View next"]')].find(isVisible)?.click();

window.addEventListener(
  'keydown',
  (e) => {
    if (e.target.closest?.('input, textarea, [contenteditable=true]')) return;
    if (combo(e) !== binding) return;
    e.preventDefault();
    e.stopPropagation();
    deleteCurrent(e.target);
    setTimeout(clickNext, 50);
  },
  true
);
