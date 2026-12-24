"use client";

import { useEffect, useState, type CSSProperties } from "react";

import type { ResultRow, ResultSection, ResultView } from "@/lib/result-view";

const PENDING_FACTS: ResultRow[] = ["Location", "Provider", "Local time", "Type"].map(
  (label) => ({ label, value: "…" })
);

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return undefined;
    }

    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      className="text-button"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(
          () => setCopied(true),
          () => setCopied(false)
        );
      }}
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}

function Rows({ items, className }: { items: ResultRow[]; className: string }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <dl className={className}>
      {items.map((row, index) => (
        <div key={`${row.label}-${index}`}>
          <dt>{row.label}</dt>
          <dd>
            {Array.isArray(row.value) ? (
              <ul>
                {row.value.map((item, itemIndex) => (
                  <li key={`${item}-${itemIndex}`}>{item}</li>
                ))}
              </ul>
            ) : row.href ? (
              <a href={row.href} target="_blank" rel="noopener noreferrer">
                {row.value}
              </a>
            ) : (
              row.value
            )}
            {row.note ? <small>{row.note}</small> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** The part that has to be readable at a glance: the address and four facts. */
export function Answer({
  view,
  pendingTarget,
  busy,
}: {
  view: ResultView | null;
  pendingTarget: string;
  busy: boolean;
}) {
  const heading = view?.heading ?? (pendingTarget || "Looking up…");
  const label = view?.label ?? (pendingTarget ? "Looking up…" : "Your IP address");
  const facts = view?.facts ?? (pendingTarget ? [] : PENDING_FACTS);

  return (
    <section
      className="answer"
      aria-busy={busy}
      aria-live="polite"
    >
      <div className="answer-label">
        <p>{label}</p>
        {view ? <CopyButton text={view.heading} label="Copy" /> : null}
      </div>
      <h1 style={{ "--chars": Math.max(heading.length, 11) } as CSSProperties}>{heading}</h1>
      {view?.message ? <p className="answer-message">{view.message}</p> : null}
      <Rows items={facts} className="facts" />
    </section>
  );
}

function Disclosure({ title, preview, children }: {
  title: string;
  preview: string;
  children: React.ReactNode;
}) {
  return (
    <details>
      <summary>
        <span className="detail-title">{title}</span>
        <span className="detail-preview">{preview}</span>
      </summary>
      <div className="detail-body">{children}</div>
    </details>
  );
}

export function Details({ sections, raw }: { sections: ResultSection[]; raw: object }) {
  const json = JSON.stringify(raw, null, 2);

  return (
    <section className="details" aria-labelledby="details-title">
      <h2 id="details-title">Details</h2>
      {sections.map((section) => (
        <Disclosure key={section.title} title={section.title} preview={section.preview}>
          <Rows items={section.rows} className="detail-rows" />
        </Disclosure>
      ))}
      <Disclosure title="Raw response" preview="JSON">
        <CopyButton text={json} label="Copy JSON" />
        <pre tabIndex={0}>{json}</pre>
      </Disclosure>
    </section>
  );
}
