import { AboutPage, aboutMeta } from "@/components/AboutPage";

export const metadata = aboutMeta("our-vision", "en");

export default function Page() {
  return <AboutPage slug="our-vision" lang="en" />;
}
