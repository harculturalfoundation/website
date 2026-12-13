import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found · 找不到页面 | HAR Cultural Foundation" };

/** Shown for addresses that match no page in either language, so it speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="ptitle" style={{ minHeight: "100vh" }}>
          <div className="wrap">
            <h1>Page not found</h1>
            <p className="lede">The page you’re looking for may have moved.</p>
            <p className="lede" lang="zh-Hans">找不到页面，您查找的页面可能已移动。</p>
            <p style={{ marginTop: 32, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              {/* Plain links: this page sits outside both language layouts */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a className="pill" href="/">Back to home</a>
              <a className="pill" href="/zh" lang="zh-Hans">返回中文首页</a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
