import Link from "next/link";
import { Logo } from "./Logo";
import { ABN, ACNC_REGISTER_URL, ACNC_TICK, CW_URL, EMAIL, FACEBOOK, INSTAGRAM } from "@/lib/site";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <>
      <section className="band ack">
        <div className="wrap">
          <h2>Acknowledgement of Country</h2>
          <p>
            We acknowledge the Wurundjeri Woi-wurrung people of the Kulin Nation as the Traditional Owners of the land on
            which we gather, and pay our respects to their Elders past and present.
          </p>
        </div>
      </section>
      <footer className="band foot">
        <div className="wrap">
          <div className="lg">
            <Logo />
            <p style={{ margin: "22px 0 0", maxWidth: "26em", color: "#b7b2a9" }}>
              Through reading, culture, and community, we help people find belonging—and help communities grow stronger
              together.
            </p>
          </div>
          <nav aria-label="About">
            <h4>About HAR</h4>
            <Link href="/about-us">About Us</Link>
            <Link href="/our-mission">Our Mission</Link>
            <Link href="/our-vision">Vision &amp; Values</Link>
            <hr />
            <Link href="/governance">Governance</Link>
          </nav>
          <nav aria-label="Programs">
            <h4>Programs</h4>
            <Link href="/harbookclub">HAR Book Club</Link>
            <Link href="/whats-on">What’s On</Link>
            <Link href="/journal">Journal</Link>
            <hr />
            <a href={CW_URL}>HAR Creative Week ↗</a>
          </nav>
          <nav aria-label="Visit">
            <h4>Visit</h4>
            <p style={{ margin: "0 0 10px" }}>
              Tuesday to Thursday
              <br />
              10:00 am – 5:00 pm
              <br />
              Free admission
            </p>
            <p style={{ margin: "0 0 10px" }}>
              Rejoice Hall, 2–6 Oxford Street
              <br />
              Box Hill VIC 3128
            </p>
            <hr />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Link href="/support">Donate</Link>
            <Link href="/support#partner">Partner with us</Link>
          </nav>
        </div>
        <div className="wrap row2">
          <div>
            <h4>Get the latest from HAR</h4>
            <Newsletter />
          </div>
          <div>
            <h4>Social media</h4>
            <div className="soc">
              <a href={INSTAGRAM} aria-label="Instagram">IG</a>
              <a href={FACEBOOK} aria-label="Facebook">f</a>
            </div>
          </div>
          <div style={{ gridColumn: "span 2" }}>
            <h4>Registered charity</h4>
            <div className="tick">
              <a href={ACNC_REGISTER_URL} target="_blank" rel="noopener" aria-label="View our listing on the ACNC Charity Register">
                {ACNC_TICK ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={ACNC_TICK} alt="ACNC Registered Charity" width={72} height={72} />
                ) : (
                  <span className="slot">ACNC<br />Charity Tick</span>
                )}
              </a>
              <span>
                Registered Charity with the Australian Charities and Not-for-profits Commission (ACNC)
                <br />
                已注册为澳大利亚慈善与非营利委员会（ACNC）慈善机构
                <br />
                Deductible Gift Recipient · ABN {ABN}
              </span>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 HAR CULTURAL FOUNDATION LTD · HAR 文化基金会</span>
          <span className="sp" />
          <Link href="/governance">Governance &amp; reports</Link>
        </div>
      </footer>
    </>
  );
}
