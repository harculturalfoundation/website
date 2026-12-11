import type { Metadata } from "next";
import Link from "next/link";
import { ABN } from "@/lib/site";
import { PageHero } from "@/components/blocks";
import { DonateForm } from "@/components/DonateForm";

export const metadata: Metadata = {
  title: "Support the Foundation",
  description: "HAR Cultural Foundation Ltd is endorsed as a Deductible Gift Recipient. Donations of $2 or more are tax deductible in Australia.",
};

export default function Support() {
  return (
    <>
      <PageHero img={{ src: "/img/c-together.jpg", alt: "Two friends arm in arm watching the outdoor concert" }} title="Support the Foundation" crumb="Get involved" caption="HOPE outdoor concert, HAR Creative Week 2026" position="50% 40%" short />
      <section className="band">
        <div className="wrap give">
          <div>
            <p className="statement acc" style={{ textAlign: "left", fontSize: "clamp(28px,3vw,44px)", margin: 0 }}>Donations of $2 or more are tax deductible in Australia.</p>
            <p className="lede" style={{ marginTop: 28, color: "var(--mute)" }}>
              Your gift keeps the reading room open, programs free, and artists paid. HAR Cultural Foundation Ltd is endorsed as a Deductible Gift Recipient: donations of $2 or more are tax deductible in Australia.
            </p>
            <p style={{ marginTop: 28, fontSize: 15, opacity: 0.85 }}>ABN {ABN} · Registered with the ACNC</p>
          </div>
          <DonateForm />
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="statement" style={{ marginBottom: "clamp(48px,6vw,88px)" }}>Ways to give</p>
          <div className="ways">
            <div><h3>Donate</h3><p>One-off or monthly gifts to the Foundation’s charitable purposes. Tax-deductible receipts are emailed automatically.</p></div>
            <div id="partner"><h3>Fund a program</h3><p>Support artist presentation, exhibition production, bilingual print materials and community events.</p></div>
            <div><h3>Host or partner</h3><p>Host an exhibition, a lecture or a community concert, or co-present a conversation, tour or workshop.</p></div>
            <div><h3>Volunteer</h3><p>Help at the reading room, at events and during HAR Creative Week.</p></div>
          </div>
          <p className="center" style={{ marginTop: 56 }}><Link className="pill solid" href="/contact">Talk to us about partnering</Link></p>
        </div>
      </section>
    </>
  );
}
