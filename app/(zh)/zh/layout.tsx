import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/views/Shell";
import { SITE_URL } from "@/lib/site";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HAR 文化基金会｜以文化、阅读与社区，共建归属",
    template: "%s｜HAR 文化基金会",
  },
  description:
    "HAR 文化基金会是澳大利亚非营利机构，致力于增进公共福祉与文化发展，旗下有山书坊与山书坊创意文化周，位于墨尔本 Box Hill。",
  openGraph: {
    type: "website",
    siteName: "HAR 文化基金会",
    locale: "zh_CN",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = { themeColor: "#141414", colorScheme: "dark" };

export default function ChineseLayout({ children }: { children: ReactNode }) {
  return <Shell lang="zh">{children}</Shell>;
}
