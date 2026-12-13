import Link from "next/link";
import { pick, to, type Lang } from "@/lib/i18n";

export function NotFoundView({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <section className="ptitle" style={{ minHeight: "60vh" }}>
      <div className="wrap">
        <h1>{t("Page not found", "找不到页面")}</h1>
        <p className="lede">{t("The page you’re looking for may have moved.", "您查找的页面可能已移动。")}</p>
        <p style={{ marginTop: 32 }}><Link className="pill" href={to(lang, "/")}>{t("Back to home", "返回首页")}</Link></p>
      </div>
    </section>
  );
}
