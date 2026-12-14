import { EMAIL } from "@/lib/site";

/** Shown in place of an online form until the service behind it is switched on. */
export function EmailPrompt({ title, text, subject, button }: { title: string; text: string; subject: string; button: string }) {
  return (
    <div className="box">
      <h2 style={{ fontSize: 30, marginBottom: 14 }}>{title}</h2>
      <p className="mute">{text}</p>
      <p style={{ fontSize: "clamp(19px,1.8vw,24px)", margin: "24px 0", overflowWrap: "anywhere" }}>
        <a className="tlink" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <a className="pill" href={`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`}>{button}</a>
    </div>
  );
}
