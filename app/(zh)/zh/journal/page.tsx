import { JournalView, journalMeta } from "@/views/Journal";

export const generateMetadata = () => journalMeta("zh");

export default function Page() {
  return <JournalView lang="zh" />;
}
