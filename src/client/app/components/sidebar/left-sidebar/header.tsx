import type { ComponentType } from "react";
import type { LeftSidebarTab } from "./type";
import { cn } from "@/libs/utils";
import { IconCn } from "../constant";
import Tooltip from "../../tooltip";
import { Sidebar, Folder, Search, Bookmark } from "@boxicons/react";

export default function Header({
  activeTab,
  expanded,
  selectTab,
  toggleExpanded,
}: {
  activeTab: LeftSidebarTab;
  expanded: boolean;
  selectTab: (tab: LeftSidebarTab) => void;
  toggleExpanded: () => void;
}) {
  const icons = [
    {
      Icon: Folder,
      tab: "files",
      tooltip: "Open folders",
    },
    {
      Icon: Search,
      tab: "search",
      tooltip: "Search",
    },
    {
      Icon: Bookmark,
      tab: "bookmarks",
      tooltip: "Bookmarks",
    },
  ] satisfies {
    Icon: ComponentType<{ className?: string }>;
    tab: LeftSidebarTab;
    tooltip: string;
  }[];

  return (
    <div
      className={cn(
        "flex flex-row items-center",
        "px-[6px] py-[6px]",
        "border-b border-divider",
      )}
    >
      <Tooltip content={expanded ? "Collapse" : "Expand"} side="right">
        <button
          aria-label={expanded ? "Collapse left sidebar" : "Expand left sidebar"}
          type="button"
          onClick={toggleExpanded}
          className={IconCn}
        >
          <Sidebar className="size-full" />
        </button>
      </Tooltip>
      <nav
        className={cn(
          "flex-row items-center gap-[8px] ml-[12px]",
          expanded ? "flex" : "hidden",
        )}
      >
        {icons.map((item) => (
          <Tooltip key={item.tooltip} content={item.tooltip} side="bottom">
            <button
              aria-label={item.tooltip}
              aria-pressed={activeTab === item.tab}
              className={cn(
                IconCn,
                activeTab === item.tab &&
                  "bg-sidebar-foreground/20 text-foreground/90 dark:text-foreground",
              )}
              onClick={() => selectTab(item.tab)}
              type="button"
            >
              <item.Icon className="size-full" />
            </button>
          </Tooltip>
        ))}
      </nav>
    </div>
  );
}
