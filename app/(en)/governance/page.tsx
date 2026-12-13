import { GovernanceView, governanceMeta } from "@/views/Governance";

export const metadata = governanceMeta("en");

export default function Page() {
  return <GovernanceView lang="en" />;
}
