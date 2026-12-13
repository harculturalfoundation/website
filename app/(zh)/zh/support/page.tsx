import { SupportView, supportMeta } from "@/views/Support";

export const metadata = supportMeta("zh");

export default function Page() {
  return <SupportView lang="zh" />;
}
