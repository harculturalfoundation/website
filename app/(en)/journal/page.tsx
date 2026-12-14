import { JournalView, journalMeta } from "@/views/Journal";

export const generateMetadata = () => journalMeta("en");

export default function Page() {
  return <JournalView lang="en" />;
}
