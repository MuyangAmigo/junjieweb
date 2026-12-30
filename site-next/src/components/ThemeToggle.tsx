"use client";

import { useEffect, useState } from "react";
import { SunIcon, MoonIcon } from "@/components/Icons";

interface ThemeToggleProps {
  switchToLightLabel: string;
  switchToDarkLabel: string;
  className?: string;
  iconSize?: number;
}

export default function ThemeToggle({
  switchToLightLabel,
  switchToDarkLabel,
  className = "icon-button",
  iconSize = 16,
}: ThemeToggleProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    if (isLight) setTheme("light");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-switching");
    setTheme(next);
    root.classList.toggle("light", next === "light");
    localStorage.setItem("theme", next);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove("theme-switching");
      });
    });
  };

  const label = theme === "dark" ? switchToLightLabel : switchToDarkLabel;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={className}
    >
      <SunIcon size={iconSize} className="theme-icon-sun" />
      <MoonIcon size={iconSize} className="theme-icon-moon" />
    </button>
  );
}
