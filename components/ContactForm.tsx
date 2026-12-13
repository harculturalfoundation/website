"use client";

import { useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

/** The option value stays in English so enquiries reach the office with one set of subjects. */
const SUBJECTS = [
  ["General enquiry", "一般咨询"],
  ["Visiting the Book Club", "参观山书坊"],
  ["Partnerships and venues", "合作与场地"],
  ["Donations and receipts", "捐款与收据"],
  ["Media", "媒体"],
] as const;

export function ContactForm({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setBusy(true);
    setMsg("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "contact",
        lang,
        firstName: f.get("firstName"),
        lastName: f.get("lastName"),
        email: f.get("email"),
        subject: f.get("subject"),
        message: f.get("message"),
        newsletter: f.get("newsletter") === "on",
        website: f.get("website"),
      }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    setBusy(false);
    if (res?.ok) {
      form.reset();
      setMsg(t("Thank you. We’ve received your message and will reply by email.", "谢谢您。我们已收到您的留言，将以电邮回复。"));
    } else {
      setMsg(data.message || t("Sorry, that didn’t send. Please email us instead.", "抱歉，未能发送。请直接发送电邮给我们。"));
    }
  }

  return (
    <form className="panelb" style={{ borderRadius: "var(--r)", padding: "clamp(22px,3vw,40px)" }} onSubmit={submit}>
      <h2 style={{ fontSize: 30, marginBottom: 8 }}>{t("Contact Us", "联系我们")}</h2>
      <p className="mute">{t("Feel free to contact us with any questions.", "如有任何问题，欢迎与我们联系。")}</p>
      <div className="f2 fld">
        <div><label htmlFor="fn">{t("First Name", "名字")}</label><input id="fn" name="firstName" required autoComplete="given-name" /></div>
        <div><label htmlFor="ln">{t("Last Name", "姓氏")}</label><input id="ln" name="lastName" required autoComplete="family-name" /></div>
      </div>
      <div className="fld"><label htmlFor="em">{t("Email", "电邮")}</label><input id="em" name="email" type="email" required autoComplete="email" /></div>
      <div className="fld">
        <label htmlFor="sb">{t("Subject", "主题")}</label>
        <select id="sb" name="subject">
          {SUBJECTS.map(([en, zh]) => (
            <option key={en} value={en}>{t(en as string, zh as string)}</option>
          ))}
        </select>
      </div>
      <div className="fld"><label htmlFor="ms">{t("Message", "留言")}</label><textarea id="ms" name="message" rows={5} required /></div>
      <div aria-hidden="true" style={{ position: "absolute", left: -9999 }}>
        <label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="chk fld"><input type="checkbox" name="newsletter" /> {t("Sign up for news and updates", "订阅最新消息")}</label>
      <button className="pill solid" type="submit" disabled={busy}>{busy ? t("Sending…", "发送中…") : t("Submit", "提交")}</button>
      {msg && <p className="sample" role="status" style={{ margin: "12px 0 0" }}>{msg}</p>}
    </form>
  );
}
