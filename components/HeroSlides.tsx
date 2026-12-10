"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/client-hooks";

type Slide =
  | { kind: "video"; src: string; poster?: string; cap: string }
  | { kind: "image"; src: string; alt: string; cap: string; pos?: string };

const SLIDES: Slide[] = [
  { kind: "video", src: "/video/hero.mp4", poster: "/img/hero-poster.jpg", cap: "Cyanotype workshop, HAR Creative Week 2026" },
  { kind: "image", src: "/img/s89.jpg", alt: "Participants hold up their cyanotype prints in the garden", cap: "Cyanotype prints in the garden, HAR Creative Week 2026" },
  { kind: "image", src: "/img/o28.jpg", alt: "An audience listening to live music at HAR Book Club", cap: "Music at HAR Book Club" },
  { kind: "image", src: "/img/s186.jpg", alt: "Musicians performing on an outdoor stage", cap: "Outdoor concert, HAR Creative Week 2026" },
  { kind: "video", src: "/video/print.mp4", cap: "Making a shared print, HAR Creative Week 2026" },
  { kind: "image", src: "/img/s76.jpg", alt: "Cyanotype prints laid out to develop beside a brick wall", cap: "Cyanotype prints developing, HAR Creative Week 2026" },
  { kind: "image", src: "/img/o20.jpg", alt: "Participants at work during a printmaking workshop", cap: "Printmaking workshop at HAR Book Club" },
  { kind: "image", src: "/img/s110.jpg", alt: "Paintings of birds hung in the exhibition", cap: "Exhibition, HAR Creative Week 2026" },
  { kind: "image", src: "/img/s180.jpg", alt: "An audience seated on the lawn before a concert", cap: "On the lawn, HAR Creative Week 2026" },
  { kind: "image", src: "/img/o33.jpg", alt: "Participants laying out cyanotype prints on the lawn", cap: "Cyanotype printing on the lawn at HAR Book Club" },
];

const IMAGE_MS = 6000;

/** Full-bleed home hero: videos play through once, photos hold for six seconds, cross-fading in a loop. */
export function HeroSlides() {
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;
  const [idx, setIdx] = useState(0);
  const [reached, setReached] = useState(1); // slides up to here are mounted, so later images load only when needed
  const vids = useRef<(HTMLVideoElement | null)[]>([]);

  const go = (to: number) => {
    const n = (to + SLIDES.length) % SLIDES.length;
    setIdx(n);
    setReached((r) => Math.max(r, n + 1));
  };
  const next = () => go(idx + 1);

  // Hold photos; videos advance on their own "ended" event
  useEffect(() => {
    if (paused || SLIDES[idx].kind !== "image") return;
    const t = setTimeout(() => go(idx + 1), IMAGE_MS);
    return () => clearTimeout(t);
  }, [idx, paused]);

  // Only the current video plays
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx && !paused) v.play().catch(() => {});
      else v.pause();
      if (i !== idx) v.currentTime = 0;
    });
  }, [idx, paused]);

  return (
    <>
      <div className={`slides${reduced ? " still" : ""}`} aria-hidden="true">
        {SLIDES.map((s, i) => {
          if (i > reached) return null;
          const on = i === idx;
          return (
            <div key={s.src} className={`slide${on ? " on" : ""}`}>
              {s.kind === "video" ? (
                <video
                  ref={(el) => { vids.current[i] = el; }}
                  src={s.src}
                  poster={s.poster}
                  muted
                  playsInline
                  preload={i <= idx + 1 ? "auto" : "none"}
                  onEnded={() => on && next()}
                />
              ) : (
                <Image src={s.src} alt={s.alt} fill sizes="100vw" style={{ objectPosition: s.pos }} />
              )}
            </div>
          );
        })}
      </div>
      <span className="cue" aria-live="off">{SLIDES[idx].cap}</span>
      <div className="slidectl">
        <span className="count">{String(idx + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => go(idx - 1)} aria-label="Previous slide">‹</button>
        <button type="button" onClick={next} aria-label="Next slide">›</button>
        <button type="button" onClick={() => setChoice(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </>
  );
}
