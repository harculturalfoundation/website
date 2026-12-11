import type { Metadata } from "next";
import { EMAIL, FACEBOOK, INSTAGRAM, MAPS } from "@/lib/site";
import { PageHero } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Visit & contact",
  description: "HAR Book Club, Rejoice Hall, 2-6 Oxford Street, Box Hill. Open Tuesday to Thursday, 10:00 am – 5:00 pm. Free admission.",
};

export default function Contact() {
  return (
    <>
      <PageHero img={{ src: "/img/o22.jpg", alt: "Rows of bookshelves in the HAR Book Club reading room" }} title="Visit & contact" crumb="Visit" caption="The HAR Book Club reading room" position="50% 45%" short />
      <section className="band">
        <div className="wrap cgrid">
          <div>
            <p className="hrs">Open Hours<br /><span style={{ color: "var(--acc)" }}>Tuesday to Thursday,<br />10:00 am – 5:00 pm</span></p>
            <p>Open to all members of the general public.</p>
            <p>Free admission, on-site reading, and study.</p>
            <dl className="visitdl">
              <dt>Address</dt><dd>Rejoice Hall, 2–6 Oxford Street, Box Hill VIC 3128</dd>
              <dt>By train</dt><dd>Five minutes’ walk from Box Hill Station, straight down Oxford Street.</dd>
              <dt>By car</dt><dd>No on-site parking; street parking is limited.</dd>
              <dt>Email</dt><dd><a className="tlink" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
              <dt>Social</dt><dd><a className="tlink" href={INSTAGRAM}>Instagram @harbookclub</a> · <a className="tlink" href={FACEBOOK}>Facebook</a></dd>
            </dl>
            <p style={{ marginTop: 28 }}><a className="pill solid ext" href={MAPS} target="_blank" rel="noopener">Open in Google Maps</a></p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
