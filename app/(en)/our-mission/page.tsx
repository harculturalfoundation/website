import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("our-mission", "en");

export default function Page() {
  return <AboutPage slug="our-mission" lang="en" />;
}
