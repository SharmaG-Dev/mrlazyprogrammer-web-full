"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "../global";
import { useEffect, useState } from "react";

export default function ThemeToggler() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Wait for mounting to avoid hydration mismatch
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="p-2 w-9 h-9 flex items-center justify-center opacity-0">
        <Sun size={17} />
      </div>
    );
  }

  return (
    <div>
      <Button
        className="p-2 dark:text-white text-dark hover:bg-gray-100 dark:hover:bg-gray-800 transition-all rounded-full"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        {theme === "light" ? <Sun size={17} /> : <Moon size={17} />}
      </Button>
    </div>
  );
}
