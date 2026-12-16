import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  HelpCircle,
  Save,
} from 'lucide-react';
import type { GibbsPhaseKey, ReflectionDraft } from '../types/reflection';
import {
  GIBBS_PHASES,
  canNavigateToPhase,
  getPhaseStatus,
  isPhaseComplete,
  validateGibbsCompleteness,
} from '../utils/reflectionLogic';
import { VoiceRecorderCard } from './VoiceRecorderCard';

interface DailyReflectionViewProps {
  draft: ReflectionDraft;
  onUpdateDraft: (updater: (prev: ReflectionDraft) => ReflectionDraft) => void;
  onProceedToReview: () => void;
  onBackToDashboard: () => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export const DailyReflectionView: React.FC<DailyReflectionViewProps> = ({
  draft,
  onUpdateDraft,
  onProceedToReview,
  onBackToDashboard,
  onNotify,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [recordingKey, setRecordingKey] = useState<GibbsPhaseKey | null>(null);
  const [validationBanner, setValidationBanner] = useState<string | null>(null);

  const activePhase = GIBBS_PHASES[activeIndex];
  const completeness = validateGibbsCompleteness(draft);

  const attemptSelectPhase = (targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    if (!canNavigateToPhase(draft, targetIndex)) {
      const check = validateGibbsCompleteness(draft);
      const blocker = GIBBS_PHASES[check.firstIncompleteIndex];
      const msg = `Sila lengkapkan ${blocker.heading} terlebih dahulu sebelum beralih ke fasa seterusnya.`;
      setValidationBanner(msg);
      onNotify('warning', msg);
      setActiveIndex(check.firstIncompleteIndex);
      return;
    }
    setValidationBanner(null);
    setActiveIndex(targetIndex);
  };

  const handlePhaseTextChange = (key: GibbsPhaseKey, text: string) => {
    setValidationBanner(null);
    onUpdateDraft((prev) => ({
      ...prev,
      [key]: text,
      savedPhases: {
        ...prev.savedPhases,
        [key]: isPhaseComplete(text),
      },
      isCustomEdited: false,
    }));
  };

  const handleSaveCurrentAnswer = () => {
    const currentText = draft[activePhase.key];
    if (!isPhaseComplete(currentText)) {
      const msg = `Sila rekodkan atau taip jawapan untuk ${activePhase.heading} sebelum menyimpan jawapan.`;
      setValidationBanner(msg);
      onNotify('warning', msg);
      return;
    }
    setValidationBanner(null);
    onUpdateDraft((prev) => ({
      ...prev,
      savedPhases: {
        ...prev.savedPhases,
        [activePhase.key]: true,
      },
    }));
    onNotify('success', `Jawapan ${activePhase.heading} berjaya disimpan.`);
  };

  const handleNextPhase = () => {
    if (!isPhaseComplete(draft[activePhase.key])) {
      const msg = `Sila lengkapkan jawapan bagi ${activePhase.heading} sebelum ke fasa seterusnya.`;
      setValidationBanner(msg);
      onNotify('warning', msg);
      return;
    }
    if (activeIndex < GIBBS_PHASES.length - 1) {
      setValidationBanner(null);
      onUpdateDraft((prev) => ({
        ...prev,
        savedPhases: {
          ...prev.savedPhases,
          [activePhase.key]: true,
        },
      }));
      setActiveIndex(activeIndex + 1);
    }
  };

  const handleCompleteReflectionClick = () => {
    const check = validateGibbsCompleteness(draft);
    if (!check.isComplete) {
      const missingList = check.missingPhases
        .map((m) => `Fasa ${m.number}: ${m.heading.replace(/^Fasa \d+: /, '')}`)
        .join(', ');
      const fullMessage = `Refleksi anda masih belum lengkap. Sila lengkapkan keenam-enam fasa Model Refleksi Gibbs (1988) sebelum menjana refleksi akhir. Fasa belum lengkap: ${missingList}.`;
      setValidationBanner(fullMessage);
      onNotify('warning', fullMessage);
      setActiveIndex(check.firstIncompleteIndex);
      return;
    }

    setValidationBanner(null);
    onProceedToReview();
  };

  return (
    <div className="page-enter space-y-6">
      {/* Progress Bar & RPH Context Header */}
      <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#7B3FC6]">
              Model Refleksi Gibbs (1988) · 6 Fasa Wajib Berurutan
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Refleksi PdP Harian
            </h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-sm font-bold text-[#54218C] tabular-nums">
              {completeness.completedCount}/6 fasa lengkap
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="font-mono text-sm font-bold text-[#7B3FC6] tabular-nums">
              {completeness.percentage}%
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="mt-4 h-3 w-full rounded-full bg-[#EDE3FA] overflow-hidden"
          role="progressbar"
          aria-valuenow={completeness.percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Kemajuan enam fasa Model Refleksi Gibbs"
        >
          <div
            className="h-full btn-purple-gradient transition-all duration-300 rounded-full"
            style={{ width: `${completeness.percentage}%` }}
          />
        </div>

        {/* RPH Metadata Inputs */}
        <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="rph-date"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Tarikh PdP
            </label>
            <input
              id="rph-date"
              type="date"
              value={draft.date}
              onChange={(e) =>
                onUpdateDraft((prev) => ({ ...prev, date: e.target.value }))
              }
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
            />
          </div>

          <div>
            <label
              htmlFor="rph-subject"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Mata Pelajaran
            </label>
            <input
              id="rph-subject"
              type="text"
              value={draft.subject}
              onChange={(e) =>
                onUpdateDraft((prev) => ({ ...prev, subject: e.target.value }))
              }
              placeholder="Contoh: Bahasa Melayu"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
            />
          </div>

          <div>
            <label
              htmlFor="rph-class"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Kelas
            </label>
            <input
              id="rph-class"
              type="text"
              value={draft.className}
              onChange={(e) =>
                onUpdateDraft((prev) => ({ ...prev, className: e.target.value }))
              }
              placeholder="Contoh: 5 Cemerlang"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
            />
          </div>
        </div>
      </section>

      {/* Connected Numbered Circles Stepper (6 Phases of Gibbs 1988) */}
      <nav
        aria-label="Langkah enam fasa Model Refleksi Gibbs (1988)"
        className="bg-white rounded-2xl border border-[#EDE3FA] p-5 sm:p-6 overflow-x-auto"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 min-w-0">
          {GIBBS_PHASES.map((phase, idx) => {
            const isCurrent = idx === activeIndex;
            const status = getPhaseStatus(draft[phase.key], {
              isRecording: recordingKey === phase.key,
              isCurrent,
            });
            const isLocked = !canNavigateToPhase(draft, idx);

            // Color coding per spec:
            // Belum Lengkap: Kelabu
            // Sedang Dilengkapkan: Ungu
            // Selesai: Hijau dengan tanda semak
            const circleClasses =
              status === 'selesai' && !isCurrent
                ? 'bg-emerald-600 text-white border-emerald-600'
                : status === 'selesai' && isCurrent
                  ? 'bg-emerald-600 text-white border-emerald-700 ring-4 ring-emerald-100'
                  : isCurrent || status === 'sedang_dilengkapkan'
                    ? 'btn-purple-gradient text-white border-[#54218C] ring-4 ring-[#EDE3FA]'
                    : 'bg-slate-200 text-slate-600 border-slate-300';

            const statusLabel =
              status === 'selesai'
                ? 'Selesai ✔'
                : status === 'sedang_dilengkapkan'
                  ? 'Sedang Dilengkapkan'
                  : 'Belum Lengkap';

            const statusTextColor =
              status === 'selesai'
                ? 'text-emerald-700'
                : status === 'sedang_dilengkapkan'
                  ? 'text-[#54218C]'
                  : 'text-slate-500';

            return (
              <div key={phase.key} className="relative flex flex-col items-center">
                {/* Connector line on desktop between circles */}
                {idx < GIBBS_PHASES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-5 left-[calc(50%+22px)] w-[calc(100%-24px)] h-0.5 ${
                      isPhaseComplete(draft[phase.key])
                        ? 'bg-emerald-400'
                        : 'bg-slate-200'
                    }`}
                  />
                )}

                <button
                  type="button"
                  onClick={() => attemptSelectPhase(idx)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`${phase.code} ${phase.malayName} (${statusLabel})`}
                  className={`group flex flex-col items-center text-center focus:outline-none ${
                    isLocked ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`relative z-10 w-10 h-10 rounded-full border-2 font-mono text-xs font-bold flex items-center justify-center transition-all ${circleClasses}`}
                  >
                    {status === 'selesai' ? (
                      <Check className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      phase.code
                    )}
                  </span>

                  <span className="mt-2 font-display text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#54218C]">
                    {phase.code} {phase.malayName}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {phase.englishName}
                  </span>
                  <span className={`mt-1 text-[11px] font-semibold ${statusTextColor}`}>
                    {statusLabel}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Incomplete / Sequential Warning Banner */}
      {validationBanner && (
        <div
          role="alert"
          className="rounded-2xl bg-rose-50 border border-rose-300 px-5 py-4 flex items-start gap-3 text-rose-900"
        >
          <AlertCircle
            className="w-5 h-5 text-rose-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm font-medium leading-relaxed">
            {validationBanner}
          </p>
        </div>
      )}

      {/* Active Gibbs Phase Card */}
      <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6 sm:p-8 space-y-6">
        {/* Phase Header */}
        <div className="border-b border-slate-100 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#7B3FC6]">
              MODEL REFLEKSI GIBBS (1988) · FASA {activePhase.number} DARIPADA 6
            </span>
            {isPhaseComplete(draft[activePhase.key]) && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Selesai</span>
              </span>
            )}
          </div>

          <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900">
            {activePhase.heading}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            {activePhase.purpose}
          </p>
          <p className="mt-3 text-sm sm:text-base font-semibold text-[#54218C]">
            {activePhase.instruction}
          </p>
        </div>

        {/* Guiding Questions ABOVE the recording area */}
        <div className="rounded-2xl bg-[#F6F2FC] border border-[#EDE3FA] p-5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#54218C]">
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Soalan Panduan Refleksi ({activePhase.malayName})</span>
          </div>
          <ol className="mt-3 space-y-1.5 text-sm text-slate-700 list-decimal list-inside">
            {activePhase.guidingQuestions.map((q, i) => (
              <li key={i} className="leading-relaxed">
                {q}
              </li>
            ))}
          </ol>
        </div>

        {/* Voice Recorder & Editable Transcription */}
        <VoiceRecorderCard
          phaseKey={activePhase.key}
          phaseTitle={activePhase.heading}
          value={draft[activePhase.key]}
          placeholder={activePhase.placeholder}
          onChange={(text) => handlePhaseTextChange(activePhase.key, text)}
          onRecordingStateChange={(recording) =>
            setRecordingKey(recording ? activePhase.key : null)
          }
        />

        {/* Phase Navigation & Save Actions */}
        <div className="pt-4 border-t border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {activeIndex === 0 ? (
              <button
                type="button"
                onClick={onBackToDashboard}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Dashboard</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => attemptSelectPhase(activeIndex - 1)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleSaveCurrentAnswer}
              className="px-4 py-2.5 rounded-xl border border-[#7B3FC6]/35 bg-white hover:bg-[#F6F2FC] text-[#54218C] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Simpan Jawapan</span>
            </button>

            {activeIndex < GIBBS_PHASES.length - 1 && (
              <button
                type="button"
                onClick={handleNextPhase}
                className="px-4 py-2.5 rounded-xl bg-[#EDE3FA] hover:bg-[#E1D0F7] text-[#54218C] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Seterusnya</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleCompleteReflectionClick}
            className={`px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
              completeness.isComplete
                ? 'btn-purple-gradient text-white shadow-sm'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>SELESAIKAN REFLEKSI ({completeness.completedCount}/6)</span>
          </button>
        </div>
      </section>
    </div>
  );
};
