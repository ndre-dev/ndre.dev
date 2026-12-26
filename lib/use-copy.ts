'use client';

import { useEffect, useRef, useState } from 'react';

// For an old browser or a blocked permission, where the async clipboard does
// not work. Returns false when the browser blocks this way too.
function copyWithField(text: string) {
  const focused = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  document.body.append(field);
  field.select();
  const done = document.execCommand('copy');
  field.remove();
  // Selecting the field took the focus. Give it back to the button.
  if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  return done;
}

// Copies text to the clipboard. `copied` stays true for a moment afterwards,
// so the button can say so. It stays false when the copy failed.
export function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let done = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      done = copyWithField(text);
    }
    // A second press starts the moment again.
    clearTimeout(timer.current);
    setCopied(done);
    if (done) timer.current = setTimeout(() => setCopied(false), 1600);
  }

  return { copied, copy };
}
