import { pick } from "@/lib/i18n";
import { EMAIL } from "@/lib/site";

/**
 * Contact form and newsletter sign-ups.
 * Sends an email to CONTACT_TO (default info@harfoundation.org.au) through Resend
 * when RESEND_API_KEY is set. Without a key it answers 503 so the form can tell
 * the visitor to email the foundation directly.
 */
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ message: "Invalid request." }, { status: 400 });
  }

  const t = pick(body.lang === "zh" ? "zh" : "en");

  // Honeypot: real people leave this empty
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const kind = body.kind === "newsletter" ? "newsletter" : "contact";
  const email = clean(body.email, 200);
  if (!isEmail(email)) return Response.json({ message: t("Please enter a valid email address.", "请输入有效的电邮地址。") }, { status: 400 });

  const first = clean(body.firstName, 100);
  const last = clean(body.lastName, 100);
  const subject = clean(body.subject, 120) || "General enquiry";
  const message = clean(body.message, 5000);
  const newsletter = body.newsletter === true;
  if (kind === "contact" && (!first || !last || !message)) {
    return Response.json({ message: t("Please fill in your name and message.", "请填写姓名与留言。") }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json(
      { message: t(`Online messages aren’t switched on yet. Please email ${EMAIL}.`, `在线留言尚未开通，请发送电邮至 ${EMAIL}。`) },
      { status: 503 },
    );
  }

  const text =
    kind === "newsletter"
      ? `Newsletter sign-up: ${email}`
      : `From: ${first} ${last} <${email}>\nSubject: ${subject}\nNewsletter: ${newsletter ? "yes" : "no"}\n\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "HAR website <website@harfoundation.org.au>",
      to: [process.env.CONTACT_TO || EMAIL],
      reply_to: email,
      subject: kind === "newsletter" ? "Website: newsletter sign-up" : `Website: ${subject}`,
      text,
    }),
  });

  if (!res.ok) return Response.json({ message: t(`Sorry, that didn’t send. Please email ${EMAIL}.`, `抱歉，未能发送。请发送电邮至 ${EMAIL}。`) }, { status: 502 });
  return Response.json({ ok: true });
}
