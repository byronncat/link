import Files from "./files";
import Search from "./search";
import Bookmarks from "./bookmarks";
import type { LeftSidebarTab } from "../type";

export default function Tabs({
  activeTab,
  className,
}: {
  activeTab: LeftSidebarTab;
  className?: string;
}) {
  if (activeTab === "search") return <Search className={className} />;

  if (activeTab === "bookmarks") return <Bookmarks className={className} />;

  return <Files className={className} />;
}
