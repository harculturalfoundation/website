"use client";

import { useState } from "react";
import { pick, type Lang } from "@/lib/i18n";
import { DONATE_URL_MONTHLY, DONATE_URL_ONCE, EMAIL } from "@/lib/site";

const IMPACT: Record<number, [en: string, zh: string]> = {
  25: ["Covers reading materials for a week of the reading circle.", "可支付读书小组一周的阅读材料。"],
  50: ["Helps keep the reading room open, free, for a day.", "帮助阅览室免费开放一天。"],
  100: ["Supports a public talk: venue, speaker and printed materials.", "支持一场公开讲座：场地、讲者与印刷资料。"],
  250: ["Contributes to an artist’s presentation at HAR Creative Week.", "资助一位艺术家在山书坊创意文化周的展示。"],
};
const ANY_GIFT: [en: string, zh: string] = [
  "Every gift supports free reading, culture and community programs.",
  "每一份捐款都在支持免费的阅读、文化与社区项目。",
];

/**
 * Hands the visitor to the payment provider's hosted page (Stripe Payment Link),
 * which issues the tax receipt. Card details never touch this site.
 */
export function DonateForm({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const [freq, setFreq] = useState<"once" | "month">("once");
  const [amt, setAmt] = useState(50);
  const [other, setOther] = useState("");
  const [msg, setMsg] = useState("");
  const base = freq === "month" ? DONATE_URL_MONTHLY : DONATE_URL_ONCE;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!base) {
      setMsg(
        t(
          `Online giving opens soon. To give now, please email ${EMAIL} and we’ll send bank transfer details and a receipt.`,
          `在线捐款即将开通。如欲现在捐款，请发送电邮至 ${EMAIL}，我们会提供银行转账资料与收据。`,
        ),
      );
      return;
    }
    const url = new URL(base);
    // Stripe Payment Links accept a prefilled amount only for "customer chooses" prices; otherwise this is ignored.
    url.searchParams.set("__prefilled_amount", String(Math.round(amt * 100)));
    window.location.assign(url.toString());
  }

  return (
    <form className="box" onSubmit={submit}>
      <div className="seg" role="group" aria-label={t("Frequency", "捐款频率")}>
        <button type="button" aria-pressed={freq === "once"} onClick={() => setFreq("once")}>{t("One-off", "单次")}</button>
        <button type="button" aria-pressed={freq === "month"} onClick={() => setFreq("month")}>{t("Monthly", "每月")}</button>
      </div>
      <div className="amts" role="group" aria-label={t("Amount", "金额")}>
        {[25, 50, 100, 250].map((a) => (
          <button key={a} type="button" aria-pressed={!other && amt === a} onClick={() => { setAmt(a); setOther(""); }}>${a}</button>
        ))}
      </div>
      <label htmlFor="other">{t("Other amount (AUD)", "其他金额（澳元）")}</label>
      <input
        id="other"
        inputMode="decimal"
        placeholder={t("e.g. 75", "例如 75")}
        value={other}
        onChange={(e) => {
          setOther(e.target.value);
          const v = parseFloat(e.target.value);
          if (v > 0) setAmt(Math.round(v * 100) / 100);
        }}
      />
      <p className="impact" style={{ marginTop: 16 }}>{t(...(IMPACT[amt] ?? ANY_GIFT))}</p>
      <button className="pill bl" type="submit" style={{ width: "100%", justifyContent: "center" }} disabled={amt < 2}>
        {freq === "month" ? t(`Give $${amt || 0} monthly`, `每月捐款 $${amt || 0}`) : t(`Give $${amt || 0}`, `捐款 $${amt || 0}`)}
      </button>
      <p className="sample" role="status" style={{ margin: "12px 0 0" }}>
        {msg || t("Donations of $2 or more are tax deductible. Your receipt is emailed by our payment provider.", "2 澳元或以上的捐款可抵扣税款。收据将由我们的支付服务商以电邮发送。")}
      </p>
    </form>
  );
}
