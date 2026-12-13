import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("harbookclub", "en");

export default function Page() {
  return <AboutPage slug="harbookclub" lang="en" />;
}
