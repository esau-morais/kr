import type { MetadataRoute } from "next";
import { GUIDE_SECTIONS, LISTEN_SECTIONS } from "@/lib/sections";
import { PHRASES } from "@/data/phrases";
import { ROUNDS } from "@/data/lessons";
import { PAIRS_DECKS } from "@/data/pairs-decks";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = (path: string) => `${SITE_URL}${path}`;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base("/"), lastModified: now, priority: 1 },
    { url: base("/listen"), lastModified: now, priority: 0.8 },
    { url: base("/play"), lastModified: now, priority: 0.8 },
  ];

  const guides: MetadataRoute.Sitemap = GUIDE_SECTIONS.map((s) => ({
    url: base(`/guide/${s.slug}`),
    lastModified: now,
    priority: 0.7,
  }));

  const listenKinds: MetadataRoute.Sitemap = LISTEN_SECTIONS.map((s) => ({
    url: base(`/listen/${s.slug}`),
    lastModified: now,
    priority: 0.6,
  }));

  const phrases: MetadataRoute.Sitemap = PHRASES.map((p) => ({
    url: base(`/listen/${p.kind}/${p.slug}`),
    lastModified: now,
    priority: 0.5,
  }));

  const rounds: MetadataRoute.Sitemap = ROUNDS.map((r) => ({
    url: base(`/play/${r.slug}`),
    lastModified: now,
    priority: 0.5,
  }));

  const pairs: MetadataRoute.Sitemap = PAIRS_DECKS.map((d) => ({
    url: base(`/play/pairs/${d.slug}`),
    lastModified: now,
    priority: 0.5,
  }));

  return [...staticRoutes, ...guides, ...listenKinds, ...phrases, ...rounds, ...pairs];
}
