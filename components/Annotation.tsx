import type { ReactNode } from "react";

export function Annotation({
  children,
  label = "note",
}: {
  children: ReactNode;
  label?: string;
}) {
  return (
    <aside
      role="note"
      className="my-8 max-w-prose border border-dashed border-rule bg-bg-raised text-sm leading-relaxed text-ink-muted"
      style={{
        padding: "1rem 1.25rem",
      }}
    >
      <span className="eyebrow mr-2 text-accent">
        ⓘ {label}
      </span>
      <span className="text-ink">{children}</span>
    </aside>
  );
}
