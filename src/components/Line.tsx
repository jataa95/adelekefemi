"use client";
import { useEffect, useRef } from "react";

/**
 * A horizontal strip you can scroll, swipe or drag. Anything inside marked
 * [data-hang] swings with the movement and settles, like washing on a line.
 */
export default function Line({
  children, className, label, start = 0,
}: { children: React.ReactNode; className: string; label: string; start?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (start) el.scrollLeft = start * el.clientWidth;

    const hung = [...el.querySelectorAll<HTMLElement>("[data-hang]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = el.scrollLeft, angle = 0, speed = 0;

    const tick = () => {
      const moved = el.scrollLeft - last;
      last = el.scrollLeft;
      speed += Math.max(-0.09, Math.min(0.09, moved * 0.004)) - angle * 0.03;
      speed *= 0.955;
      angle = Math.max(-3, Math.min(3, angle + speed));
      if (Math.abs(angle) < 0.01 && Math.abs(speed) < 0.01) angle = speed = 0;
      hung.forEach((h, i) => h.style.setProperty("--swing", `${(angle * (0.75 + (i % 3) * 0.2)).toFixed(3)}deg`));
      raf = angle || speed ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!still && hung.length && !raf) raf = requestAnimationFrame(tick); };
    if (!still) { speed = 0.35; wake(); }

    let from: number | null = null, at = 0, dragged = false;
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button) return;
      from = e.clientX; at = el.scrollLeft; dragged = false;
    };
    const move = (e: PointerEvent) => {
      if (from === null) return;
      if (Math.abs(e.clientX - from) > 5) { dragged = true; el.classList.add("dragging"); }
      if (dragged) el.scrollLeft = at - (e.clientX - from);
    };
    const up = () => { from = null; el.classList.remove("dragging"); };
    const click = (e: MouseEvent) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } };
    const noGhost = (e: Event) => e.preventDefault();

    el.addEventListener("scroll", wake, { passive: true });
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", noGhost);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", wake);
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", noGhost);
    };
  }, [start]);

  return (
    <div ref={ref} className={`strip ${className}`} role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  );
}
