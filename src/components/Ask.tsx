"use client";
import { useState } from "react";
import { instagramDm, works } from "@/data/works";

const about = (title: string) =>
  title === "commission"
    ? "Hello Femi, I would like to talk about commissioning a painting."
    : title
      ? `Hello Femi, I saw “${title}” on your website. Is it available, and what is the price?`
      : "Hello Femi, I found your website and would like to talk about your work.";

/** Writes the first message, copies it, and opens the artist's Instagram chat. */
export default function Ask({ title }: { title?: string }) {
  const [text, setText] = useState(about(title ?? ""));
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  const copy = () => {
    if (!navigator.clipboard) return setCopied("no");
    navigator.clipboard.writeText(text).then(() => setCopied("yes"), () => setCopied("no"));
  };

  return (
    <div className="ask">
      {!title && (
        <label>
          What is it about?
          <select defaultValue="" onChange={(e) => { setText(about(e.target.value)); setCopied(""); }}>
            <option value="">Something general</option>
            <option value="commission">A commission</option>
            <optgroup label="A painting">
              {works.filter((w) => w.status !== "sold").map((w) => <option key={w.slug}>{w.title}</option>)}
            </optgroup>
          </select>
        </label>
      )}
      <label>
        Your message
        <textarea rows={3} value={text} onChange={(e) => { setText(e.target.value); setCopied(""); }} />
      </label>
      <a className="btn" href={instagramDm} target="_blank" rel="noopener noreferrer" onClick={copy}>
        Copy message and open Instagram
      </a>
      <p className="ask-note" role="status">
        {copied === "yes" && "Copied. Paste it into the chat with @adelekefemi_."}
        {copied === "no" && "Your browser blocked copying. Select the message above and copy it by hand."}
      </p>
    </div>
  );
}
