"use client";

import { useTheme } from "@wrksz/themes/client";
import { cn } from "@/libs/utils";
import { LeftSidebar, RightSidebar } from "./components/sidebar";
import MainContent from "./components/main-view";

export default function Home() {
  const { theme, setTheme } = useTheme();

  function handleThemeChange() {
    const isDark = theme === "dark";
    setTheme(isDark ? "light" : "dark");
  }

  const themeColor = theme === "dark" ? "blue" : "red";

  return (
    <div className="h-full">
      <button
        className="absolute top-1/2 z-10 right-1/2 p-2 text-red-500"
        onClick={handleThemeChange}
      >
        {themeColor}
      </button>

      <div className={cn("flex flex-row", "h-full overflow-hidden")}>
        <LeftSidebar />
        <MainContent />
        <RightSidebar />
      </div>
    </div>
  );
}
