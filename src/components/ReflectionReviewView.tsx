import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Edit3,
  Save,
  Sparkles,
} from 'lucide-react';
import type { ReflectionDraft, ReflectionFormat } from '../types/reflection';
import {
  formatMalayShortDate,
  generateGibbsReflectionText,
} from '../utils/reflectionLogic';

interface ReflectionReviewViewProps {
  draft: ReflectionDraft;
  onUpdateDraft: (updater: (prev: ReflectionDraft) => ReflectionDraft) => void;
  onBackToPhases: () => void;
  onSaveReflection: (finalText: string, format: ReflectionFormat) => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export const ReflectionReviewView: React.FC<ReflectionReviewViewProps> = ({
  draft,
  onUpdateDraft,
  onBackToPhases,
  onSaveReflection,
  onNotify,
}) => {
  const [isEditingText, setIsEditingText] = useState(false);
  const [isPolishingAi, setIsPolishingAi] = useState(false);

  const generatedText = draft.isCustomEdited
    ? draft.customFinalText
    : generateGibbsReflectionText(draft);

  const handleFormatChange = (format: ReflectionFormat) => {
    onUpdateDraft((prev) => ({
      ...prev,
      format,
      isCustomEdited: false,
      customFinalText: '',
    }));
    setIsEditingText(false);
  };

  const handleCopy = async () => {
    const successMsg =
      'Refleksi berjaya disalin. Anda boleh menampalnya ke dalam RPH.';

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(generatedText);
        onNotify('success', successMsg);
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = generatedText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onNotify('success', successMsg);
    } catch {
      onNotify(
        'error',
        'Tidak dapat menyalin secara automatik. Sila salin teks secara manual.'
      );
    }
  };

  const handlePolishWithAi = async () => {
    setIsPolishingAi(true);
    try {
      const response = await fetch('/api/polish-reflection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: draft.subject,
          className: draft.className,
          description: draft.description,
          feelings: draft.feelings,
          evaluation: draft.evaluation,
          analysis: draft.analysis,
          conclusion: draft.conclusion,
          actionPlan: draft.actionPlan,
          format: draft.format,
        }),
      });
      const data = (await response.json()) as {
        configured?: boolean;
        polishedText?: string | null;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        onNotify(
          'info',
          data.error ??
            'Penambahbaikan AI tidak tersedia buat masa ini. Teks automatik sedia digunakan.'
        );
        return;
      }

      if (!data.polishedText) {
        onNotify(
          'info',
          data.message ??
            'Kunci API Gemini belum dikonfigurasi pada pelayan. Format automatik sedia digunakan.'
        );
        return;
      }

      onUpdateDraft((prev) => ({
        ...prev,
        isCustomEdited: true,
        customFinalText: data.polishedText ?? generatedText,
      }));
      onNotify(
        'success',
        'Penulisan refleksi Model Gibbs berjaya diperkemas menggunakan AI dengan mengekalkan maksud asal anda.'
      );
    } catch {
      onNotify(
        'info',
        'Tidak dapat menghubungi pelayan AI. Anda masih boleh menyalin, mengedit atau menyimpan teks ini.'
      );
    } finally {
      setIsPolishingAi(false);
    }
  };

  return (
    <div className="page-enter space-y-6">
      <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>6/6 Fasa Model Refleksi Gibbs (1988) Lengkap</span>
            </div>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Penjanaan Refleksi Akhir PdP
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {draft.subject || 'Mata Pelajaran'} · {draft.className || 'Kelas'} ·{' '}
              {formatMalayShortDate(draft.date)}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToPhases}
            className="self-start px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke 6 Fasa Gibbs</span>
          </button>
        </div>

        {/* Format A / Format B switcher & AI Polish */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div
            className="inline-flex flex-wrap items-center p-1 bg-[#F6F2FC] rounded-xl border border-[#EDE3FA]"
            role="group"
            aria-label="Pilihan format refleksi akhir"
          >
            <button
              type="button"
              onClick={() => handleFormatChange('terperinci')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                draft.format === 'terperinci'
                  ? 'bg-white text-[#54218C] shadow-xs'
                  : 'text-slate-600 hover:text-[#54218C]'
              }`}
            >
              Format A: Refleksi Terperinci
            </button>
            <button
              type="button"
              onClick={() => handleFormatChange('ringkas')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                draft.format === 'ringkas'
                  ? 'bg-white text-[#54218C] shadow-xs'
                  : 'text-slate-600 hover:text-[#54218C]'
              }`}
            >
              Format B: Refleksi Ringkas untuk RPH
            </button>
          </div>

          <button
            type="button"
            onClick={handlePolishWithAi}
            disabled={isPolishingAi}
            className="px-4 py-2.5 rounded-xl border border-[#7B3FC6]/35 bg-[#F6F2FC] text-[#54218C] hover:bg-[#EDE3FA] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>
              {isPolishingAi
                ? 'Memperkemas Penulisan AI...'
                : 'Perkemas Ayat dengan AI'}
            </span>
          </button>
        </div>

        {/* Output Preview / Editor */}
        <div className="mt-5">
          {isEditingText ? (
            <div>
              <label
                htmlFor="final-rph-editor"
                className="block text-xs font-semibold text-[#54218C] mb-2"
              >
                Mod Suntingan Teks Refleksi Akhir
              </label>
              <textarea
                id="final-rph-editor"
                rows={15}
                value={generatedText}
                onChange={(e) =>
                  onUpdateDraft((prev) => ({
                    ...prev,
                    isCustomEdited: true,
                    customFinalText: e.target.value,
                  }))
                }
                className="w-full rounded-2xl border border-[#7B3FC6]/40 bg-white p-5 text-sm sm:text-base text-slate-900 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-[#EDE3FA] bg-[#F6F2FC]/60 p-6">
              <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base text-slate-900 leading-relaxed">
                {generatedText}
              </pre>
            </div>
          )}
        </div>

        {/* Three Required Action Buttons */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="px-5 py-3 rounded-xl border border-[#7B3FC6]/35 bg-white hover:bg-[#F6F2FC] text-[#54218C] text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-4 h-4" aria-hidden="true" />
              <span>SALIN REFLEKSI</span>
            </button>

            <button
              type="button"
              onClick={() => setIsEditingText((v) => !v)}
              className={`px-5 py-3 rounded-xl border text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                isEditingText
                  ? 'border-[#54218C] bg-[#EDE3FA] text-[#54218C]'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
              }`}
            >
              <Edit3 className="w-4 h-4" aria-hidden="true" />
              <span>{isEditingText ? 'SELESAI EDIT' : 'EDIT REFLEKSI'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSaveReflection(generatedText, draft.format)}
            className="btn-purple-gradient text-white px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>SIMPAN REFLEKSI</span>
          </button>
        </div>
      </section>
    </div>
  );
};
