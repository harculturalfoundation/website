import { ContactView, contactMeta } from "@/views/Contact";

export const metadata = contactMeta("zh");

export default function Page() {
  return <ContactView lang="zh" />;
}
