import { notFound } from "next/navigation";
import Link from "next/link";
import { GUIDE_SECTIONS } from "@/lib/sections";

export function generateStaticParams() {
  return GUIDE_SECTIONS.map((s) => ({ slug: s.slug }));
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = GUIDE_SECTIONS.find((s) => s.slug === slug);
  if (!section) notFound();

  let Content: React.ComponentType;
  try {
    const mod = await import(`@/content/guide/${slug}.mdx`);
    Content = mod.default;
  } catch {
    notFound();
  }

  const idx = GUIDE_SECTIONS.findIndex((s) => s.slug === slug);
  const next = GUIDE_SECTIONS[idx + 1];

  return (
    <article className="space-y-10">
      <header className="space-y-3">
        <p className="eyebrow">
          Section {section.index} · {section.korean}
        </p>
        <h1 className="display text-5xl md:text-6xl">{section.title}</h1>
        <p className="text-lg text-ink-muted">
          {section.summary}
        </p>
      </header>

      <hr className="rule" />

      <div className="space-y-5 text-[17px] leading-relaxed text-ink [&>h2]:display [&>h2]:mt-12 [&>h2]:text-3xl [&>h2]:tracking-tight [&>h3]:mt-8 [&>h3]:text-xl [&>h3]:font-medium [&>p]:max-w-prose [&_strong]:font-semibold">
        <Content />
      </div>

      {next && (
        <footer className="mt-20 border-t border-rule pt-6">
          <Link
            href={`/guide/${next.slug}`}
            className="flex items-baseline justify-between gap-4"
          >
            <div>
              <p className="eyebrow">Next · {next.index}</p>
              <p className="display mt-1 text-2xl">
                {next.title}{" "}
                <span className="text-accent">→</span>
              </p>
            </div>
            <p className="text-sm text-ink-muted">
              {next.summary}
            </p>
          </Link>
        </footer>
      )}
    </article>
  );
}
