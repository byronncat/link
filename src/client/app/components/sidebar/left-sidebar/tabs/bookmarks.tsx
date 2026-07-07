import { cn } from "@/libs/utils";
import { Star, Trash, Midjourney } from "@boxicons/react";

const mockBookmarks = [
  {
    id: 1,
    title: "Project Overview",
    category: "Documentation",
    timestamp: "2 days ago",
  },
  {
    id: 2,
    title: "API Reference",
    category: "Technical",
    timestamp: "1 week ago",
  },
  {
    id: 3,
    title: "Design System",
    category: "Design",
    timestamp: "3 days ago",
  },
  {
    id: 4,
    title: "Component Library",
    category: "Development",
    timestamp: "5 days ago",
  },
  {
    id: 5,
    title: "Meeting Notes",
    category: "Admin",
    timestamp: "Yesterday",
  },
];

export default function Bookmarks({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "min-w-0 flex-1 p-[12px] flex flex-col gap-2 overflow-y-auto",
        className,
      )}
    >
      <div className="mb-2">
        <h2 className="text-sm font-semibold text-foreground">Bookmarks</h2>
        <p className="text-xs text-muted-foreground">
          {mockBookmarks.length} saved items
        </p>
      </div>

      <div className="space-y-1">
        {mockBookmarks.map((bookmark) => (
          <div
            key={bookmark.id}
            className="group flex items-center gap-2 rounded-md p-2 hover:bg-accent cursor-pointer transition-colors"
          >
            <Star className="h-4 w-4 flex-shrink-0 text-yellow-500 fill-yellow-500" />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground truncate">
                {bookmark.title}
              </p>
              <div className="flex items-center gap-1">
                <span className="text-xs text-muted-foreground bg-secondary px-1.5 py-0.5 rounded">
                  {bookmark.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {bookmark.timestamp}
                </span>
              </div>
            </div>

            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
              <button className="p-1 hover:bg-secondary rounded transition-colors">
                <Midjourney className="h-3 w-3 text-muted-foreground" />
              </button>
              <button className="p-1 hover:bg-secondary rounded transition-colors">
                <Trash className="h-3 w-3 text-muted-foreground hover:text-destructive" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {mockBookmarks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Star className="h-8 w-8 text-muted-foreground/50 mb-2" />
          <p className="text-sm text-muted-foreground">No bookmarks yet</p>
          <p className="text-xs text-muted-foreground/70">
            Save items to access them quickly
          </p>
        </div>
      )}
    </section>
  );
}
