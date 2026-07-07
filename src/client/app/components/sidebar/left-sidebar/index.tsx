import type { LeftSidebarTab } from "./type";
import { useState } from "react";
import { cn } from "@/libs/utils";
import { SIDEBAR_MIN_WIDTH, COLLAPSED_SIDEBAR_WIDTH } from "../constant";
import Resize from "../resize";
import MiniSidebar from "./mini-sidebar";
import Header from "./header";
import Tabs from "./tabs";

export function LeftSidebar({ className }: { className?: string }) {
  const [width, setWidth] = useState(SIDEBAR_MIN_WIDTH);
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<LeftSidebarTab>("files");

  return (
    <Resize
      side="left"
      width={width}
      setWidth={setWidth}
      disable={!expanded}
      onResizeBelowMin={() => {
        setExpanded(false);
        setWidth(COLLAPSED_SIDEBAR_WIDTH);
      }}
    >
      <aside
        className={cn(
          "bg-sidebar text-sidebar-foreground border-r border-divider",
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
            setWidth(expanded ? COLLAPSED_SIDEBAR_WIDTH : SIDEBAR_MIN_WIDTH);
          }}
        />
        <div className="flex flex-row grow min-h-0">
          <MiniSidebar />
          <Tabs
            activeTab={activeTab}
            className={cn(
              "border-l border-divider",
              expanded ? "block" : "hidden",
            )}
          />
        </div>
      </aside>
    </Resize>
  );
}
