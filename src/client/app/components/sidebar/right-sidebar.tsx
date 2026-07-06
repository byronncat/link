import { useState } from "react";
import Resize from "./resize";
import { cn } from "@/libs/utils";

export function RightSidebar({ className }: { className?: string }) {
  const [width, setWidth] = useState(240);

  return (
    <Resize side="right" width={width} setWidth={setWidth}>
      <div
        className={cn(
          "bg-sidebar text-sidebar-foreground",
          "h-full flex-none",
          className,
        )}
        style={{ width }}
      ></div>
    </Resize>
  );
}
