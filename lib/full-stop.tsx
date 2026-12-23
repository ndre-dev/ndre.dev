'use client';

import { useEffect, useRef } from 'react';
import { prefersStill } from '@/lib/motion';

// The site has one full stop. It sits after the name, and it goes to whatever
// link the visitor points at or tabs to. When the pointer leaves the link, the
// full stop stays with the pointer. It goes home when the pointer is back at
// the top of the page.
//
// A link opts in with `data-stop` and holds a <Stop /> where the full stop
// should land. Without JavaScript, or with reduced motion, nothing flies: CSS
// shows the link's own full stop instead (see app/globals.css).

// The place where the full stop lands on a link.
export const Stop = () => <span className="stop" aria-hidden="true" />;

// How long the pointer can be between two links before the full stop leaves.
const patience = 140;

// The full stop beside the pointer: its size, and its distance down and right.
const small = 12;
const aside = 14;

// How fast it closes in on its target, in milliseconds. Lower is faster.
const pace = 75;

type Box = { x: number; y: number; size: number };

export function FullStop() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const flyer = ref.current;
    const home = document.querySelector<HTMLElement>('.name .dot');
    if (!flyer || !home) return;

    const root = document.documentElement;
    const pointer = { x: 0, y: 0 };
    let link: Element | null = null;
    // Where the full stop is, and where it is going, on the screen.
    let at: Box = { x: 0, y: 0, size: 0 };
    let target: (() => Box) | null = null;
    // True when it should turn back into the real full stop on arrival.
    let landing = false;
    let timer = 0;
    let frame = 0;
    let last = 0;

    const boxOf = (el: Element): Box => {
      const { left, top, width } = el.getBoundingClientRect();
      return { x: left, y: top, size: width };
    };
    const beside = (): Box => ({
      x: pointer.x + aside,
      y: pointer.y + aside,
      size: small,
    });

    const draw = () => {
      const from = flyer.offsetParent!.getBoundingClientRect();
      flyer.style.transform = `translate(${at.x - from.left}px, ${at.y - from.top}px) scale(${at.size / 100})`;
    };

    const land = () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      link = null;
      target = null;
      root.classList.remove('stop-away');
    };

    // Moves a part of the way in every frame, so a new target halfway through a
    // flight just bends the path. Stops when it gets there.
    const step = (now: number) => {
      frame = 0;
      if (!target) return;
      const to = target();
      const part = 1 - Math.exp(-Math.min(now - last, 50) / pace);
      last = now;
      at.x += (to.x - at.x) * part;
      at.y += (to.y - at.y) * part;
      at.size += (to.size - at.size) * part;
      const left =
        Math.abs(to.x - at.x) +
        Math.abs(to.y - at.y) +
        Math.abs(to.size - at.size);
      if (left < 0.5) {
        at = to;
        draw();
        if (landing) land();
        return;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const run = () => {
      if (frame || !target) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const flyTo = (next: () => Box, colour: string, lands = false) => {
      if (!root.classList.contains('stop-away')) {
        at = boxOf(home);
        draw();
        root.classList.add('stop-away');
      }
      flyer.style.backgroundColor = colour;
      target = next;
      landing = lands;
      run();
    };

    const go = (next: Element) => {
      clearTimeout(timer);
      const spot = next.querySelector('.stop');
      if (next === link || !spot || prefersStill()) return;
      link = next;
      flyTo(() => boxOf(spot), getComputedStyle(spot).backgroundColor);
    };

    // Back to the name. If the name is off the screen, shrink away on the spot
    // instead of racing up the page.
    const goHome = () => {
      clearTimeout(timer);
      link = null;
      if (!target || landing) return;
      if (home.getBoundingClientRect().bottom > 0) {
        flyTo(() => boxOf(home), getComputedStyle(home).backgroundColor, true);
      } else {
        const { x, y, size } = at;
        const gone = { x: x + size / 2, y: y + size / 2, size: 0 };
        flyTo(() => gone, flyer.style.backgroundColor, true);
      }
    };

    const follow = () => {
      if (!link) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        link = null;
        flyTo(beside, 'var(--accent)');
      }, patience);
    };

    const linkAt = (el: EventTarget | null) =>
      el instanceof Element ? el.closest('[data-stop]') : null;

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const next = linkAt(event.target);
      if (next) go(next);
      else if (event.target instanceof Element) {
        if (event.target.closest('.bar, .intro')) goHome();
        else follow();
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      run();
    };
    const onFocus = (event: FocusEvent) => {
      const next = linkAt(event.target);
      if (next?.matches(':focus-visible')) go(next);
    };
    const onBlur = (event: FocusEvent) => {
      if (link && link === linkAt(event.target)) {
        clearTimeout(timer);
        timer = window.setTimeout(goHome, patience);
      }
    };
    // The page can come back from the browser's cache mid-flight.
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) land();
    };

    root.classList.add('stop-flies');
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', goHome);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', onBlur);
    window.addEventListener('scroll', run, { passive: true });
    window.addEventListener('resize', land);
    window.addEventListener('pageshow', onShow);
    return () => {
      land();
      root.classList.remove('stop-flies');
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', goHome);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('focusout', onBlur);
      window.removeEventListener('scroll', run);
      window.removeEventListener('resize', land);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  return <span ref={ref} className="flyer" aria-hidden="true" />;
}
