"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useToday } from "@/lib/client-hooks";
import { CATEGORIES, type EventItem } from "@/lib/types";
import { splitDate } from "@/lib/site";

const ALL = "All";

export function EventList({ events }: { events: EventItem[] }) {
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
      <div className="filters" role="group" aria-label="Filter by type">
        {[ALL, ...CATEGORIES].map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="wrap" style={{ marginTop: "clamp(48px,6vw,80px)", textAlign: "left" }}>
        <div className="tabs" role="tablist">
          <button role="tab" type="button" aria-selected={tab === "up"} onClick={() => setTab("up")}>Upcoming</button>
          <button role="tab" type="button" aria-selected={tab === "past"} onClick={() => setTab("past")}>Past</button>
        </div>
        <div aria-live="polite">
          {today && list.length === 0 && (
            <p className="empty">
              No {cat === ALL ? "" : cat.toLowerCase() + " "}events in this view yet. The reading room is open Tuesday to Thursday, 10:00 am – 5:00 pm.
            </p>
          )}
          {list.map((e) => {
            const { d, m, y } = splitDate(e.date);
            const href = e.externalUrl || `/whats-on/${e.slug}`;
            const inner = (
              <>
                {e.dateTba ? (
                  <time>
                    <b>TBA</b>
                    {y}
                  </time>
                ) : (
                  <time dateTime={e.date}>
                    <b>{d}</b>
                    {m} {y}
                  </time>
                )}
                <div>
                  <span className="chip">{e.category}</span>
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
