import { notFound } from "next/navigation";
import { PAIRS_DECKS, getDeck } from "@/data/pairs-decks";
import { PairsBoard } from "@/components/PairsBoard";

export function generateStaticParams() {
  return PAIRS_DECKS.map((d) => ({ deck: d.slug }));
}

export default async function PairsPage({
  params,
}: {
  params: Promise<{ deck: string }>;
}) {
  const { deck: slug } = await params;
  const deck = getDeck(slug);
  if (!deck) notFound();
  return <PairsBoard deck={deck} />;
}
