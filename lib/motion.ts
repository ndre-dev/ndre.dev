// Shared by every animated piece of the page.

// True when the visitor asked for reduced motion.
export function prefersStill() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// While an animated switch runs, the browser sends every click to <html>. This
// ends the animation early and passes the click on to what was pressed.
export function keepClicks(transition: ViewTransition) {
  const root = document.documentElement;
  async function onClick(event: MouseEvent) {
    if (event.target !== root) return;
    // A passed-on click cannot open a new tab, so drop those.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    transition.skipTransition();
    await transition.finished;
    document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLElement>('a, button')
      ?.click();
  }
  document.addEventListener('click', onClick);
  transition.finished.finally(() =>
    document.removeEventListener('click', onClick),
  );
}
