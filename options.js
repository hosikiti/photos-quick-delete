const input = document.getElementById('binding');
const status = document.getElementById('status');

browser.storage.local.get('binding').then((r) => { input.value = r.binding || DEFAULT_BINDING; });

input.addEventListener('keydown', (e) => {
  if (['Control', 'Alt', 'Shift', 'Meta'].includes(e.key)) return;
  e.preventDefault();
  input.value = combo(e);
  browser.storage.local.set({ binding: input.value }).then(() => { status.textContent = 'Saved'; });
});
