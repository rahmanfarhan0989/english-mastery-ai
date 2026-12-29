const NATURAL_VOICE_HINTS = [
  'microsoft aria online (natural)',
  'microsoft jenny online (natural)',
  'microsoft sonia online (natural)',
  'microsoft libby online (natural)',
  'google uk english female',
  'google us english',
  'microsoft aria',
  'microsoft jenny',
  'microsoft sonia',
  'microsoft libby',
  'samantha',
  'karen',
  'moira',
  'natural',
  'neural',
  'premium',
  'enhanced',
];

const ROBOTIC_VOICE_HINTS = ['espeak', 'festival', 'microsoft david', 'microsoft zira', 'compact'];

export const PREFERRED_VOICE_STORAGE_KEY = 'em_preferred_voice';

export interface EnglishVoiceOption {
  name: string;
  lang: string;
  label: string;
}

function voiceScore(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const hintIndex = NATURAL_VOICE_HINTS.findIndex((hint) => name.includes(hint));
  let score = hintIndex === -1 ? 0 : (NATURAL_VOICE_HINTS.length - hintIndex) * 2;
  if (ROBOTIC_VOICE_HINTS.some((hint) => name.includes(hint))) score -= 20;
  if (voice.lang.toLowerCase().startsWith('en-gb')) score += 2;
  if (voice.lang.toLowerCase().startsWith('en-us')) score += 1;
  if (!voice.localService) score += 1;
  return score;
}

/** English voices sorted most natural first, for the Maya Teacher voice picker. */
export function listEnglishVoices(): EnglishVoiceOption[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith('en'))
    .sort((a, b) => voiceScore(b) - voiceScore(a))
    .map((voice) => ({
      name: voice.name,
      lang: voice.lang,
      label: `${voice.name} (${voice.lang})`,
    }));
}

export function getPreferredVoiceName(): string {
  try {
    return window.localStorage.getItem(PREFERRED_VOICE_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function setPreferredVoiceName(name: string): void {
  try {
    if (name) window.localStorage.setItem(PREFERRED_VOICE_STORAGE_KEY, name);
    else window.localStorage.removeItem(PREFERRED_VOICE_STORAGE_KEY);
  } catch {
    // Storage blocked: automatic natural voice still works.
  }
}

/** Prefer a natural-sounding English voice when the browser offers one. */
function pickEnglishVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'));
  if (english.length === 0) return undefined;
  const preferred = getPreferredVoiceName();
  if (preferred) {
    const chosen = english.find((voice) => voice.name === preferred);
    if (chosen) return chosen;
  }
  return [...english].sort((a, b) => voiceScore(b) - voiceScore(a))[0];
}

export function speakText(text: string, rate = 0.95): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickEnglishVoice();
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = 'en-GB';
  }
  utter.rate = rate;
  utter.pitch = 1.02;
  window.speechSynthesis.speak(utter);
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startSpeechRecognition(
  onResult: (transcript: string) => void,
  onError?: (err: string) => void
): () => void {
  const w = window as unknown as {
    SpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: (e: { error: string }) => void;
      start: () => void;
      stop: () => void;
    };
    webkitSpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: (e: { error: string }) => void;
      start: () => void;
      stop: () => void;
    };
  };

  const Recognition = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  if (!Recognition) {
    onError?.('Speech recognition is not supported in this browser.');
    return () => {};
  }

  const recognition = new Recognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript ?? '';
    onResult(transcript);
  };
  recognition.onerror = (event) => {
    onError?.(event.error ?? 'Speech recognition error');
  };

  recognition.start();
  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore if already stopped
    }
  };
}
