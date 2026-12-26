'use client';

import { useEffect, useRef } from 'react';
import { prefersStill } from '@/lib/motion';

// A small full stop marks the link the visitor points at or tabs to. It comes
// out of the pointer, sits at the end of the link, and goes back into the
// pointer when the pointer leaves. The full stop after the name never moves.
//
// A link opts in with `data-stop` and holds a <Stop /> where the full stop
// should land. Without JavaScript, or with reduced motion, nothing flies: CSS
// shows the link's own full stop instead (see app/globals.css).

// The place where the full stop lands on a link.
export const Stop = () => <span className="stop" aria-hidden="true" />;

// How long the pointer must rest on a link, or off it, before the full stop
// moves. A pointer that only passes over a list moves nothing.
const rest = 70;

// The size of the full stop on its way back to the pointer.
const small = 8;

// How fast it closes in on its target, in milliseconds. Lower is faster.
const pace = 60;

// The middle of the full stop and its width, measured from the page, so that
// it scrolls with the link it sits on.
type Spot = { x: number; y: number; size: number };

export function FullStop() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const flyer = ref.current;
    const page = flyer?.offsetParent;
    if (!flyer || !page) return;

    const root = document.documentElement;
    const pointer = { x: 0, y: 0 };
    let link: Element | null = null;
    let at: Spot = { x: 0, y: 0, size: 0 };
    let target: (() => Spot) | null = null;
    // What to do on arrival. `near` is how close counts as there.
    let then: (() => void) | null = null;
    let near = 0;
    let waiting: (() => void) | null = null;
    let timer = 0;
    let frame = 0;
    let last = 0;

    const spotOf = (el: Element): Spot => {
      const from = page.getBoundingClientRect();
      const { left, top, width } = el.getBoundingClientRect();
      return {
        x: left - from.left + width / 2,
        y: top - from.top + width / 2,
        size: width,
      };
    };
    const atPointer = (size: number): Spot => {
      const from = page.getBoundingClientRect();
      return { x: pointer.x - from.left, y: pointer.y - from.top, size };
    };

    const draw = () => {
      const { x, y, size } = at;
      flyer.style.transform = `translate(${x - size / 2}px, ${y - size / 2}px) scale(${size / 100})`;
    };

    const wait = (next: (() => void) | null) => {
      clearTimeout(timer);
      waiting = next;
      if (!next) return;
      timer = window.setTimeout(() => {
        waiting = null;
        next();
      }, rest);
    };

    const hide = () => {
      wait(null);
      cancelAnimationFrame(frame);
      frame = 0;
      link = null;
      target = null;
      root.classList.remove('stop-away');
    };

    // Moves a part of the way in every frame, so a new target halfway just
    // bends the path. Stops when it gets there.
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
        Math.hypot(to.x - at.x, to.y - at.y) + Math.abs(to.size - at.size);
      if (left < near) {
        if (then) return then();
        at = to;
        draw();
        return;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const moveTo = (next: () => Spot, close: number, arrive?: () => void) => {
      target = next;
      near = close;
      then = arrive ?? null;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const shrink = () => {
      link = null;
      if (!target) return;
      const { x, y } = at;
      moveTo(() => ({ x, y, size: 0 }), 0.5, hide);
    };

    const goBack = () => {
      link = null;
      if (target) moveTo(() => atPointer(small), 10, shrink);
    };

    // A link reached with the keyboard gets its full stop on the spot.
    const goTo = (next: Element, byKeyboard = false) => {
      const spot = next.querySelector('.stop');
      if (next === link || !spot || prefersStill()) return;
      link = next;
      if (!target || byKeyboard) {
        at = byKeyboard ? { ...spotOf(spot), size: 0 } : atPointer(0);
        draw();
        root.classList.add('stop-away');
      }
      moveTo(() => spotOf(spot), 0.5);
    };

    const linkAt = (el: EventTarget | null) =>
      el instanceof Element ? el.closest('[data-stop]') : null;

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const next = linkAt(event.target);
      if (next === link) wait(null);
      else wait(next ? () => goTo(next) : goBack);
    };
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onLeave = () => {
      wait(null);
      shrink();
    };
    // Links that scroll past under a still pointer do not count.
    const onScroll = () => {
      if (waiting) wait(waiting);
    };
    const onFocus = (event: FocusEvent) => {
      const next = linkAt(event.target);
      if (!next?.matches(':focus-visible')) return;
      wait(null);
      goTo(next, true);
    };
    const onBlur = (event: FocusEvent) => {
      if (link && link === linkAt(event.target)) onLeave();
    };
    // The link moved. If it still has the keyboard focus, mark it again.
    const onResize = () => {
      hide();
      const next = linkAt(document.activeElement);
      if (next?.matches(':focus-visible')) goTo(next, true);
    };
    // The page can come back from the browser's cache mid-flight.
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) hide();
    };

    root.classList.add('stop-flies');
    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointermove', onMove);
    root.addEventListener('pointerleave', onLeave);
    document.addEventListener('focusin', onFocus);
    document.addEventListener('focusout', onBlur);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('pageshow', onShow);
    return () => {
      hide();
      root.classList.remove('stop-flies');
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('focusin', onFocus);
      document.removeEventListener('focusout', onBlur);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  return <span ref={ref} className="flyer" aria-hidden="true" />;
}
