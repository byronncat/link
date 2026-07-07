import { cn } from "@/libs/utils";

export const COLLAPSED_SIDEBAR_WIDTH = 40;
export const SIDEBAR_MIN_WIDTH = 240;
export const SIDEBAR_COLLAPSE_THRESHOLD_OFFSET = 80;
export const SIDEBAR_STEP = 16;

export const IconCn = cn(
  "size-[28px] p-[4px] rounded-[4px] text-sidebar-foreground",
  "cursor-pointer hover:bg-sidebar-foreground/20",
  "focus-visible:outline-none focus-visible:bg-sidebar-foreground/20 focus-visible:text-foreground",
);
