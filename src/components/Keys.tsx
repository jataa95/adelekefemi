"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Left and right arrow keys turn between paintings. */
export default function Keys({ prev, next }: { prev: string; next: string }) {
  const router = useRouter();
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest("textarea, select, input")) return;
      if (e.key === "ArrowLeft") router.push(prev);
      if (e.key === "ArrowRight") router.push(next);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [router, prev, next]);
  return null;
}
