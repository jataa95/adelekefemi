import type { Work } from "@/data/works";

export const facts = (w: Work) => [w.year, w.size].filter(Boolean).join(", ") || w.medium;

export default function Caption({ work }: { work: Work }) {
  return (
    <span className="cap">
      <span className="cap-title">{work.title}</span>
      <span className="cap-facts">
        {facts(work)}
        {work.status !== "ask" && <Dot status={work.status} />}
      </span>
    </span>
  );
}

export function Dot({ status }: { status: Work["status"] }) {
  if (status === "ask") return <span>Ask</span>;
  return (
    <span className={`dot ${status}`}>{status === "sold" ? "Sold" : "Available"}</span>
  );
}
