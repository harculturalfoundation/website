import { JournalView, journalMeta } from "@/views/Journal";

export const metadata = journalMeta("en");

export default function Page() {
  return <JournalView lang="en" />;
}
