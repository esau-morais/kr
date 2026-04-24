import type { ReactNode } from "react";

export default function EditorialLayout({ children }: { children: ReactNode }) {
  return <div className="mx-auto max-w-3xl px-10 pb-32 pt-20">{children}</div>;
}
