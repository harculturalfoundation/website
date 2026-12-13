import { JournalView, journalMeta } from "@/views/Journal";

export const metadata = journalMeta("zh");

export default function Page() {
  return <JournalView lang="zh" />;
}
