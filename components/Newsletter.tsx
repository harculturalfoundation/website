"use client";

import { useState } from "react";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "newsletter", email }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) {
      setState("done");
      setMsg("Thank you. You’re on the list.");
    } else {
      setState("error");
      setMsg(data.message || "Sorry, that didn’t go through. Please email us instead.");
    }
  }

  return (
    <>
      <form className="news" onSubmit={submit}>
        <input type="email" name="email" required aria-label="Email" placeholder="Email" autoComplete="email" />
        <button disabled={state === "sending"}>Subscribe</button>
      </form>
      {msg && <p role="status" style={{ fontSize: 13, margin: "8px 0 0", color: "#b7b2a9" }}>{msg}</p>}
    </>
  );
}
