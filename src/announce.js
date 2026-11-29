const status = document.getElementById('live-status');
const DELAY_MS = 700;
let timer = 0;

export function announce(text) {
  if (!status) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    status.textContent = text;
  }, DELAY_MS);
}
