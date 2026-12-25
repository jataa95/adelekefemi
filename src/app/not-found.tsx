import Link from "next/link";

export default function NotFound() {
  return (
    <section className="lost" data-tone="wall">
      <h1>Nothing is hanging here</h1>
      <p>This page does not exist, or the painting has moved.</p>
      <Link className="btn" href="/#paintings">See the paintings</Link>
    </section>
  );
}
