/**
 * Shared browser TTS. Prefers a ko-KR voice; silently no-ops if unsupported.
 */
export function speak(text: string, opts: { rate?: number } = {}) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const koVoice = voices.find((v) => v.lang.startsWith("ko"));
  if (koVoice) u.voice = koVoice;
  u.lang = "ko-KR";
  u.rate = opts.rate ?? 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

export function hasKoreanVoice() {
  if (typeof window === "undefined" || !window.speechSynthesis) return false;
  return window.speechSynthesis.getVoices().some((v) => v.lang.startsWith("ko"));
}
