import React from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Eye,
  FileText,
  Mic,
} from 'lucide-react';
import type { SavedReflection, TeacherProfile } from '../types/reflection';
import {
  formatMalayFullDate,
  formatMalayShortDate,
} from '../utils/reflectionLogic';

interface DashboardViewProps {
  teacher: TeacherProfile;
  reflections: SavedReflection[];
  hasActiveDraft: boolean;
  onStartDailyReflection: () => void;
  onViewAllRecords: () => void;
  onInspectRecord: (record: SavedReflection) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  teacher,
  reflections,
  hasActiveDraft,
  onStartDailyReflection,
  onViewAllRecords,
  onInspectRecord,
}) => {
  const todayFormatted = formatMalayFullDate(new Date());
  const totalSaved = reflections.length;
  const totalCompleted = reflections.filter(
    (r) => r.status === 'Lengkap'
  ).length;
  const recentRecords = reflections.slice(0, 5);

  return (
    <div className="page-enter space-y-8">
      {/* Hero welcome & Primary CTA */}
      <section className="surface-purple-gradient rounded-3xl p-7 sm:p-9 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-purple-100 font-medium">
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{todayFormatted}</span>
              <span aria-hidden="true">·</span>
              <span>{teacher.school}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-balance">
              Selamat Datang, Guru!
            </h1>
            <p className="text-sm sm:text-base text-purple-100 leading-relaxed">
              {teacher.name}, rakam refleksi PdP anda berasaskan enam fasa Model Refleksi Gibbs (1988) secara suara dan jana teks RPH yang kemas.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onStartDailyReflection}
              className="w-full sm:w-auto bg-white text-[#54218C] hover:bg-[#EDE3FA] font-display font-bold text-sm sm:text-base px-6 py-4 rounded-2xl inline-flex items-center justify-center gap-3 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <Mic className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>
                {hasActiveDraft
                  ? 'SAMBUNG REFLEKSI HARIAN'
                  : 'MULA REFLEKSI HARIAN'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Summary KPI cards */}
      <section aria-label="Ringkasan statistik refleksi" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Jumlah Refleksi Disimpan
            </span>
            <FileText className="w-5 h-5 text-[#7B3FC6]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {totalSaved}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Rekod tersimpan dalam akaun anda
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Jumlah Refleksi Disiapkan
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {totalCompleted}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Memenuhi 6/6 fasa Model Gibbs (1988)
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EDE3FA] p-6 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Tetapan Kelas Semasa
            </span>
            <Mic className="w-5 h-5 text-[#54218C]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-xl font-bold text-[#54218C] truncate">
            {teacher.defaultSubject}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Kelas lalai: {teacher.defaultClass}
          </p>
        </div>
      </section>

      {/* Recent reflection records */}
      <section className="bg-white rounded-2xl border border-[#EDE3FA] overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Rekod Refleksi Terkini
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Senarai refleksi pengajaran dan pembelajaran terbaru anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onViewAllRecords}
            className="text-sm font-semibold text-[#54218C] hover:text-[#7B3FC6] transition-colors cursor-pointer whitespace-nowrap"
          >
            Lihat Semua
          </button>
        </div>

        {recentRecords.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              Belum ada rekod refleksi disimpan lagi.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Klik butang MULA REFLEKSI HARIAN untuk merekod refleksi pertama anda.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F6F2FC]/70 text-xs font-semibold text-slate-600 border-b border-[#EDE3FA]">
                  <th className="py-3.5 px-6">Tarikh</th>
                  <th className="py-3.5 px-4">Mata Pelajaran</th>
                  <th className="py-3.5 px-4">Kelas</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentRecords.map((rec) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-[#F6F2FC]/40 transition-colors"
                  >
                    <td className="py-3.5 px-6 font-mono text-xs sm:text-sm text-slate-700 tabular-nums whitespace-nowrap">
                      {formatMalayShortDate(rec.date)}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {rec.subject}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {rec.className}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{rec.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectRecord(rec)}
                        aria-label={`Lihat refleksi ${rec.subject} ${rec.className}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#54218C] hover:text-[#7B3FC6] px-3 py-1.5 rounded-lg hover:bg-[#EDE3FA]/60 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Lihat</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
