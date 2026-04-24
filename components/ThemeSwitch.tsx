"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { THEMES, type ThemeId } from "@/lib/themes";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
  };
};

export function ThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<ThemeId | null>(null);
  const dotRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  useEffect(() => {
    const current =
      (document.documentElement.getAttribute("data-theme") as ThemeId | null) ??
      "hanji";
    setTheme(current);
    setMounted(true);
  }, []);

  function change(next: ThemeId) {
    if (next === theme) return;

    const apply = () => {
      flushSync(() => {
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        setTheme(next);
      });
    };

    const doc = document as ViewTransitionDocument;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !doc.startViewTransition) {
      apply();
      return;
    }

    const dot = dotRefs.current[next];
    const rect = dot?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    const root = document.documentElement;
    root.style.setProperty("--theme-x", `${(x / window.innerWidth) * 100}%`);
    root.style.setProperty("--theme-y", `${(y / window.innerHeight) * 100}%`);

    doc.startViewTransition(apply);
  }

  return (
    <ul className="space-y-1.5">
      {THEMES.map((t) => (
        <li key={t.id}>
          <button
            type="button"
            onClick={() => change(t.id)}
            className="group flex w-full items-center gap-2 text-left text-sm transition-colors"
            aria-pressed={mounted ? t.id === theme : undefined}
          >
            <span
              ref={(el) => {
                dotRefs.current[t.id] = el;
              }}
              data-theme-dot={t.id}
              className="inline-block size-1.5 rounded-full transition-colors"
            />
            <span data-theme-label={t.id} className="transition-colors">
              {t.label}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
