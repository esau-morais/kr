"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Sidebar } from "./Sidebar";
import { ThemedFavicon } from "./ThemedFavicon";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const collapsed = pathname?.startsWith("/play") ?? false;

  return (
    <div className="flex min-h-screen">
      <ThemedFavicon />
      <motion.div
        initial={false}
        animate={{
          width: collapsed ? 0 : "15rem",
          opacity: collapsed ? 0 : 1,
        }}
        transition={{ duration: 0.32, ease: [0.22, 0.8, 0.2, 1] }}
        className="sticky top-0 h-screen shrink-0 overflow-clip"
        aria-hidden={collapsed}
      >
        <Sidebar />
      </motion.div>
      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}
