export type Language = "FR" | "EN" | "AR";
export const parseLanguage = (value: unknown): Language =>
  value === "EN" ? "EN" : value === "AR" ? "AR" : "FR";
export const parseStep = (value: unknown) => {
  const step = Number(value);
  return Number.isFinite(step) ? Math.min(3, Math.max(1, Math.floor(step))) : 1;
};
export function words(lang: Language, fr: string, en: string, ar: string) {
  return lang === "AR" ? ar : lang === "EN" ? en : fr;
}

let audio: AudioContext | undefined;
let muted = false;
let nextSoundIndex = 0;
export const SOUND_PEAK_GAIN = 0.18;
const nextMelodies = [
  [392, 587],
  [440, 659, 880],
  [523, 784],
  [587, 740, 988],
  [659, 831, 1109],
];
export function nextSoundNotes() {
  const notes = nextMelodies[nextSoundIndex % nextMelodies.length] ?? [392, 587];
  nextSoundIndex += 1;
  return notes;
}
export type SoundKind = "tap" | "enter" | "exit" | "success" | "next";
const fixedNotes: Record<Exclude<SoundKind, "next">, number[]> = {
  tap: [620],
  enter: [330, 494],
  exit: [494, 330],
  success: [440, 554, 659],
};
// A confirmation cue must stay identical, while forward taps keep changing.
export function soundCue(kind: SoundKind) {
  return kind === "next" ? [...nextSoundNotes()] : [...fixedNotes[kind]];
}
export function setSoundMuted(value: boolean) {
  muted = value;
}
export function isSoundMuted() {
  return muted;
}
// Browser audio is intentionally created only after a user gesture.
export function playSound(kind: SoundKind = "tap") {
  if (muted || typeof window === "undefined") return;
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const now = audio.currentTime;
    const notes = soundCue(kind);
    notes.forEach((frequency, index) => {
      if (!audio) return;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, now + index * 0.065);
      gain.gain.setValueAtTime(0, now + index * 0.065);
      gain.gain.linearRampToValueAtTime(SOUND_PEAK_GAIN, now + index * 0.065 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.065 + 0.19);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(now + index * 0.065);
      oscillator.stop(now + index * 0.065 + 0.2);
    });
  } catch {
    /* A browser that blocks audio must never block navigation. */
  }
}

export function requestLocation(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({ code: 2 });
      return;
    }
    navigator.geolocation.getCurrentPosition(() => resolve(), reject, {
      enableHighAccuracy: false,
      timeout: 15000,
      maximumAge: 60000,
    });
  });
}
