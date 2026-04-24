export const THEMES = [
  { id: "hanji", label: "Hanji", hint: "warm paper" },
  { id: "celadon", label: "Celadon", hint: "pottery green" },
  { id: "lacquer", label: "Lacquer", hint: "deep & gold" },
  { id: "seoul-night", label: "Seoul Night", hint: "neon dark" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
