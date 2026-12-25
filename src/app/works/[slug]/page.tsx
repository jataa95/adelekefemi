import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ask from "@/components/Ask";
import { Dot } from "@/components/Caption";
import Keys from "@/components/Keys";
import { bySlug, rooms, src, works } from "@/data/works";

export const dynamicParams = false;
export const generateStaticParams = () => works.map((w) => ({ slug: w.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = bySlug((await params).slug);
  if (!w) return {};
  const description = [w.medium, w.size, w.year].filter(Boolean).join(", ") + ". " + w.note[0];
  return {
    title: w.title,
    description,
    openGraph: { title: `${w.title}, Adeleke Femi`, description, images: [{ url: src(w), width: w.px[0], height: w.px[1], alt: w.alt }] },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const w = bySlug(slug);
  if (!w) notFound();
  const i = works.indexOf(w);
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];
  const room = rooms.find((r) => r.works.includes(w))!;

  return (
    <article className="work" data-tone={room.tone}>
      <div className="work-pic" style={{ "--ratio": w.px[0] / w.px[1] } as React.CSSProperties}>
        <Image src={src(w)} alt={w.alt} width={w.px[0]} height={w.px[1]} loading="eager" fetchPriority="high" />
      </div>
      <div className="work-text">
        <Link className="link" href={`/#${room.id}`}>{room.title}</Link>
        <h1>{w.title}</h1>
        <dl className="facts">
          <div><dt>Medium</dt><dd>{w.medium}</dd></div>
          {w.size && <div><dt>Size</dt><dd>{w.size}</dd></div>}
          {w.year && <div><dt>Year</dt><dd>{w.year}</dd></div>}
          {w.shown && <div><dt>Shown</dt><dd>{w.shown}</dd></div>}
          <div><dt>Status</dt><dd>{w.status === "ask" ? "Ask the artist" : <Dot status={w.status} />}</dd></div>
        </dl>
        <div className="prose">{w.note.map((p) => <p key={p}>{p}</p>)}</div>
        {w.question && <p className="question">{w.question}</p>}
        {w.status === "sold"
          ? <Link className="btn" href="/#enquire">Ask about similar work</Link>
          : <Ask key={w.slug} title={w.title} />}
      </div>
      <nav className="turn" aria-label="More paintings">
        <Link href={`/works/${prev.slug}`} rel="prev"><span>Previous</span>{prev.title}</Link>
        <Link href={`/works/${next.slug}`} rel="next"><span>Next</span>{next.title}</Link>
      </nav>
      <Keys prev={`/works/${prev.slug}`} next={`/works/${next.slug}`} />
    </article>
  );
}
