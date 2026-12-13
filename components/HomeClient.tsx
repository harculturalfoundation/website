"use client";

import { useMemo, useRef, useState } from "react";
import { useToday } from "@/lib/client-hooks";
import { category, pick, to, type Lang } from "@/lib/i18n";
import type { EventItem } from "@/lib/types";
import { CW_URL, splitDate } from "@/lib/site";
import { TCard } from "./blocks";

/** Upcoming events rail. Dates are compared in the visitor's browser so the static page never goes stale. */
export function EventRail({ events, lang }: { events: EventItem[]; lang: Lang }) {
  const t = pick(lang);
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
        aria-label={t("Upcoming at HAR", "近期活动")}
        onScroll={(e) => setScrolled(e.currentTarget.scrollLeft > 10)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <TCard
          href={to(lang, "/harbookclub")}
          img={{ src: "/img/o22.jpg", alt: t("Rows of bookshelves in the HAR Book Club reading room", "山书坊阅览室里的一排排书架") }}
          chip={<>{t("Reading", "阅读")} <i /> {t("Tue–Thu", "周二至周四")}</>}
          title={t("HAR Book Club reading room", "山书坊阅览室")}
          text={t("Open Tuesday to Thursday, 10:00 am – 5:00 pm. Free admission, on-site reading, and study.", "周二至周四，上午 10:00 – 下午 5:00 开放。免费入场，可在馆内阅读与学习。")}
        />
        {upcoming.map((e) => {
          const { d, m, y } = splitDate(e.date, lang);
          return (
            <TCard
              key={e.slug}
              href={e.externalUrl || to(lang, `/whats-on/${e.slug}`)}
              external={Boolean(e.externalUrl)}
              img={e.image || { src: "/img/h241.jpg", alt: "" }}
              chip={e.dateTba ? <>{category(lang, e.category)} <i /> {t("Dates TBA", "日期待定")}</> : <>{category(lang, e.category)} <i /> {t(`${+d} ${m} ${y}`, `${y}年${m}${+d}日`)}</>}
              title={e.title}
              text={e.summary || e.when}
            />
          );
        })}
        <TCard href={CW_URL} external img={{ src: "/img/h83.jpg", alt: t("A cyanotype print drying in the garden", "在花园中晾干的蓝晒作品") }} chip={t("Annual program", "年度项目")} title={t("HAR Creative Week", "山书坊创意文化周")} text={t("Programme, artists and speakers at harcreativeweek.com.", "节目、艺术家与讲者介绍，请见 harcreativeweek.com。")} />
      </div>
      <button className={`rnext rprev${scrolled ? " on" : ""}`} type="button" aria-label={t("Previous", "上一组")} onClick={() => go(-1)}>←</button>
      <button className="rnext" type="button" aria-label={t("Next", "下一组")} onClick={() => go(1)}>→</button>
    </div>
  );
}
