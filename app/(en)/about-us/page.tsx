import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("about-us", "en");

export default function Page() {
  return <AboutPage slug="about-us" lang="en" />;
}
