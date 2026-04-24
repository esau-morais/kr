import { notFound } from "next/navigation";
import { PHRASES, getPhrase } from "@/data/phrases";
import { PhraseCard } from "./PhraseCard";

export function generateStaticParams() {
  return PHRASES.map((p) => ({ kind: p.kind, slug: p.slug }));
}

export default async function PhrasePage({
  params,
}: {
  params: Promise<{ kind: string; slug: string }>;
}) {
  const { slug } = await params;
  const phrase = getPhrase(slug);
  if (!phrase) notFound();

  return <PhraseCard phrase={phrase} />;
}
