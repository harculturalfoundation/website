"use client";

import { useState } from "react";
import { DONATE_URL_MONTHLY, DONATE_URL_ONCE, EMAIL } from "@/lib/site";

const IMPACT: Record<number, string> = {
  25: "Covers reading materials for a week of the reading circle.",
  50: "Helps keep the reading room open, free, for a day.",
  100: "Supports a public talk: venue, speaker and printed materials.",
  250: "Contributes to an artist’s presentation at HAR Creative Week.",
};

/**
 * Hands the visitor to the payment provider's hosted page (Stripe Payment Link),
 * which issues the tax receipt. Card details never touch this site.
 */
export function DonateForm() {
  const [freq, setFreq] = useState<"once" | "month">("once");
  const [amt, setAmt] = useState(50);
  const [other, setOther] = useState("");
  const [msg, setMsg] = useState("");
  const base = freq === "month" ? DONATE_URL_MONTHLY : DONATE_URL_ONCE;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!base) {
      setMsg(`Online giving opens soon. To give now, please email ${EMAIL} and we’ll send bank transfer details and a receipt.`);
      return;
    }
    const url = new URL(base);
    // Stripe Payment Links accept a prefilled amount only for "customer chooses" prices; otherwise this is ignored.
    url.searchParams.set("__prefilled_amount", String(Math.round(amt * 100)));
    window.location.href = url.toString();
  }

  return (
    <form className="box" onSubmit={submit}>
      <div className="seg" role="group" aria-label="Frequency">
        <button type="button" aria-pressed={freq === "once"} onClick={() => setFreq("once")}>One-off</button>
        <button type="button" aria-pressed={freq === "month"} onClick={() => setFreq("month")}>Monthly</button>
      </div>
      <div className="amts" role="group" aria-label="Amount">
        {[25, 50, 100, 250].map((a) => (
          <button key={a} type="button" aria-pressed={!other && amt === a} onClick={() => { setAmt(a); setOther(""); }}>${a}</button>
        ))}
      </div>
      <label htmlFor="other">Other amount (AUD)</label>
      <input
        id="other"
        inputMode="decimal"
        placeholder="e.g. 75"
        value={other}
        onChange={(e) => {
          setOther(e.target.value);
          const v = parseFloat(e.target.value);
          if (v > 0) setAmt(Math.round(v * 100) / 100);
        }}
      />
      <p className="impact" style={{ marginTop: 16 }}>{IMPACT[amt] || "Every gift supports free reading, culture and community programs."}</p>
      <button className="pill bl" type="submit" style={{ width: "100%", justifyContent: "center" }} disabled={amt < 2}>
        Give ${amt || 0}{freq === "month" ? " monthly" : ""}
      </button>
      <p className="sample" role="status" style={{ margin: "12px 0 0" }}>
        {msg || "Donations of $2 or more are tax deductible. Your receipt is emailed by our payment provider."}
      </p>
    </form>
  );
}
