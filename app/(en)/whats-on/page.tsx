import { WhatsOnView, whatsOnMeta } from "@/views/WhatsOn";

export const metadata = whatsOnMeta("en");

export default function Page() {
  return <WhatsOnView lang="en" />;
}
