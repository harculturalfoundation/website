"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion, useToday } from "@/lib/client-hooks";
import type { EventItem } from "@/lib/types";
import { CW_URL, splitDate } from "@/lib/site";
import { TCard } from "./blocks";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const paused = choice ?? reduced;
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused]);
  const toggle = () => setChoice(!paused);
  return (
    <>
      <video ref={ref} src="/video/hero.mp4" poster="/img/hero-poster.jpg" muted loop playsInline aria-hidden="true" />
      <button className="ctl" type="button" onClick={toggle} aria-label={paused ? "Play background video" : "Pause background video"}>
        {paused ? "▶" : "❚❚"}
      </button>
    </>
  );
}

/** Upcoming events rail. Dates are compared in the visitor's browser so the static page never goes stale. */
export function EventRail({ events }: { events: EventItem[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const today = useToday();
  const [scrolled, setScrolled] = useState(false);
  const upcoming = useMemo(
    () => (today ? events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)) : []),
    [events, today],
  );

  const go = (d: number) => rail.current?.scrollBy({ left: d * rail.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <div className="railwrap">
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        aria-label="Upcoming at HAR"
        onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 10)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <TCard
          href="/harbookclub"
          img={{ src: "/img/h18.jpg", alt: "Young readers at work in the HAR Book Club reading room" }}
          chip={<>Reading <i /> Tue–Thu</>}
          title="HAR Book Club reading room"
          text="Open Tuesday to Thursday, 10:00 am – 5:00 pm. Free admission, on-site reading, and study."
        />
        {upcoming.map((e) => {
          const { d, m, y } = splitDate(e.date);
          return (
            <TCard
              key={e.slug}
              href={e.externalUrl || `/whats-on/${e.slug}`}
              external={Boolean(e.externalUrl)}
              img={e.image || { src: "/img/h241.jpg", alt: "" }}
              chip={<>{e.category} <i /> {+d} {m} {y}</>}
              title={e.title}
              text={e.summary || e.when}
            />
          );
        })}
        <TCard href={CW_URL} external img={{ src: "/img/h83.jpg", alt: "A cyanotype print drying in the garden" }} chip="Annual program" title="HAR Creative Week" text="Programme, artists and speakers at harcreativeweek.com." />
      </div>
      <button className={`rnext rprev${scrolled ? " on" : ""}`} type="button" aria-label="Previous" onClick={() => go(-1)}>←</button>
      <button className="rnext" type="button" aria-label="Next" onClick={() => go(1)}>→</button>
    </div>
  );
}
