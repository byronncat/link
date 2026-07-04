import { cn } from "@/libs/utils";

export default function MainContent({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-background text-foreground",
        "h-full min-w-0 grow",
        className,
      )}
    ></div>
  );
}
