import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("harbookclub", "zh");

export default function Page() {
  return <AboutPage slug="harbookclub" lang="zh" />;
}
