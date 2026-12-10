import Link from "next/link";

export default function NotFound() {
  return (
    <section className="ptitle" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <h1>Page not found</h1>
        <p className="lede">The page you’re looking for may have moved.</p>
        <p style={{ marginTop: 32 }}><Link className="pill" href="/">Back to home</Link></p>
      </div>
    </section>
  );
}
