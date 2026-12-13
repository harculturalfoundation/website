import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("our-vision", "zh");

export default function Page() {
  return <AboutPage slug="our-vision" lang="zh" />;
}
