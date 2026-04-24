"use client";

import { useRouter } from "next/navigation";

export function BackButton({ fallbackHref = "/" }: { fallbackHref?: string }) {
  const router = useRouter();

  const onClick = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-baseline gap-2 text-sm"
    >
      <span className="ko-serif text-xl leading-none text-accent">한</span>
      <span className="text-ink-muted">back</span>
    </button>
  );
}
