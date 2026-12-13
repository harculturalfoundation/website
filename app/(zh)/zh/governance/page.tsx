import { GovernanceView, governanceMeta } from "@/views/Governance";

export const metadata = governanceMeta("zh");

export default function Page() {
  return <GovernanceView lang="zh" />;
}
