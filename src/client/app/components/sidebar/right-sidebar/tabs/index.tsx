import type { RightSidebarTab } from "../type";

export default function Tabs({
  activeTab,
}: {
  activeTab: RightSidebarTab;
  className?: string;
}) {
  return <div>{activeTab}</div>;
}
