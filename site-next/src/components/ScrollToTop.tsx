"use client";

import { useState, useEffect } from "react";
import { ChevronUpIcon } from "@/components/Icons";

export default function ScrollToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={label}
      title={label}
      className="fixed bottom-6 right-6 z-40 icon-button bg-[var(--bg-surface)] border border-[var(--border)]"
    >
      <ChevronUpIcon size={16} />
    </button>
  );
}
