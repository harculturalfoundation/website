import { SupportView, supportMeta } from "@/views/Support";

export const metadata = supportMeta("en");

export default function Page() {
  return <SupportView lang="en" />;
}
