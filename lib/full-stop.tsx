'use client';

import { useEffect, useRef } from 'react';
import { prefersStill } from '@/lib/motion';

// The site has one full stop. It sits after the name, and it goes to whatever
// link the visitor points at or tabs to, then goes home again.
//
// A link opts in with `data-stop` and holds a <Stop /> where the full stop
// should land. Without JavaScript, or with reduced motion, nothing flies: CSS
// shows the link's own full stop instead (see app/globals.css).

// The place where the full stop lands on a link.
export const Stop = () => <span className="stop" aria-hidden="true" />;

// How long the pointer can be between two links before the full stop leaves.
const patience = 140;

export function FullStop() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const flyer = ref.current;
    const home = document.querySelector<HTMLElement>('.name .dot');
    if (!flyer || !home) return;

    const root = document.documentElement;
    let link: Element | null = null;
    let timer = 0;

    // Moves the flying circle over an element. CSS animates the change, so a
    // new target halfway through a flight just bends the path.
    const moveTo = (el: Element) => {
      const to = el.getBoundingClientRect();
      const from = flyer.offsetParent!.getBoundingClientRect();
      const x = to.left - from.left;
      const y = to.top - from.top;
      flyer.style.transform = `translate(${x}px, ${y}px) scale(${to.width / 100}, ${to.height / 100})`;
      flyer.style.backgroundColor = getComputedStyle(el).backgroundColor;
    };

    const land = () => {
      clearTimeout(timer);
      link = null;
      root.classList.remove('stop-away');
    };

    const go = (next: Element) => {
      clearTimeout(timer);
      const spot = next.querySelector('.stop');
      if (next === link || !spot || prefersStill()) return;
      if (!root.classList.contains('stop-away')) {
        // Start from the name, with no animation.
        flyer.style.transition = 'none';
        moveTo(home);
        void flyer.offsetWidth;
        flyer.style.transition = '';
        root.classList.add('stop-away');
      }
      link = next;
      moveTo(spot);
    };

    const goHome = () => {
      clearTimeout(timer);
      if (!link) return;
      timer = window.setTimeout(() => {
        link = null;
        moveTo(home);
      }, patience);
    };

    const linkAt = (target: EventTarget | null) =>
      target instanceof Element ? target.closest('[data-stop]') : null;

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const next = linkAt(event.target);
      if (next) go(next);
      else goHome();
    };
    const onFocus = (event: FocusEvent) => {
      const next = linkAt(event.target);
      if (next?.matches(':focus-visible')) go(next);
      else goHome();
    };
    // Back at the name: hide the flying circle and show the real full stop.
    const onEnd = () => {
      if (!link) land();
    };
    // The page can come back from the browser's cache mid-flight.
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) land();
    };

    root.classList.add('stop-flies');
    document.addEventListener('pointerover', onOver);
    root.addEventListener('pointerleave', goHome);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', goHome);
    flyer.addEventListener('transitionend', onEnd);
    window.addEventListener('resize', land);
    window.addEventListener('pageshow', onShow);
    return () => {
      land();
      root.classList.remove('stop-flies');
      document.removeEventListener('pointerover', onOver);
      root.removeEventListener('pointerleave', goHome);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('focusout', goHome);
      flyer.removeEventListener('transitionend', onEnd);
      window.removeEventListener('resize', land);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  return <span ref={ref} className="flyer" aria-hidden="true" />;
}
