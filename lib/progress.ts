/**
 * Tiny localStorage wrapper. Ambient progress only; no streaks, no scores.
 * Schema is versioned so we can evolve without clobbering.
 */

const KEY = "kr:progress:v1";

type Progress = {
  completedRounds: string[];
  seenLetters: string[];
};

function read(): Progress {
  if (typeof window === "undefined") return { completedRounds: [], seenLetters: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { completedRounds: [], seenLetters: [] };
    const parsed = JSON.parse(raw);
    return {
      completedRounds: Array.isArray(parsed.completedRounds) ? parsed.completedRounds : [],
      seenLetters: Array.isArray(parsed.seenLetters) ? parsed.seenLetters : [],
    };
  } catch {
    return { completedRounds: [], seenLetters: [] };
  }
}

function write(p: Progress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {}
}

export function completeRound(slug: string, letters: string[] = []) {
  const p = read();
  if (!p.completedRounds.includes(slug)) p.completedRounds.push(slug);
  for (const l of letters) if (!p.seenLetters.includes(l)) p.seenLetters.push(l);
  write(p);
}

export function getProgress() {
  return read();
}

export function isComplete(slug: string) {
  return read().completedRounds.includes(slug);
}
