"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

function resolved(): "light" | "dark" {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle({ className }: { className?: string }) {
  const toggle = () => {
    const next = resolved() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
    requestAnimationFrame(() => root.classList.remove("theme-switching"));
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={cn(
        "flex size-10 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:border-primary/60 hover:text-primary",
        className,
      )}
    >
      <Sun className="theme-icon-sun size-[18px]" aria-hidden />
      <Moon className="theme-icon-moon size-[18px]" aria-hidden />
    </button>
  );
}
