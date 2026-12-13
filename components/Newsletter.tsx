"use client";

import { useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

export function Newsletter({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "newsletter", lang, email }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setState("done");
      setMsg(t("Thank you. You’re on the list.", "谢谢您，订阅成功。"));
    } else {
      setState("error");
      setMsg(data.message || t("Sorry, that didn’t go through. Please email us instead.", "抱歉，订阅未成功。请直接发送电邮给我们。"));
    }
  }

  return (
    <>
      <form className="news" onSubmit={submit}>
        <input type="email" name="email" required aria-label={t("Email", "电邮")} placeholder={t("Email", "电邮")} autoComplete="email" />
        <button disabled={state === "sending"}>{t("Subscribe", "订阅")}</button>
      </form>
      {msg && <p role="status" style={{ fontSize: 13, margin: "8px 0 0", color: "#b7b2a9" }}>{msg}</p>}
    </>
  );
}
