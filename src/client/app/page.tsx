"use client";

import { useTheme } from "@wrksz/themes/client";

export default function Home() {
  const { theme, setTheme } = useTheme();

  function handleThemeChange() {
    if (theme === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }

  const themeColor = theme === "dark" ? "blue" : "red";

  return (
    <div className="bg-background text-foreground p-2 rounded">
      <button onClick={handleThemeChange} >
        {themeColor}
      </button>
    </div>
  );
}
