import Image from "next/image";
import Link from "next/link";
import Ask from "@/components/Ask";
import Caption from "@/components/Caption";
import Line from "@/components/Line";
import List from "@/components/List";
import { bySlug, instagram, rooms, src, works, type Work } from "@/data/works";

const pick = (...slugs: string[]) => slugs.map((s) => bySlug(s)!);

const hung: [Work, number][] = pick(
  "symbiosis-iii", "a-gaze-through-the-night", "thread-of-existence-i", "co-comparison",
  "unwritten-identity", "detox", "dandelion", "thread-of-existence-iii", "born-out-of-rejection-ii", "symbiosis-ii",
).map((w, i) => [w, [0.86, 1, 0.9, 1, 0.8, 0.66, 0.96, 1, 0.84, 0.94][i]]);

const toScale = pick(
  "a-gaze-through-the-night", "thread-of-existence-iii", "dandelion", "where-the-wind-blows",
  "the-wait-of-silence", "thread-of-existence-i", "co-comparison", "detox", "symbiosis-i",
);

export default function Home() {
  return (
    <>
      <section className="hero" data-tone="wall">
        <Line className="washing" label="Paintings on a line. Scroll sideways to see more." start={0.12}>
          <ul>
            {hung.map(([w, h], i) => (
              <li key={w.slug} style={{ "--h": h, "--ratio": w.px[0] / w.px[1] } as React.CSSProperties}>
                <Link href={`/works/${w.slug}`} data-hang aria-label={w.title}>
                  <i className="peg" /><i className="peg" />
                  <Image src={src(w)} alt={w.alt} width={w.px[0]} height={w.px[1]} loading="eager" fetchPriority={i < 4 ? "high" : "auto"} />
                </Link>
              </li>
            ))}
          </ul>
        </Line>
        <div className="hero-foot">
          <h1>Adeleke Femi</h1>
          <div className="hero-say">
            <p>Painter in Lagos. Thick, scraped, built-up portraits of young people and the ones they lean on.</p>
            <p className="acts">
              <a className="btn" href="#paintings">See the paintings</a>
              <a className="link" href="#enquire">Enquire</a>
            </p>
          </div>
        </div>
      </section>

      <div id="paintings">
        {rooms.map((r) => (
          <section key={r.id} id={r.id} className={`room ${r.layout}`} data-tone={r.tone}>
            <div className="room-text">
              <h2>{r.title}</h2>
              <p>{r.intro}</p>
            </div>
            <ul className="hang">
              {r.works.map((w) => (
                <li key={w.slug} style={{ "--ratio": w.px[0] / w.px[1] } as React.CSSProperties}>
                  <Link href={`/works/${w.slug}`}>
                    <span className="pic"><Image src={src(w)} alt={w.alt} width={w.px[0]} height={w.px[1]} /></span>
                    <Caption work={w} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="scale" data-tone="stone">
        <div className="scale-head">
          <h2>How big are they?</h2>
          <p>Nine paintings hung at true relative size, next to a 75 cm stool. The largest stand 183 cm, as tall as a person.</p>
        </div>
        <Line className="gallery" label="Paintings at relative size. Scroll sideways to see more.">
          <div className="gallery-wall">
            <div className="ruler" aria-hidden="true"><span>2 m</span><span>1 m</span></div>
            {toScale.map((w, i) => (
              <div className="scale-item" key={w.slug}>
                <Link href={`/works/${w.slug}`} style={{ "--w": w.cm![0], "--ht": w.cm![1] } as React.CSSProperties}>
                  <Image src={src(w)} alt={w.title} width={w.px[0]} height={w.px[1]} />
                  <span>{w.size}</span>
                </Link>
                {i === 0 && <Stool />}
              </div>
            ))}
          </div>
        </Line>
      </section>

      <section id="list" className="list" data-tone="plaster">
        <div className="list-head">
          <h2>Full list</h2>
          <p>{works.length} paintings, newest first. Availability is as last posted by the artist, so message to confirm.</p>
        </div>
        <List />
      </section>

      <section id="about" className="about" data-tone="night">
        <Image className="face" src="/works/portrait.webp" alt="Adeleke Femi sitting outdoors in a denim jacket and patterned tie" width={303} height={576} />
        <div className="about-text">
          <h2>“I build textured surfaces that symbolize the layers of experience, choices, and emotions that form individual identity.”</h2>
          <div className="prose">
            <p>I’m a contemporary visual artist from Osun State, based in Lagos. My practice explores resilience, hope, and the pursuit of a brighter future through mixed media painting.</p>
            <p>My work examines youth, identity, and human connection, portraying figures in pairs and groups to reflect how relationships and community shape personal growth. I use a distinctive impasto technique.</p>
            <p>Through my paintings, I capture the balance between introspection and belonging, inviting viewers to reflect on the ways experience, memory, and connection shape who we become.</p>
          </div>
          <h3>Shown with</h3>
          <dl>
            <div><dt>Creath</dt><dd>In Every Trace, The World Remembers Us. Digital exhibition and Artist Spotlight.</dd></div>
            <div><dt>+234Art</dt><dd>Exhibition featuring Symbiosis II.</dd></div>
          </dl>
        </div>
      </section>

      <section id="enquire" className="enquire" data-tone="red">
        <div>
          <h2>Ask Femi about a painting</h2>
          <p>Buying, commissions, exhibitions. Messages go straight to the artist on Instagram, <a href={instagram} target="_blank" rel="noopener noreferrer">@adelekefemi_</a>.</p>
        </div>
        <Ask />
        <footer>
          <span>© {new Date().getFullYear()} Adeleke Femi. All paintings belong to the artist.</span>
          <a href="#main">Back to top</a>
        </footer>
      </section>
    </>
  );
}

function Stool() {
  return (
    <svg className="stool" viewBox="0 0 40 75" aria-hidden="true">
      <path d="M4 0h32v5H4zM7 5h5L7 75H2zM28 5h5l5 70h-5zM8 28h24v4H8zM6 52h28v4H6z" />
    </svg>
  );
}
