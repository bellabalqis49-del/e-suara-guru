import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Mic, RotateCcw, Square, Volume2 } from 'lucide-react';
import { formatDuration } from '../utils/reflectionLogic';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

interface VoiceRecorderCardProps {
  phaseKey: string;
  phaseTitle: string;
  value: string;
  placeholder: string;
  onChange: (nextText: string) => void;
  onRecordingStateChange: (isRecording: boolean) => void;
}

export const VoiceRecorderCard: React.FC<VoiceRecorderCardProps> = ({
  phaseKey,
  phaseTitle,
  value,
  placeholder,
  onChange,
  onRecordingStateChange,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [interimText, setInterimText] = useState('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [audioLevels, setAudioLevels] = useState<number[]>(
    Array.from({ length: 20 }, () => 0.25)
  );

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const timerRef = useRef<number | null>(null);
  const valueRef = useRef(value);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const manualStopRef = useRef(false);

  valueRef.current = value;
  const isSpeechSupported = Boolean(getSpeechRecognitionCtor());

  const stopAudioMeter = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevels(Array.from({ length: 20 }, () => 0.25));
  };

  const cleanupRecording = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    stopAudioMeter();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsRecording(false);
    setInterimText('');
    onRecordingStateChange(false);
  };

  useEffect(() => {
    setSpeechError(null);
    setElapsedSeconds(0);
    return () => {
      manualStopRef.current = true;
      cleanupRecording();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseKey]);

  const startAudioMeter = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateMeter = () => {
        analyser.getByteFrequencyData(dataArray);
        const bars: number[] = [];
        for (let i = 0; i < 20; i += 1) {
          const val = dataArray[i % dataArray.length] ?? 0;
          bars.push(Math.max(0.22, Math.min(1, val / 180)));
        }
        setAudioLevels(bars);
        rafRef.current = requestAnimationFrame(updateMeter);
      };
      rafRef.current = requestAnimationFrame(updateMeter);
    } catch {
      // Handled via SpeechRecognition or manual fallback
    }
  };

  const handleStartRecording = async () => {
    setSpeechError(null);
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setSpeechError(
        'Pelayar anda tidak menyokong transkripsi suara automatik (Web Speech API). Sila taip jawapan refleksi anda secara manual pada ruangan teks di bawah.'
      );
      return;
    }

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const permStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        permStream.getTracks().forEach((t) => t.stop());
      }
    } catch {
      setSpeechError(
        'Akses mikrofon tidak dibenarkan atau tiada mikrofon dikesan. Sila benarkan kebenaran mikrofon atau taip jawapan secara manual.'
      );
      return;
    }

    manualStopRef.current = false;
    const recognition = new Ctor();
    recognition.lang = 'ms-MY';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsRecording(true);
      onRecordingStateChange(true);
      setElapsedSeconds(0);
      timerRef.current = window.setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
      startAudioMeter();
    };

    recognition.onresult = (event) => {
      let finalSegment = '';
      let currentInterim = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const transcript = result[0]?.transcript ?? '';
        if (result.isFinal) {
          finalSegment += `${transcript} `;
        } else {
          currentInterim += transcript;
        }
      }

      setInterimText(currentInterim.trim());

      if (finalSegment.trim()) {
        const existing = valueRef.current.trim();
        const combined = existing
          ? `${existing} ${finalSegment.trim()}`
          : finalSegment.trim();
        onChange(combined);
      }
    };

    recognition.onerror = (event) => {
      if (
        event.error === 'not-allowed' ||
        event.error === 'service-not-allowed'
      ) {
        setSpeechError(
          'Kebenaran mikrofon ditolak. Sila aktifkan akses mikrofon dalam tetapan pelayar atau taip jawapan secara manual.'
        );
      } else if (event.error === 'audio-capture') {
        setSpeechError(
          'Tiada peranti mikrofon dikesan. Sila sambungkan mikrofon atau taip jawapan secara manual.'
        );
      } else if (event.error === 'no-speech') {
        setSpeechError(
          'Tiada suara dikesan. Sila bercakap lebih dekat dengan mikrofon atau tekan ikon mikrofon semula.'
        );
      } else if (event.error !== 'aborted') {
        setSpeechError(
          'Rakaman suara terhenti disebabkan ralat pelayar atau rangkaian. Anda boleh menyambung dengan menaip secara manual.'
        );
      }
      cleanupRecording();
    };

    recognition.onend = () => {
      if (!manualStopRef.current && isRecording) {
        cleanupRecording();
      } else {
        setIsRecording(false);
        setInterimText('');
        onRecordingStateChange(false);
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        stopAudioMeter();
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setSpeechError(
        'Tidak dapat memulakan rakaman suara. Sila muat semula halaman atau taip jawapan secara manual.'
      );
      cleanupRecording();
    }
  };

  const handleStopRecording = () => {
    manualStopRef.current = true;
    cleanupRecording();
  };

  const handleReRecord = () => {
    manualStopRef.current = true;
    cleanupRecording();
    onChange('');
    setElapsedSeconds(0);
    setSpeechError(null);
  };

  return (
    <div className="space-y-5">
      {/* Centered Large Microphone Stage */}
      <div className="rounded-2xl border border-[#EDE3FA] bg-[#F6F2FC]/80 p-6 sm:p-7">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-between w-full mb-4">
            <span className="text-xs font-semibold text-[#54218C]">
              Rakaman Suara · {phaseTitle}
            </span>
            <span className="font-mono text-xs font-semibold text-[#54218C] bg-white border border-[#EDE3FA] px-2.5 py-1 rounded-lg tabular-nums">
              {formatDuration(elapsedSeconds)}
            </span>
          </div>

          <button
            type="button"
            onClick={isRecording ? handleStopRecording : handleStartRecording}
            aria-label={
              isRecording
                ? `Hentikan rakaman suara ${phaseTitle}`
                : `Mula rakaman suara ${phaseTitle}`
            }
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
              isRecording
                ? 'bg-rose-600 hover:bg-rose-700 text-white ring-8 ring-rose-100'
                : 'btn-purple-gradient text-white ring-8 ring-[#EDE3FA]'
            }`}
          >
            {isRecording ? (
              <Square className="w-7 h-7 fill-current" aria-hidden="true" />
            ) : (
              <Mic className="w-9 h-9" aria-hidden="true" />
            )}
          </button>

          <div className="mt-4">
            {isRecording ? (
              <div
                className="inline-flex items-center gap-2 text-sm font-bold text-rose-700"
                role="status"
                aria-live="polite"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse" />
                <span>Sedang Merakam... Tekan butang merah untuk berhenti</span>
              </div>
            ) : (
              <p className="text-sm font-semibold text-slate-800">
                Tekan ikon mikrofon untuk mula bercakap (Bahasa Melayu)
              </p>
            )}
          </div>

          {/* Sound Wave Animation Strip */}
          <div
            className="mt-4 w-full max-w-lg h-12 rounded-xl bg-white border border-[#EDE3FA] px-4 flex items-center justify-between gap-3"
            aria-hidden="true"
          >
            <Volume2 className="w-4 h-4 text-[#7B3FC6] shrink-0" />
            <div className="flex items-center justify-center gap-1 flex-1 h-8">
              {audioLevels.map((lvl, idx) => (
                <span
                  key={idx}
                  className={`w-1.5 rounded-full transition-transform duration-150 ${
                    isRecording ? 'bg-[#7B3FC6] sound-wave-bar' : 'bg-[#EDE3FA]'
                  }`}
                  style={{
                    height: '100%',
                    transform: `scaleY(${isRecording ? Math.max(0.25, lvl) : 0.22})`,
                    animationDelay: isRecording ? `${(idx % 6) * 100}ms` : undefined,
                  }}
                />
              ))}
            </div>
            <span className="text-[11px] font-mono text-slate-400 shrink-0">
              ms-MY
            </span>
          </div>

          {/* Secondary voice actions */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {!isRecording ? (
              <button
                type="button"
                onClick={handleStartRecording}
                className="btn-purple-gradient text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>Mula Rakam</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleStopRecording}
                className="bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Henti Rakam</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReRecord}
              disabled={!value.trim() && !isRecording}
              className="bg-white border border-slate-200 hover:border-[#7B3FC6]/40 hover:bg-[#EDE3FA]/40 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Rakam Semula</span>
            </button>
          </div>
        </div>

        {/* Fallback / Permission Warning */}
        {(!isSpeechSupported || speechError) && (
          <div
            role="status"
            className="mt-4 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-900"
          >
            <AlertTriangle
              className="w-4 h-4 shrink-0 mt-0.5 text-amber-600"
              aria-hidden="true"
            />
            <p className="leading-snug">
              {speechError ??
                'Pelayar semasa tidak menyokong transkripsi suara automatik (Web Speech API). Sila taip jawapan refleksi secara manual di bawah.'}
            </p>
          </div>
        )}

        {/* Interim Live Transcript */}
        {isRecording && interimText && (
          <div className="mt-4 rounded-xl bg-white border border-[#7B3FC6]/30 px-4 py-2.5 text-sm text-[#54218C]">
            <span className="font-semibold">Transkripsi langsung: </span>
            <span className="italic">{interimText}</span>
          </div>
        )}
      </div>

      {/* Editable Transcription Box */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <label
            htmlFor={`textarea-${phaseKey}`}
            className="text-sm font-semibold text-slate-800"
          >
            Paparan Transkripsi & Jawapan ({phaseTitle})
          </label>
          <span className="text-xs font-mono text-slate-500 tabular-nums">
            {value.trim().length} aksara
          </span>
        </div>
        <textarea
          id={`textarea-${phaseKey}`}
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
        />
      </div>
    </div>
  );
};
