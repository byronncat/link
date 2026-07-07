import type { ComponentType } from "react";
import type { RightSidebarTab } from "./type";
import { cn } from "@/libs/utils";
import { IconCn } from "../constant";
import Tooltip from "../../tooltip";
import { Sidebar, ListUl, PriceTagAlt, LinkBreak, Link } from "@boxicons/react";

export default function Header({
  activeTab,
  expanded,
  selectTab,
  toggleExpanded,
}: {
  activeTab: RightSidebarTab;
  expanded: boolean;
  selectTab: (tab: RightSidebarTab) => void;
  toggleExpanded: () => void;
}) {
  const icons = [
    {
      Icon: LinkBreak,
      tab: "backlinks",
      tooltip: "Backlinks for <page>",
    },
    {
      Icon: Link,
      tab: "outgoing-links",
      tooltip: "Outgoing links from <page>",
    },
    {
      Icon: PriceTagAlt,
      tab: "tags",
      tooltip: "Tags",
    },
    {
      Icon: ListUl,
      tab: "outline",
      tooltip: "Outline of <page>",
    },
  ] satisfies {
    Icon: ComponentType<{ className?: string }>;
    tab: RightSidebarTab;
    tooltip: string;
  }[];

  return (
    <div
      className={cn(
        "flex flex-row items-center justify-between",
        "px-[6px] py-[6px]",
        expanded && "border-b border-divider",
      )}
    >
      <nav
        className={cn(
          "flex-row items-center gap-[8px] ml-[4px]",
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
      <Tooltip content="Collapse" side="left">
        <button
          aria-label="Collapse right sidebar"
          type="button"
          onClick={toggleExpanded}
          className={IconCn}
        >
          <Sidebar className="size-full" />
        </button>
      </Tooltip>
    </div>
  );
}
