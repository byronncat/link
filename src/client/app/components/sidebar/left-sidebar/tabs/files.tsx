import { cn } from "@/libs/utils";
import { IconCn } from "../../constant";
import Tooltip from "../../../tooltip";
import {
  ArrowUpNarrowWide,
  ChevronDown,
  ChevronsDownUp,
  Edit,
  GalleryVertical,
  FolderPlus,
} from "@boxicons/react";

type NavigationFile = {
  name: string;
  extension: string;
};

type NavigationGroup = {
  name: string;
  files: NavigationFile[];
};

const looseNavigationFiles: NavigationFile[] = [
  { name: "chemistry-of-life", extension: "jpg" },
  { name: "focus", extension: "jpg" },
  { name: "genetic-1", extension: "png" },
  { name: "genetic-2", extension: "jpg" },
  { name: "uu-sinh", extension: "png" },
];

const navigationGroups: NavigationGroup[] = [
  {
    name: "Cooking",
    files: [
      { name: "how-to-fillet-a-fish", extension: "jpg" },
      { name: "make-perfect-pancakes", extension: "jpg" },
      { name: "make-the-perfect-roast", extension: "jpg" },
    ],
  },
  {
    name: "Economics",
    files: [{ name: "PropFoundation", extension: "pdf" }],
  },
  {
    name: "Handwriting",
    files: [
      { name: "alphabet-tracing-lowercase", extension: "pdf" },
      { name: "alphabet-tracing-uppercase", extension: "pdf" },
      { name: "mau-chu-viet", extension: "jpg" },
      { name: "trace-and-write-alphabet", extension: "pdf" },
    ],
  },
  {
    name: "Life",
    files: [
      { name: "a-handy-dandy-morning-routine", extension: "jpg" },
      { name: "be-your-own-butler", extension: "jpg" },
      { name: "change-a-flat-tire", extension: "jpg" },
      { name: "effectively-dry-wet-shoes", extension: "jpg" },
      { name: "effectively-ice-drinks", extension: "jpg" },
      { name: "find-the-natural-pause", extension: "jpg" },
      { name: "guide-to-the-scarf", extension: "jpg" },
    ],
  },
];

export default function Files({ className }: { className?: string }) {
  return (
    <nav aria-label="Navigation" className={cn("min-w-0 flex-1", className)}>
      <div className="flex flex-col h-full min-w-0">
        <div
          className={cn(
            "flex flex-row justify-center items-center gap-[6px]",
            "py-[6px]",
          )}
        >
          <NavigationAction label="New note">
            <Edit className="size-full" />
          </NavigationAction>
          <NavigationAction label="New folder">
            <FolderPlus className="size-full" />
          </NavigationAction>
          <NavigationAction label="Change sort order">
            <ArrowUpNarrowWide className="size-full" />
          </NavigationAction>
          <NavigationAction label="Auto-reveal current file">
            <GalleryVertical className="size-full" />
          </NavigationAction>
          <NavigationAction label="Collapse all">
            <ChevronsDownUp className="size-full" />
          </NavigationAction>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="space-y-[4px]">
            {looseNavigationFiles.map((file) => (
              <NavigationFileRow key={file.name} file={file} loose />
            ))}
          </div>
          <div className="mt-[8px] space-y-[4px]">
            {navigationGroups.map((group) => (
              <NavigationGroupRow key={group.name} group={group} />
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavigationAction({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <Tooltip content={label} side="bottom">
      <button aria-label={label} className={IconCn} type="button">
        {children}
      </button>
    </Tooltip>
  );
}

function NavigationGroupRow({ group }: { group: NavigationGroup }) {
  return (
    <div>
      <button
        aria-expanded="true"
        className={cn(
          "flex h-[22px] w-full min-w-0 items-center gap-[4px]",
          "rounded-[4px] text-left text-[13px] leading-none text-foreground",
          "hover:bg-sidebar-foreground/15 focus-visible:outline-none focus-visible:bg-sidebar-foreground/15",
        )}
        type="button"
      >
        <ChevronDown className="size-[14px] flex-none text-sidebar-foreground" />
        <span className="min-w-0 truncate">{group.name}</span>
      </button>
      <div className="ml-[7px] border-l border-divider pl-[20px]">
        {group.files.map((file) => (
          <NavigationFileRow key={`${group.name}-${file.name}`} file={file} />
        ))}
      </div>
    </div>
  );
}

function NavigationFileRow({
  file,
  loose,
}: {
  file: NavigationFile;
  loose?: boolean;
}) {
  return (
    <button
      className={cn(
        "grid h-[24px] w-full min-w-0 grid-cols-[minmax(0,1fr)_28px] items-center gap-[8px]",
        "rounded-[4px] text-left text-[13px] leading-none text-foreground",
        "hover:bg-sidebar-foreground/15 focus-visible:outline-none focus-visible:bg-sidebar-foreground/15",
        loose && "pl-[34px]",
      )}
      title={`${file.name}.${file.extension}`}
      type="button"
    >
      <span className="min-w-0 truncate">{file.name}</span>
      <span className="text-right font-mono text-[9px] uppercase tracking-[0.08em] text-sidebar-foreground/70">
        {file.extension}
      </span>
    </button>
  );
}
