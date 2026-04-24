import { notFound } from "next/navigation";
import Link from "next/link";
import { byKind, type Phrase } from "@/data/phrases";
import { LISTEN_SECTIONS } from "@/lib/sections";

export function generateStaticParams() {
  return LISTEN_SECTIONS.map((s) => ({ kind: s.slug }));
}

export default async function ListenIndex({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  const section = LISTEN_SECTIONS.find((s) => s.slug === kind);
  if (!section) notFound();
  const items = byKind(kind as Phrase["kind"]);

  const groups = kind === "kdrama" ? groupByShow(items) : null;

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <p className="eyebrow">Listen · {section.korean}</p>
        <h1 className="display text-5xl md:text-6xl">{section.label}</h1>
        <p className="max-w-prose text-lg text-ink-muted">
          {kind === "kdrama"
            ? "Phrases you already half-remember, anchored to the scenes they came from."
            : kind === "music"
              ? "Lines from songs worth repeating. Follow each link back to the full track."
              : "Short expressions you'll use in the first week of speaking."}
        </p>
      </header>

      <hr className="rule" />

      {groups ? (
        <div className="space-y-14">
          {groups.map(([show, phrases]) => (
            <section key={show} className="space-y-5">
              <h2 className="display text-2xl text-ink">
                {show}
              </h2>
              <PhraseList items={phrases} />
            </section>
          ))}
        </div>
      ) : (
        <PhraseList items={items} />
      )}
    </article>
  );
}

function PhraseList({ items }: { items: Phrase[] }) {
  return (
    <ul className="divide-y divide-rule">
      {items.map((p) => (
        <li key={p.slug}>
          <Link
            href={`/listen/${p.kind}/${p.slug}`}
            className="flex items-baseline justify-between gap-6 py-5 transition-colors"
          >
            <div className="flex items-baseline gap-5">
              <span className="ko-serif text-3xl text-ink">
                {p.hangul}
              </span>
              <span className="text-sm text-ink-muted">
                {p.english}
              </span>
            </div>
            {p.heardIn && (
              <span className="hidden text-xs text-ink-muted md:block">
                {p.heardIn}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const ACROSS_SHOWS = "Across many shows";

function groupByShow(items: Phrase[]): [string, Phrase[]][] {
  const map = new Map<string, Phrase[]>();
  for (const p of items) {
    const show = pickShow(p.heardIn);
    const list = map.get(show) ?? [];
    list.push(p);
    map.set(show, list);
  }
  const entries = [...map.entries()].sort(([a], [b]) => {
    if (a === ACROSS_SHOWS) return 1;
    if (b === ACROSS_SHOWS) return -1;
    return a.localeCompare(b);
  });
  return entries;
}

function pickShow(heardIn?: string): string {
  if (!heardIn) return ACROSS_SHOWS;
  const lower = heardIn.toLowerCase();
  if (lower.startsWith("most ") || lower.startsWith("every ")) {
    return ACROSS_SHOWS;
  }
  return heardIn.split(/[,(]/)[0]!.trim();
}
