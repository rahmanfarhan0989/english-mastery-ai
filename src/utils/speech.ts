const NATURAL_VOICE_HINTS = [
  'google uk english female',
  'google us english',
  'microsoft aria',
  'microsoft jenny',
  'microsoft sonia',
  'samantha',
  'karen',
  'moira',
  'natural',
  'neural',
];

/** Prefer a natural-sounding English voice when the browser offers one. */
function pickEnglishVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter((voice) => voice.lang.toLowerCase().startsWith('en'));
  if (english.length === 0) return undefined;
  const scored = english
    .map((voice) => {
      const name = voice.name.toLowerCase();
      const hintIndex = NATURAL_VOICE_HINTS.findIndex((hint) => name.includes(hint));
      let score = hintIndex === -1 ? 0 : NATURAL_VOICE_HINTS.length - hintIndex;
      if (voice.lang.toLowerCase().startsWith('en-gb')) score += 2;
      if (voice.lang.toLowerCase().startsWith('en-us')) score += 1;
      return { voice, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored[0]?.voice;
}

export function speakText(text: string, rate = 1): void {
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
  utter.pitch = 1;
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
