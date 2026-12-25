"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { src, works, type Status } from "@/data/works";
import { Dot } from "./Caption";

const filters: { key: Status | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "available", label: "Available" },
  { key: "sold", label: "Sold" },
];
const newest = [...works].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));

export default function List() {
  const [on, setOn] = useState<Status | "all">("all");
  const rows = newest.filter((w) => on === "all" || w.status === on);
  return (
    <>
      <div className="filters" role="group" aria-label="Filter paintings">
        {filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={on === f.key} onClick={() => setOn(f.key)}>
            {f.label} {f.key === "all" ? works.length : works.filter((w) => w.status === f.key).length}
          </button>
        ))}
      </div>
      <ul className="rows">
        {rows.map((w) => (
          <li key={w.slug}>
            <Link href={`/works/${w.slug}`}>
              <Image src={src(w)} alt="" width={w.px[0]} height={w.px[1]} loading="lazy" />
              <span className="r-title">{w.title}</span>
              <span className="r-medium">{w.medium}</span>
              <span className="r-size">{w.size}</span>
              <span className="r-year">{w.year}</span>
              <span className="r-status"><Dot status={w.status} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
