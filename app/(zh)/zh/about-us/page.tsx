import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("about-us", "zh");

export default function Page() {
  return <AboutPage slug="about-us" lang="zh" />;
}
