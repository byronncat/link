import type { RightSidebarTab } from "./type";
import { useState } from "react";
import { cn } from "@/libs/utils";
import { SIDEBAR_MIN_WIDTH, IconCn } from "../constant";
import Resize from "../resize";
import Header from "./header";
import Tabs from "./tabs";
import Tooltip from "@/components/tooltip";
import { Sidebar } from "@boxicons/react";

export function RightSidebar({ className }: { className?: string }) {
  const [width, setWidth] = useState(SIDEBAR_MIN_WIDTH);
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<RightSidebarTab>("outline");

  return expanded ? (
    <Resize
      side="right"
      width={width}
      setWidth={setWidth}
      disable={!expanded}
      onResizeBelowMin={() => {
        setExpanded(false);
      }}
    >
      <aside
        className={cn(
          expanded &&
            "bg-sidebar text-sidebar-foreground border-l border-divider",
          "flex flex-col h-full flex-none",
          className,
        )}
        style={{ width }}
      >
        <Header
          activeTab={activeTab}
          expanded={expanded}
          selectTab={setActiveTab}
          toggleExpanded={() => {
            setExpanded(!expanded);
          }}
        />
        <Tabs
          activeTab={activeTab}
          className={cn(
            "border-l border-divider",
            "flex flex-row grow min-h-0",
          )}
        />
      </aside>
    </Resize>
  ) : (
    <Tooltip
      content="Expand"
      side="left"
      className="absolute top-[6px] right-[6px]"
    >
      <button
        aria-label="Expand right sidebar"
        type="button"
        onClick={() => setExpanded(true)}
        className={IconCn}
      >
        <Sidebar className="size-full" />
      </button>
    </Tooltip>
  );
}
