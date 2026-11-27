// event.code, not event.key: same physical key on any keyboard layout.
const DEFAULT_BINDING = 'KeyD';
const combo = (e) =>
  [e.ctrlKey && 'Ctrl', e.altKey && 'Alt', e.shiftKey && 'Shift', e.metaKey && 'Meta', e.code]
    .filter(Boolean)
    .join('+');
