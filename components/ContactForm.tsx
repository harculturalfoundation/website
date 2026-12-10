"use client";

import { useState } from "react";

export function ContactForm() {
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
      setMsg("Thank you. We’ve received your message and will reply by email.");
    } else {
      setMsg(data.message || "Sorry, that didn’t send. Please email us instead.");
    }
  }

  return (
    <form className="panelb" style={{ borderRadius: "var(--r)", padding: "clamp(22px,3vw,40px)" }} onSubmit={submit}>
      <h2 style={{ fontSize: 30, marginBottom: 8 }}>Contact Us</h2>
      <p className="mute">Feel free to contact us with any questions.</p>
      <div className="f2 fld">
        <div><label htmlFor="fn">First Name</label><input id="fn" name="firstName" required autoComplete="given-name" /></div>
        <div><label htmlFor="ln">Last Name</label><input id="ln" name="lastName" required autoComplete="family-name" /></div>
      </div>
      <div className="fld"><label htmlFor="em">Email</label><input id="em" name="email" type="email" required autoComplete="email" /></div>
      <div className="fld">
        <label htmlFor="sb">Subject</label>
        <select id="sb" name="subject">
          <option>General enquiry</option>
          <option>Visiting the Book Club</option>
          <option>Partnerships and venues</option>
          <option>Donations and receipts</option>
          <option>Media</option>
        </select>
      </div>
      <div className="fld"><label htmlFor="ms">Message</label><textarea id="ms" name="message" rows={5} required /></div>
      <div aria-hidden="true" style={{ position: "absolute", left: -9999 }}>
        <label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="chk fld"><input type="checkbox" name="newsletter" /> Sign up for news and updates</label>
      <button className="pill solid" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit"}</button>
      {msg && <p className="sample" role="status" style={{ margin: "12px 0 0" }}>{msg}</p>}
    </form>
  );
}
