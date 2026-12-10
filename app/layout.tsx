import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HAR Cultural Foundation Ltd | Building Belonging Through Culture, Reading, and Community",
    template: "%s | HAR Cultural Foundation",
  },
  description:
    "HAR Cultural Foundation is a not-for-profit organisation committed to advancing public welfare and culture in Australia. Home of HAR Book Club and HAR Creative Week, Box Hill, Melbourne.",
  openGraph: {
    type: "website",
    siteName: "HAR Cultural Foundation",
    locale: "en_AU",
    images: [{ url: "/img/hero-poster.jpg", width: 1280, height: 720 }],
  },
};

export const viewport: Viewport = { themeColor: "#141414", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
