import { HomeView, homeMeta } from "@/views/Home";

export const metadata = homeMeta("zh");

export default function Page() {
  return <HomeView lang="zh" />;
}
