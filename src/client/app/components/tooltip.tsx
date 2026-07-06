import type { ReactNode } from "react";
import { cn } from "@/libs/utils";

type TooltipSide = "top" | "right" | "bottom" | "left";

const sideClassName: Record<TooltipSide, string> = {
  top: "bottom-full left-1/2 mb-[8px] -translate-x-1/2",
  right: "left-full top-1/2 ml-[8px] -translate-y-1/2",
  bottom: "left-1/2 top-full mt-[8px] -translate-x-1/2",
  left: "right-full top-1/2 mr-[8px] -translate-y-1/2",
};

const arrowClassName: Record<TooltipSide, string> = {
  top: "left-1/2 top-full -translate-x-1/2 -translate-y-1/2",
  right: "right-full top-1/2 -translate-y-1/2 translate-x-1/2",
  bottom: "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2",
  left: "left-full top-1/2 -translate-x-1/2 -translate-y-1/2",
};

export function Tooltip({
  children,
  className,
  content,
  side = "top",
}: {
  children: ReactNode;
  className?: string;
  content: ReactNode;
  side?: TooltipSide;
}) {
  return (
    <span className={cn("group/tooltip relative inline-flex", className)}>
      {children}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute z-50",
          "text-[12px] whitespace-nowrap leading-none",
          "px-[8px] py-[6px] rounded-[4px]",
          "bg-tooltip text-tooltip-foreground",
          "opacity-0 shadow-sm",
          "transition-opacity duration-150 ease-in-out",
          "group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100",
          sideClassName[side],
        )}
      >
        {content}
        <span
          className={cn(
            "absolute size-2 rotate-45 bg-tooltip",
            arrowClassName[side],
          )}
        />
      </span>
    </span>
  );
}
