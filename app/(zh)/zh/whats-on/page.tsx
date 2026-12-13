import { WhatsOnView, whatsOnMeta } from "@/views/WhatsOn";

export const metadata = whatsOnMeta("zh");

export default function Page() {
  return <WhatsOnView lang="zh" />;
}
