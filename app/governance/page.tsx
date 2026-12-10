import type { Metadata } from "next";
import Link from "next/link";
import { ABN, ACNC_REGISTER_URL, EMAIL } from "@/lib/site";
import { PageTitle, SubNav } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Governance",
  description: "Registration, tax status and reporting for HAR Cultural Foundation Ltd, a registered charity.",
};

/** Annual reports: add { label, href, kind } entries when the documents are supplied (files go in /public/reports). */
const REPORTS: { label: string; href: string; kind: string }[] = [];

export default function Governance() {
  return (
    <>
      <PageTitle
        title="Governance"
        crumb="About"
        lede="HAR Cultural Foundation Ltd is a not-for-profit charitable organisation and does not operate for profit. All income and resources are applied solely to advancing our charitable purposes and public benefit."
      />
      <SubNav current="/governance" />
      <section className="band">
        <div className="wrap">
          <div className="col gov">
            <table>
              <tbody>
                <tr><th>Legal name</th><td>HAR Cultural Foundation Ltd · HAR 文化基金会</td></tr>
                <tr><th>ABN</th><td>{ABN}</td></tr>
                <tr><th>Established</th><td>17 December 2025</td></tr>
                <tr><th>Charity registration</th><td>Registered Charity with the Australian Charities and Not-for-profits Commission (ACNC)</td></tr>
                <tr><th>Tax status</th><td>Endorsed Deductible Gift Recipient (DGR). Donations of $2 or more are tax deductible.</td></tr>
                <tr><th>Charitable purposes</th><td>Advancing Social or Public Welfare; Advancing Culture. <Link className="tlink" href="/our-mission">Our Mission</Link></td></tr>
                <tr><th>Address</th><td>2–6 Oxford Street, Box Hill VIC 3128</td></tr>
                <tr><th>Contact</th><td><a className="tlink" href={`mailto:${EMAIL}`}>{EMAIL}</a></td></tr>
              </tbody>
            </table>
            <h2 className="h2" style={{ margin: "88px 0 16px", fontSize: 32 }}>Funding acknowledgement</h2>
            <p className="mute">HAR Creative Week 2026 received funding support from the Department of Premier and Cabinet, Victorian Government.</p>
            <h2 className="h2" style={{ margin: "72px 0 8px", fontSize: 32 }}>Reports</h2>
            <div className="reports">
              <a href={ACNC_REGISTER_URL} target="_blank" rel="noopener">ACNC Charity Register listing <span>↗</span></a>
              {REPORTS.map((r) => (
                <a key={r.href} href={r.href}>{r.label} <span>{r.kind}</span></a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
