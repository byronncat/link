import type { KeyboardEvent, PointerEvent as TPointerEvent } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/libs/utils";
import {
  SIDEBAR_MIN_WIDTH,
  SIDEBAR_COLLAPSE_THRESHOLD_OFFSET,
  SIDEBAR_STEP,
} from "./constant";

export default function Resize({
  side,
  disable,
  onResizeBelowMin,
  width,
  setWidth,
  children,
}: {
  side: "left" | "right";
  disable?: boolean;
  onResizeBelowMin?: () => void;
  width: number;
  setWidth: React.Dispatch<React.SetStateAction<number>>;
  children: React.ReactNode;
}) {
  const resizeRef = useRef<HTMLDivElement>(null);
  const [maxWidth, setMaxWidth] = useState(Number.MAX_SAFE_INTEGER);

  const updateMaxWidth = useCallback(() => {
    setMaxWidth(getMaxSidebarWidth(resizeRef.current, side));
  }, [side]);

  useEffect(() => {
    updateMaxWidth();

    const parent = resizeRef.current?.parentElement;
    if (!parent) return;

    const resizeObserver = new ResizeObserver(updateMaxWidth);
    resizeObserver.observe(parent);

    for (const child of parent.children) resizeObserver.observe(child);

    return () => resizeObserver.disconnect();
  }, [updateMaxWidth]);

  const handleResizeStart = useCallback(
    (event: TPointerEvent<HTMLDivElement>) => {
      const startX = event.clientX;
      const startMaxWidth = getMaxSidebarWidth(resizeRef.current, side);

      event.currentTarget.setPointerCapture(event.pointerId);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";

      function handlePointerMove(moveEvent: PointerEvent) {
        const delta =
          side === "left"
            ? moveEvent.clientX - startX
            : startX - moveEvent.clientX;

        const nextWidth = width + delta;

        if (nextWidth < SIDEBAR_MIN_WIDTH - SIDEBAR_COLLAPSE_THRESHOLD_OFFSET) {
          handlePointerUp();
          onResizeBelowMin?.();
          return;
        }

        setWidth(clampSidebarWidth(nextWidth, startMaxWidth));
      }

      function handlePointerUp() {
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
      }

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerUp);
    },
    [side, width, setWidth, onResizeBelowMin],
  );

  const handleResizeKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      event.preventDefault();

      const direction = event.key === "ArrowRight" ? 1 : -1;
      const signedStep = side === "left" ? direction : -direction;
      const nextMaxWidth = getMaxSidebarWidth(resizeRef.current, side);

      setWidth((width) =>
        clampSidebarWidth(width + signedStep * SIDEBAR_STEP, nextMaxWidth),
      );
    },
    [side, setWidth],
  );

  if (disable) return <>{children}</>;

  if (side === "left")
    return (
      <div className="h-full relative" ref={resizeRef}>
        {children}
        <ResizeDivider
          ariaLabel="Resize left sidebar"
          max={maxWidth}
          min={SIDEBAR_MIN_WIDTH}
          now={width}
          side={side}
          onKeyDown={(event) => handleResizeKeyDown(event)}
          onPointerDown={(event) => handleResizeStart(event)}
        />
      </div>
    );

  return (
    <div className="h-full relative" ref={resizeRef}>
      <ResizeDivider
        ariaLabel="Resize right sidebar"
        max={maxWidth}
        min={SIDEBAR_MIN_WIDTH}
        now={width}
        side={side}
        onKeyDown={(event) => handleResizeKeyDown(event)}
        onPointerDown={(event) => handleResizeStart(event)}
      />
      {children}
    </div>
  );
}

function ResizeDivider({
  ariaLabel,
  max,
  min,
  now,
  side,
  onKeyDown,
  onPointerDown,
}: {
  ariaLabel: string;
  max: number;
  min: number;
  now: number;
  side: "left" | "right";
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  onPointerDown: (event: TPointerEvent<HTMLDivElement>) => void;
}) {
  return (
    <div
      aria-label={ariaLabel}
      aria-orientation="vertical"
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={now}
      className={cn(
        "group h-full w-1",
        "absolute top-0",
        side === "left" ? "border-r right-0" : "border-l left-0",
        "outline-none cursor-col-resize touch-none",
        "border-divider",
        "focus-visible:bg-divider",
      )}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      role="separator"
      tabIndex={0}
    >
      <div
        className={cn(
          "absolute inset-y-0",
          side === "left" ? "right-0" : "left-0",
          "group-hover:w-1 group-hover:bg-divider",
          "group-focus-visible:w-1",
          "transition-all duration-200 ease-in-out",
        )}
      />
    </div>
  );
}

function getMaxSidebarWidth(
  resizeElement: HTMLDivElement | null,
  side: "left" | "right",
) {
  const parent = resizeElement?.parentElement;

  if (!resizeElement || !parent) return Number.MAX_SAFE_INTEGER;

  const oppositeSidebar =
    side === "left" ? parent.lastElementChild : parent.firstElementChild;

  if (!(oppositeSidebar instanceof HTMLElement)) return Number.MAX_SAFE_INTEGER;

  return Math.max(0, parent.clientWidth - oppositeSidebar.offsetWidth);
}

function clampSidebarWidth(width: number, maxWidth: number) {
  return Math.min(
    maxWidth,
    Math.max(Math.min(SIDEBAR_MIN_WIDTH, maxWidth), width),
  );
}
