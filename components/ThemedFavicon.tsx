"use client";

import { useEffect, useState } from "react";
import type { ThemeId } from "@/lib/themes";

/**
 * React 19 hoists <link rel="icon"> into <head> automatically,
 * so we just render it from here and keep it in sync with the
 * active data-theme attribute. See:
 * https://react.dev/reference/react-dom/components/link
 */
export function ThemedFavicon() {
  const [theme, setTheme] = useState<ThemeId | null>(null);

  useEffect(() => {
    const read = () =>
      (document.documentElement.getAttribute("data-theme") as ThemeId | null) ??
      "hanji";

    setTheme(read());

    const obs = new MutationObserver(() => setTheme(read()));
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => obs.disconnect();
  }, []);

  if (!theme) return null;
  return (
    <link rel="icon" type="image/svg+xml" href={`/favicons/${theme}.svg`} />
  );
}
