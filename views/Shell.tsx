import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pick, type Lang } from "@/lib/i18n";

/** The <html> document shared by the English and Chinese root layouts. */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = pick(lang);
  return (
    <html lang={t("en", "zh-Hans")}>
      <body>
        <a className="skip" href="#main">{t("Skip to content", "跳到正文")}</a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
