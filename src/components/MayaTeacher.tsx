import React, { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Loader2,
  Mic,
  MicOff,
  PenLine,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { promptAt, type TeacherMode } from '../data/mayaTeacher';
import {
  addMistake,
  parsePersonalPlatformState,
  PERSONAL_PLATFORM_STORAGE_KEY,
} from '../data/personalPlatform';
import { useApp } from '../context/AppContext';
import { askMayaTeacher } from '../services/teacherService';
import { isBridgeConfigured, watchTeacherReply } from '../services/teacherBridge';
import {
  getPreferredVoiceName,
  isSpeechRecognitionSupported,
  listEnglishVoices,
  setPreferredVoiceName,
  speakText,
  startSpeechRecognition,
  stopSpeaking,
  type EnglishVoiceOption,
} from '../utils/speech';

interface ChatMessage {
  id: number;
  role: 'maya' | 'tasfiqur';
  text: string;
  pendingFor?: string;
}

let nextId = 1;
const msg = (role: ChatMessage['role'], text: string, pendingFor?: string): ChatMessage => ({
  id: nextId++,
  role,
  text,
  pendingFor,
});

/** Save confident corrections into the existing mistake notebook storage. */
function saveMistakes(corrections: Array<{ wrong?: string; correct?: string; message: string }>) {
  const usable = corrections.filter((c) => c.wrong && c.correct && c.wrong !== c.correct);
  if (usable.length === 0) return;
  try {
    let state = parsePersonalPlatformState(
      window.localStorage.getItem(PERSONAL_PLATFORM_STORAGE_KEY),
    );
    for (const correction of usable) {
      state = addMistake(state, correction.wrong!, correction.correct!, correction.message);
    }
    window.localStorage.setItem(PERSONAL_PLATFORM_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event('em-personal-platform-updated'));
  } catch {
    // Storage blocked: practice still works, notebook just does not save.
  }
}

/**
 * Maya Teacher on the homepage: chat by voice or typing for speaking and
 * writing practice. Messages go to Maya through the Firestore bridge when
 * connected; otherwise honest local practice feedback (never a fake reply).
 */
export const MayaTeacher: React.FC = () => {
  const { authUser } = useApp();
  const [mode, setMode] = useState<TeacherMode>('speaking');
  const [promptIndex, setPromptIndex] = useState(0);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [voiceOptions, setVoiceOptions] = useState<EnglishVoiceOption[]>([]);
  const [preferredVoice, setPreferredVoice] = useState('');
  const [micNote, setMicNote] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    msg(
      'maya',
      'Assalamu alaikum Tasfiqur, ami Maya — tomar English teacher. Voice e bolo ba likhe pathao, ami speaking ar writing e help korbo. Basics first, ekta kore vul fix korbo.',
    ),
    msg('maya', `${promptAt(0).categoryLabel}: ${promptAt(0).question}\n${promptAt(0).banglaHelp}`),
  ]);

  const stopMicRef = useRef<(() => void) | null>(null);
  const unsubscribersRef = useRef<Array<() => void>>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const prompt = promptAt(promptIndex);
  const bridgeReady = isBridgeConfigured();
  const micSupported = isSpeechRecognitionSupported();

  useEffect(() => {
    const unsubscribers = unsubscribersRef.current;
    return () => {
      stopMicRef.current?.();
      stopSpeaking();
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, []);

  useEffect(() => {
    const loadVoices = () => {
      setVoiceOptions(listEnglishVoices());
      setPreferredVoice(getPreferredVoiceName());
    };
    loadVoices();
    window.speechSynthesis?.addEventListener?.('voiceschanged', loadVoices);
    return () => window.speechSynthesis?.removeEventListener?.('voiceschanged', loadVoices);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const pushMaya = (text: string, speak = false) => {
    setMessages((prev) => [...prev, msg('maya', text)]);
    if (speak && voiceOn) speakText(text.replace(/\n/g, '. '));
  };

  const switchMode = (next: TeacherMode) => {
    if (next === mode) return;
    setMode(next);
    if (next === 'writing') {
      pushMaya(
        'Writing practice: ekta sentence ba choto paragraph likhe pathao. Ami capital letter, full stop, article ar verb check kore corrected version dibo.',
      );
    } else {
      pushMaya(`${prompt.categoryLabel}: ${prompt.question}\n${prompt.banglaHelp}`);
    }
  };

  const nextPrompt = () => {
    const nextIndex = promptIndex + 1;
    setPromptIndex(nextIndex);
    const next = promptAt(nextIndex);
    pushMaya(`${next.categoryLabel}: ${next.question}\n${next.banglaHelp}`);
  };

  const handleMic = () => {
    if (isListening) {
      stopMicRef.current?.();
      stopMicRef.current = null;
      setIsListening(false);
      return;
    }
    if (!micSupported) {
      setMicNote(
        'Ei browser e voice input support nai. Chrome e khulle mic kaj korbe — ekhon likhe answer dao.',
      );
      return;
    }
    setMicNote('');
    setIsListening(true);
    stopMicRef.current = startSpeechRecognition(
      (transcript) => {
        setIsListening(false);
        if (transcript.trim()) {
          setInput((prev) => (prev ? `${prev} ${transcript.trim()}` : transcript.trim()));
        } else {
          setMicNote('Kichu shona jay nai. Abar mic chap diye jore bolo, ba likhe dao.');
        }
      },
      (error) => {
        setIsListening(false);
        setMicNote(
          error === 'not-allowed' || error === 'service-not-allowed'
            ? 'Mic permission dao nai. Browser er mic allow koro, na hole likhe answer dao.'
            : 'Voice shona jay nai. Abar try koro, ba likhe answer dao.',
        );
      },
    );
  };

  const handleSend = async (event?: React.FormEvent) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text || isSending) return;
    setInput('');
    setIsSending(true);
    setMessages((prev) => [...prev, msg('tasfiqur', text)]);

    const reply = await askMayaTeacher({
      mode,
      message: text,
      prompt: mode === 'speaking' ? prompt : undefined,
      uid: authUser?.uid ?? null,
    });
    setIsSending(false);

    if (reply.source === 'bridge-pending' && reply.messageId) {
      const messageId = reply.messageId;
      setMessages((prev) => [...prev, msg('maya', reply.replyText, messageId)]);
      const unsubscribe = watchTeacherReply(
        messageId,
        (mayaReply) => {
          setMessages((prev) => [
            ...prev.filter((entry) => entry.pendingFor !== messageId),
            msg('maya', mayaReply),
          ]);
          if (voiceOn) speakText(mayaReply.replace(/\n/g, '. '));
        },
        () => {
          setMessages((prev) => [
            ...prev.filter((entry) => entry.pendingFor !== messageId),
            msg(
              'maya',
              'Reply check korte problem hocche. Ektu pore page reload kore dekho, Maya reply diye thakle dekhabe.',
            ),
          ]);
        },
      );
      unsubscribersRef.current.push(unsubscribe);
      return;
    }

    if (reply.feedback) saveMistakes(reply.feedback.corrections);
    const note =
      reply.bridgeNote === 'not-configured'
        ? '\n\n(Note: Maya bridge ekhono connect hoi nai, tai eta website er local practice feedback. Connect hole Maya nije ekhan theke reply dibe.)'
        : reply.bridgeNote === 'not-signed-in'
          ? '\n\n(Note: Maya ke pathate website e sign in lagbe. Ekhon local practice feedback dilam.)'
          : reply.bridgeNote === 'send-failed'
            ? '\n\n(Note: Maya ke pathano jay nai, tai local practice feedback dilam.)'
            : '';
    pushMaya(`${reply.replyText}${note}`, mode === 'speaking');
  };

  return (
    <section id="maya-teacher" aria-label="Maya Teacher" className="dash-card scroll-mt-24 !p-0 overflow-hidden">
      <div className="hero-ink !rounded-none p-6 sm:p-8">
        <p className="eyebrow-on-dark">
          <GraduationCap className="mr-1.5 inline h-4 w-4" /> Maya Teacher
        </p>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          Voice e bolo, likhe pathao — Maya teacher hisebe help korbe
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-6 text-teal-50/85">
          Speaking ar writing practice ek jaygay. Mic chap diye bolo ba likho, Maya correction
          diye better sentence dibe.
        </p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-teal-50">
          <Sparkles className="h-3.5 w-3.5" />
          {bridgeReady
            ? authUser
              ? 'Maya bridge connected — message gele Maya reply dibe (pray 1 minute)'
              : 'Maya bridge ready — Maya ke pathate sign in koro'
            : 'Local practice mode — Maya bridge ekhono connect hoi nai'}
        </p>
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Practice mode">
          {(
            [
              { id: 'speaking', label: 'Speaking (voice)', icon: Mic },
              { id: 'writing', label: 'Writing', icon: PenLine },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(tab.id)}
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 text-sm font-extrabold transition ${
                  active
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md'
                    : 'border border-teal-900/15 bg-white/70 text-teal-950 hover:border-amber-400 dark:border-white/15 dark:bg-white/5 dark:text-teal-50'
                }`}
              >
                <Icon className="h-4 w-4" /> {tab.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setVoiceOn((prev) => !prev);
              if (voiceOn) stopSpeaking();
            }}
            aria-pressed={voiceOn}
            className="ml-auto inline-flex min-h-[48px] items-center gap-2 rounded-full border border-teal-900/15 bg-white/70 px-4 text-sm font-bold text-teal-950 dark:border-white/15 dark:bg-white/5 dark:text-teal-50"
          >
            {voiceOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            Maya voice {voiceOn ? 'on' : 'off'}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <label className="text-xs font-extrabold text-teal-950 dark:text-teal-50" htmlFor="maya-voice-picker">
            Maya voice choose koro
          </label>
          <select
            id="maya-voice-picker"
            value={preferredVoice}
            onChange={(event) => {
              setPreferredVoice(event.target.value);
              setPreferredVoiceName(event.target.value);
            }}
            className="min-h-[48px] max-w-full rounded-full border border-teal-900/15 bg-white/80 px-4 text-sm font-bold text-teal-950 dark:border-white/15 dark:bg-slate-900 dark:text-teal-50"
          >
            <option value="">Auto — most natural voice</option>
            {voiceOptions.map((voice) => (
              <option key={`${voice.name}-${voice.lang}`} value={voice.name}>
                {voice.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() =>
              speakText('Assalamu alaikum Tasfiqur. I am Maya, your English teacher. Let us practise speaking together, one small step at a time.')
            }
            className="btn-ghost !min-h-[48px] !px-4 text-sm"
          >
            <Volume2 className="h-4 w-4" /> Voice test shuno
          </button>
        </div>

        {mode === 'speaking' && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(prompt.question)}
              className="btn-ghost !min-h-[48px] !px-4 text-sm"
            >
              <Volume2 className="h-4 w-4" /> Question shuno
            </button>
            <button type="button" onClick={nextPrompt} className="btn-ghost !min-h-[48px] !px-4 text-sm">
              Next question
            </button>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {prompt.categoryLabel}
            </span>
          </div>
        )}

        <div
          ref={scrollRef}
          aria-live="polite"
          className="mt-4 max-h-[420px] space-y-3 overflow-y-auto rounded-3xl border border-teal-900/10 bg-gradient-to-b from-teal-50/70 to-amber-50/50 p-3 sm:p-4 dark:border-white/10 dark:from-teal-950/40 dark:to-slate-950/40"
        >
          {messages.map((entry) => (
            <div
              key={entry.id}
              className={`flex ${entry.role === 'tasfiqur' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] whitespace-pre-line rounded-3xl px-4 py-3 text-sm leading-6 shadow-sm sm:max-w-[75%] ${
                  entry.role === 'tasfiqur'
                    ? 'rounded-br-md bg-gradient-to-br from-teal-700 to-teal-900 text-white'
                    : 'rounded-bl-md border border-amber-200/70 bg-white text-slate-800 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100'
                }`}
              >
                <p className={`mb-1 text-[11px] font-extrabold uppercase tracking-wide ${entry.role === 'tasfiqur' ? 'text-teal-100/80' : 'text-amber-600 dark:text-amber-300'}`}>
                  {entry.role === 'tasfiqur' ? 'Tasfiqur' : 'Maya Teacher'}
                </p>
                {entry.pendingFor ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> {entry.text}
                  </span>
                ) : (
                  entry.text
                )}
              </div>
            </div>
          ))}
          {isSending && (
            <p className="inline-flex items-center gap-2 text-xs font-bold text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Pathano hocche...
            </p>
          )}
        </div>

        {micNote && (
          <p role="status" className="mt-3 rounded-2xl bg-amber-100 px-4 py-3 text-sm font-semibold text-amber-900 dark:bg-amber-500/15 dark:text-amber-200">
            {micNote}
          </p>
        )}
        {!micSupported && !micNote && (
          <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Ei browser e voice input nai — Chrome e mic kaj korbe. Ekhon likhe practice koro.
          </p>
        )}

        <form onSubmit={handleSend} className="mt-4 flex items-end gap-2">
          <button
            type="button"
            onClick={handleMic}
            aria-pressed={isListening}
            aria-label={isListening ? 'Stop microphone' : 'Speak with microphone'}
            className={`inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full text-white shadow-md transition ${
              isListening
                ? 'animate-pulse bg-gradient-to-br from-rose-500 to-rose-700'
                : 'bg-gradient-to-br from-teal-600 to-teal-900'
            }`}
          >
            {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>
          <label className="sr-only" htmlFor="maya-teacher-input">
            {mode === 'speaking' ? 'Your spoken answer (or type it)' : 'Your writing'}
          </label>
          <textarea
            id="maya-teacher-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                void handleSend();
              }
            }}
            rows={2}
            placeholder={
              isListening
                ? 'Shunchi... bolo'
                : mode === 'speaking'
                  ? 'Mic chap diye bolo, ba ekhane likho...'
                  : 'English e likho, Maya check korbe...'
            }
            className="min-h-[52px] flex-1 resize-none rounded-3xl border border-teal-900/15 bg-white px-4 py-3 text-sm leading-6 text-slate-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-300/60 dark:border-white/15 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            aria-label="Send to Maya Teacher"
            className="btn-primary !min-h-[52px] shrink-0 !px-5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Pathao</span>
          </button>
        </form>
      </div>
    </section>
  );
};
