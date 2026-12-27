// The cards are on the screen before the code that opens them. A button pressed in between is remembered here, and
// pressed again as soon as the page is live. The first half is written into the page's HTML, so it runs straight away.
declare global {
  interface Window {
    earlyTap?: { button?: HTMLElement; stop: () => void };
  }
}

const remember = () => {
  const keep = (event: Event) => {
    const button = (event.target as Element).closest<HTMLElement>('ir-button');
    if (button && window.earlyTap) window.earlyTap.button = button;
  };
  document.addEventListener('click', keep, true);
  window.earlyTap = {
    stop: () => document.removeEventListener('click', keep, true),
  };
};

export const EARLY_TAP = `(${remember.toString()})()`;

export const pressEarlyTap = () => {
  const { button, stop } = window.earlyTap ?? {};
  stop?.();
  window.earlyTap = undefined;
  button?.querySelector('button')?.click();
};
