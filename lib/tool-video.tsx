'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersStill } from '@/lib/motion';

// A silent, looping demo in place of a tool's screenshot. The screenshot is the
// first frame, so nothing jumps when the video starts. It plays only while it
// is on screen. With reduced motion it waits for the visitor to press play.
export function ToolVideo({
  src,
  poster,
  alt,
  width,
  height,
  labels,
}: {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  labels: { play: string; pause: string; video: string };
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // True when the visitor, or their device, asked for a still picture.
  const still = useRef(false);

  // Safari only plays a video that the server can send in parts, and
  // Cloudflare sends these files whole. So fetch it first and play the copy.
  async function play() {
    const video = ref.current;
    if (!video) return;
    try {
      if (!video.src) {
        const response = await fetch(src);
        if (!response.ok) return;
        const file = await response.blob();
        if (!video.src) video.src = URL.createObjectURL(file);
      }
      // The visitor can press pause, or scroll on, while it loads.
      if (still.current || !onScreen(video)) return;
      // Browsers block a video with sound, and React may not set this.
      video.muted = true;
      await video.play();
    } catch {
      // The screenshot stays.
    }
  }

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    still.current = prefersStill();
    const observer = new IntersectionObserver((entries) => {
      if (!entries.at(-1)?.isIntersecting) video.pause();
      else if (!still.current) play();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      if (video.src) URL.revokeObjectURL(video.src);
      video.removeAttribute('src');
    };
    // Set up once. The page never changes the video.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggle() {
    still.current = playing;
    if (playing) ref.current?.pause();
    else play();
  }

  return (
    <div className="tool-shot tool-video" style={{ maxWidth: width / 2 }}>
      <video
        ref={ref}
        poster={poster}
        width={width}
        height={height}
        preload="none"
        aria-label={alt}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="tag"
        onClick={toggle}
        aria-label={`${playing ? labels.pause : labels.play} ${labels.video}`}
      >
        {playing ? labels.pause : labels.play}
      </button>
    </div>
  );
}

function onScreen(element: Element) {
  const { top, bottom } = element.getBoundingClientRect();
  return bottom > 0 && top < innerHeight;
}
