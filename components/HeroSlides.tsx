"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/client-hooks";
import { pick, type Lang } from "@/lib/i18n";

type Slide =
  | { kind: "video"; src: string; poster?: string; cap: [en: string, zh: string] }
  | { kind: "image"; src: string; alt: string; cap: [en: string, zh: string]; pos?: string };

const SLIDES: Slide[] = [
  { kind: "video", src: "/video/hero.mp4", poster: "/img/hero-poster.jpg", cap: ["Cyanotype workshop, HAR Creative Week 2026", "蓝晒工作坊，山书坊创意文化周 2026"] },
  { kind: "image", src: "/img/c-stage.jpg", alt: "Two musicians performing on the outdoor stage", cap: ["HOPE outdoor concert, HAR Creative Week 2026", "HOPE 草地音乐会，山书坊创意文化周 2026"] },
  { kind: "image", src: "/img/o28.jpg", alt: "An audience at a public lecture at HAR Book Club", cap: ["Public Lectures at HAR Book Club", "山书坊公开讲座"] },
  { kind: "image", src: "/img/c-audience.jpg", alt: "Neighbours of all ages gathered on the lawn for the concert", cap: ["On the lawn at the HOPE concert, HAR Creative Week 2026", "HOPE 草地音乐会现场，山书坊创意文化周 2026"] },
  { kind: "video", src: "/video/print.mp4", cap: ["Making a shared print, HAR Creative Week 2026", "共同创作一幅蓝晒作品，山书坊创意文化周 2026"] },
  { kind: "image", src: "/img/c-exhibition.jpg", alt: "A visitor talks about the portraits in the group exhibition", cap: ["Group exhibition, HAR Creative Week 2026", "主题艺术展，山书坊创意文化周 2026"] },
  { kind: "image", src: "/img/s76.jpg", alt: "Cyanotype prints laid out to develop beside a brick wall", cap: ["Cyanotype prints developing, HAR Creative Week 2026", "显影中的蓝晒作品，山书坊创意文化周 2026"] },
  { kind: "image", src: "/img/c-family-print.jpg", alt: "Three generations of a family with the cyanotype print they made", cap: ["A family with their cyanotype print, HAR Creative Week 2026", "一家人与他们的蓝晒作品，山书坊创意文化周 2026"] },
];

const IMAGE_MS = 6000;

/** Full-bleed home hero: videos play through once, photos hold for six seconds, cross-fading in a loop. */
export function HeroSlides({ lang }: { lang: Lang }) {
  const t = pick(lang);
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
      <span className="cue" aria-live="off">{t(SLIDES[idx].cap[0], SLIDES[idx].cap[1])}</span>
      <div className="slidectl">
        <span className="count">{String(idx + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => go(idx - 1)} aria-label={t("Previous slide", "上一张")}>‹</button>
        <button type="button" onClick={next} aria-label={t("Next slide", "下一张")}>›</button>
        <button type="button" onClick={() => setChoice(!paused)} aria-label={paused ? t("Play slideshow", "播放幻灯片") : t("Pause slideshow", "暂停幻灯片")}>
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </>
  );
}
