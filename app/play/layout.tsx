import type { ReactNode } from "react";
import { BackButton } from "@/components/BackButton";

export default function PlayLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-rule px-6 py-5">
        <BackButton />
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
}
