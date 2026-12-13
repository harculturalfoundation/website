"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useToday } from "@/lib/client-hooks";
import { category, pick, to, type Lang } from "@/lib/i18n";
import { CATEGORIES, type EventItem } from "@/lib/types";
import { splitDate } from "@/lib/site";

const ALL = "All";

export function EventList({ events, lang }: { events: EventItem[]; lang: Lang }) {
  const t = pick(lang);
  const [cat, setCat] = useState<string>(ALL);
  const [tab, setTab] = useState<"up" | "past">("up");
  const today = useToday();

  const list = useMemo(() => {
    if (!today) return [];
    return events
      .filter((e) => (tab === "up" ? e.date >= today : e.date < today) && (cat === ALL || e.category === cat))
      .sort((a, b) => (tab === "up" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date)));
  }, [events, cat, tab, today]);

  return (
    <>
      <div className="filters" role="group" aria-label={t("Filter by type", "按类型筛选")}>
        {[ALL, ...CATEGORIES].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c === ALL ? t("All", "全部") : category(lang, c)}
          </button>
        ))}
      </div>
      <div className="wrap" style={{ marginTop: "clamp(48px,6vw,80px)", textAlign: "left" }}>
        <div className="tabs" role="tablist">
          <button role="tab" type="button" aria-selected={tab === "up"} onClick={() => setTab("up")}>{t("Upcoming", "即将举行")}</button>
          <button role="tab" type="button" aria-selected={tab === "past"} onClick={() => setTab("past")}>{t("Past", "往期活动")}</button>
        </div>
        <div aria-live="polite">
          {today && list.length === 0 && (
            <p className="empty">
              {t(
                `No ${cat === ALL ? "" : cat.toLowerCase() + " "}events in this view yet. The reading room is open Tuesday to Thursday, 10:00 am – 5:00 pm.`,
                `暂无${cat === ALL ? "" : category(lang, cat) + "类"}活动。阅览室于周二至周四上午 10:00 – 下午 5:00 开放。`,
              )}
            </p>
          )}
          {list.map((e) => {
            const { d, m, y } = splitDate(e.date, lang);
            const href = e.externalUrl || to(lang, `/whats-on/${e.slug}`);
            const inner = (
              <>
                {e.dateTba ? (
                  <time>
                    <b>{t("TBA", "待定")}</b>
                    {t(y, `${y}年`)}
                  </time>
                ) : (
                  <time dateTime={e.date}>
                    <b>{d}</b>
                    {t(`${m} ${y}`, `${y}年${m}`)}
                  </time>
                )}
                <div>
                  <span className="chip">{category(lang, e.category)}</span>
                  <h3 style={{ marginTop: 10 }}>{e.title}</h3>
                  <p>{e.when}</p>
                </div>
                <span className="go" aria-hidden="true">{e.externalUrl ? "↗" : "→"}</span>
              </>
            );
            return e.externalUrl ? (
              <a key={e.slug} className="evrow" href={href} target="_blank" rel="noopener">{inner}</a>
            ) : (
              <Link key={e.slug} className="evrow" href={href}>{inner}</Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
