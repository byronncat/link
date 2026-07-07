import { cn } from "@/libs/utils";

export default function Search({ className }: { className?: string }) {
  return (
    <section className={cn("min-w-0 flex-1 p-[12px]", className)}>
      This is the Search tab
    </section>
  );
}
