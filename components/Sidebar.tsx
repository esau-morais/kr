"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { GUIDE_SECTIONS, LISTEN_SECTIONS } from "@/lib/sections";
import { HAN_SUBPATHS, HAN_VIEWBOX } from "@/lib/han-logo";
import { cn } from "@/lib/utils";
import { ThemeSwitch } from "./ThemeSwitch";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-60 flex-col gap-8 overflow-y-auto border-r border-rule px-6 py-8 text-sm">
      <Link href="/" className="flex items-baseline gap-2">
        <HanLogo />
        <span className="font-medium tracking-tight">Korean</span>
        <span className="ko text-xs text-ink-muted">한국어</span>
      </Link>

      <nav className="space-y-1.5">
        {GUIDE_SECTIONS.map((s) => {
          const href = `/guide/${s.slug}`;
          const active = pathname === href;
          return (
            <Link
              key={s.slug}
              href={href}
              className={cn(
                "flex items-baseline gap-3 py-1 transition-colors",
                active ? "text-ink" : "text-ink-muted",
              )}
            >
              <span
                className={cn(
                  "tabular-nums text-xs",
                  active ? "text-accent" : "text-ink-muted",
                )}
              >
                {s.index}
              </span>
              <span>{s.title}</span>
            </Link>
          );
        })}
      </nav>

      <section className="space-y-3">
        <h3 className="eyebrow">Listen</h3>
        <ul className="space-y-1.5">
          {LISTEN_SECTIONS.map((l) => {
            const href = `/listen/${l.slug}`;
            const active = pathname.startsWith(href);
            return (
              <li key={l.slug}>
                <Link
                  href={href}
                  className={cn(
                    "transition-colors",
                    active ? "text-ink" : "text-ink-muted",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="eyebrow">Play</h3>
        <ul className="space-y-1.5">
          <li>
            <Link
              href="/play"
              className={cn(
                "transition-colors",
                pathname.startsWith("/play") ? "text-ink" : "text-ink-muted",
              )}
            >
              Rounds
            </Link>
          </li>
        </ul>
      </section>

      <section className="space-y-3 pt-2">
        <h3 className="eyebrow">Theme</h3>
        <ThemeSwitch />
      </section>

      <div className="mt-auto text-xs text-ink-muted">
        made with curiosity
        <span className="text-accent"> ♥</span>
      </div>
    </aside>
  );
}

/**
 * Hand-authored medial-axis (centerline) paths for 한, in the same
 * user-space coordinates as HAN_VIEWBOX ("23 147 937 931").
 *
 * Each entry is one pen stroke, in Korean writing order. At runtime the
 * stroke is drawn with a wide round-capped stroke and clipped to the
 * font's filled outline, so the stroke grows the glyph fill along the
 * writing direction without leaking past the glyph's shape.
 *
 * Width is tuned to overshoot the local glyph thickness, so the clip
 * (not the stroke width) defines the final edge.
 */
const HAN_STROKES: { d: string; width: number }[] = [
  // ㅎ top tick (left → right)
  { d: "M185 248 L432 248", width: 110 },
  // ㅎ main horizontal (left → right)
  { d: "M30 380 L615 380", width: 110 },
  // ㅇ circle, clockwise starting from the top
  {
    d: "M331 455 A156 156 0 0 1 487 611 A156 156 0 0 1 331 767 A156 156 0 0 1 175 611 A156 156 0 0 1 331 455",
    width: 110,
  },
  // ㅏ vertical (top → bottom)
  { d: "M720 155 L720 870", width: 110 },
  // ㅏ horizontal branch (inner → outer)
  { d: "M750 545 L948 545", width: 80 },
  // ㄴ, one continuous pen stroke: down, then right.
  // Vertical stem outer x=230–375, horizontal body y=1013–1078.
  { d: "M302 860 L302 1046 L820 1046", width: 150 },
];

function HanLogo() {
  const perStroke = 0.22;
  const draw = 0.42;
  // Combined filled outline for clipping. Uses even-odd so the ㅇ counter
  // stays hollow when strokes pass through it.
  const outline = HAN_SUBPATHS.join(" ");

  return (
    <svg
      viewBox={HAN_VIEWBOX}
      width="24"
      height="24"
      aria-hidden
      style={{ overflow: "visible", transform: "translateY(3px)" }}
    >
      <defs>
        <clipPath id="han-outline" clipPathUnits="userSpaceOnUse">
          <path d={outline} clipRule="evenodd" />
        </clipPath>
      </defs>
      <path
        d={outline}
        fill="var(--accent)"
        fillOpacity={0.12}
        fillRule="evenodd"
      />
      <g clipPath="url(#han-outline)">
        {HAN_STROKES.map((s, i) => (
          <motion.path
            key={i}
            d={s.d}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={s.width}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                duration: draw,
                delay: i * perStroke,
                ease: [0.22, 0.8, 0.2, 1],
              },
              opacity: { duration: 0, delay: i * perStroke },
            }}
          />
        ))}
      </g>
    </svg>
  );
}
