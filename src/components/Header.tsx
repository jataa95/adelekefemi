"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** The bar takes the wall colour of whichever section is passing under it. */
export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const path = usePathname();

  useEffect(() => {
    const bar = ref.current!;
    let seen: IntersectionObserver | undefined;
    const watch = () => {
      seen?.disconnect();
      // a thin line just under the bar
      const top = bar.offsetHeight + 2;
      seen = new IntersectionObserver(
        (entries) => {
          for (const e of entries)
            if (e.isIntersecting) bar.dataset.tone = (e.target as HTMLElement).dataset.tone;
        },
        { rootMargin: `-${top}px 0px -${Math.max(0, window.innerHeight - top - 1)}px 0px` },
      );
      document.querySelectorAll("main [data-tone]").forEach((el) => seen!.observe(el));
    };
    watch();
    window.addEventListener("resize", watch);
    return () => { seen?.disconnect(); window.removeEventListener("resize", watch); };
  }, [path]);

  return (
    <header className="bar" ref={ref}>
      <Link href="/" className="bar-name">Adeleke Femi</Link>
      <nav aria-label="Main">
        <Link href="/#paintings">Paintings</Link>
        <Link href="/#list" className="wide">Full list</Link>
        <Link href="/#about">About</Link>
        <Link href="/#enquire">Enquire</Link>
      </nav>
    </header>
  );
}
