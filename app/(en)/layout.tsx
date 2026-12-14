import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Shell } from "@/views/Shell";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HAR Cultural Foundation | Building Belonging Through Culture, Reading, and Community",
    template: "%s | HAR Cultural Foundation",
  },
  description:
    "A not-for-profit advancing public welfare and culture in Australia. Home of HAR Book Club and HAR Creative Week in Box Hill, Melbourne.",
  openGraph: {
    type: "website",
    siteName: "HAR Cultural Foundation",
    locale: "en_AU",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = { themeColor: "#141414", colorScheme: "dark" };

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
