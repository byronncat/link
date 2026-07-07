import { cn } from "@/libs/utils";
import { IconCn } from "../constant";
import Tooltip from "../../tooltip";
import {
  FileSearch,
  NetworkChart,
  Layout,
  Calendar,
  CopyList,
  Command,
  TableLayout,
} from "@boxicons/react";

export default function MiniSidebar() {
  const icons = [
    {
      Icon: FileSearch,
      tooltip: "Open quick switcher",
    },
    {
      Icon: NetworkChart,
      tooltip: "Open graph view",
    },
    {
      Icon: Layout,
      tooltip: "Create new canvas",
    },
    {
      Icon: Calendar,
      tooltip: "Open today's daily note",
    },
    {
      Icon: CopyList,
      tooltip: "Insert template",
    },
    {
      Icon: Command,
      tooltip: "Open command palette",
    },
    {
      Icon: TableLayout,
      tooltip: "Create new base",
    },
  ];

  return (
    <div
      className={cn(
        "w-[40px] h-full pt-[12px]",
        "flex flex-col items-center gap-[12px]",
      )}
    >
      {icons.map((item) => (
        <Tooltip key={item.tooltip} content={item.tooltip} side="right">
          <button aria-label={item.tooltip} className={IconCn} type="button">
            <item.Icon className="size-full" />
          </button>
        </Tooltip>
      ))}
    </div>
  );
}
