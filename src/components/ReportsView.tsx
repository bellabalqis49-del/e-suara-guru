import React, { useMemo } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  FileText,
  TrendingUp,
} from 'lucide-react';
import type { SavedReflection } from '../types/reflection';
import {
  computeReflectionStats,
  formatMalayShortDate,
} from '../utils/reflectionLogic';

interface ReportsViewProps {
  reflections: SavedReflection[];
}

export const ReportsView: React.FC<ReportsViewProps> = ({ reflections }) => {
  const stats = useMemo(() => computeReflectionStats(reflections), [reflections]);

  const maxWeekly = Math.max(1, ...stats.weeklySeries.map((d) => d.count));
  const maxMonthly = Math.max(1, ...stats.monthlySeries.map((d) => d.count));

  const completionRate =
    stats.totalSaved > 0
      ? Math.round((stats.totalCompleted / stats.totalSaved) * 100)
      : 0;

  const sortedHistory = useMemo(
    () =>
      [...reflections].sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return b.updatedAt.localeCompare(a.updatedAt);
      }),
    [reflections]
  );

  return (
    <div className="page-enter space-y-6">
      <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Laporan & Statistik Refleksi
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Pantau perkembangan amalan refleksi Model Gibbs (1988) anda mengikut minggu, bulan, mata pelajaran, dan sejarah refleksi.
        </p>
      </section>

      {/* Summary metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Jumlah Refleksi Dibuat
            </span>
            <FileText className="w-5 h-5 text-[#7B3FC6]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {stats.totalSaved}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Keseluruhan rekod refleksi PdP
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Jumlah Refleksi Lengkap
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {stats.totalCompleted}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            6/6 fasa Gibbs lengkap ({completionRate}%)
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Mata Pelajaran Aktif
            </span>
            <TrendingUp className="w-5 h-5 text-[#54218C]" aria-hidden="true" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-slate-900 tabular-nums">
            {stats.subjectBreakdown.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Subjek direkodkan dalam RPH
          </p>
        </div>
      </section>

      {/* Weekly and Monthly Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Jumlah Refleksi Mengikut Minggu
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Perkembangan 6 minggu terkini
              </p>
            </div>
            <BarChart3 className="w-5 h-5 text-[#7B3FC6]" aria-hidden="true" />
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-100">
            {stats.weeklySeries.map((item) => {
              const heightPct = Math.round((item.count / maxWeekly) * 100);
              return (
                <div
                  key={item.label}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="font-mono text-xs font-semibold text-[#54218C] tabular-nums">
                    {item.count}
                  </span>
                  <div className="w-full max-w-[44px] h-36 bg-[#F6F2FC] rounded-t-xl flex items-end overflow-hidden">
                    <div
                      className="w-full btn-purple-gradient rounded-t-xl transition-all duration-300"
                      style={{
                        height: `${item.count > 0 ? Math.max(12, heightPct) : 4}%`,
                        opacity: item.count > 0 ? 1 : 0.35,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-3 px-2 pt-2.5">
            {stats.weeklySeries.map((item) => (
              <span
                key={item.label}
                className="flex-1 text-center text-[11px] font-medium text-slate-600 truncate"
              >
                {item.label}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Jumlah Refleksi Mengikut Bulan
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Perkembangan 6 bulan terkini
              </p>
            </div>
            <TrendingUp className="w-5 h-5 text-[#54218C]" aria-hidden="true" />
          </div>

          <div className="h-56 flex items-end justify-between gap-3 pt-6 px-2 border-b border-slate-100">
            {stats.monthlySeries.map((item) => {
              const heightPct = Math.round((item.count / maxMonthly) * 100);
              return (
                <div
                  key={item.key}
                  className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="font-mono text-xs font-semibold text-[#54218C] tabular-nums">
                    {item.count}
                  </span>
                  <div className="w-full max-w-[44px] h-36 bg-[#F6F2FC] rounded-t-xl flex items-end overflow-hidden">
                    <div
                      className="w-full bg-[#7B3FC6] rounded-t-xl transition-all duration-300"
                      style={{
                        height: `${item.count > 0 ? Math.max(12, heightPct) : 4}%`,
                        opacity: item.count > 0 ? 1 : 0.35,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between gap-3 px-2 pt-2.5">
            {stats.monthlySeries.map((item) => (
              <span
                key={item.key}
                className="flex-1 text-center text-[11px] font-medium text-slate-600 truncate"
              >
                {item.label}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Subject distribution & Teacher Reflection History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Taburan Mengikut Mata Pelajaran
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Kekerapan refleksi PdP mengikut subjek yang diajar.
          </p>

          {stats.subjectBreakdown.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              Tiada data mata pelajaran tersedia lagi.
            </p>
          ) : (
            <div className="mt-5 space-y-3.5">
              {stats.subjectBreakdown.map((item) => {
                const pct =
                  stats.totalSaved > 0
                    ? Math.round((item.count / stats.totalSaved) * 100)
                    : 0;
                return (
                  <div key={item.subject} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        {item.subject}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#54218C] tabular-nums">
                        {item.count} rekod ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#F6F2FC] overflow-hidden">
                      <div
                        className="h-full btn-purple-gradient rounded-full"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Sejarah Refleksi Guru
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Kronologi refleksi PdP 6 Fasa Gibbs terkini
              </p>
            </div>
            <Clock className="w-5 h-5 text-[#7B3FC6]" aria-hidden="true" />
          </div>

          {sortedHistory.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500">
              Belum ada sejarah refleksi direkodkan.
            </p>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {sortedHistory.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#EDE3FA] bg-[#F6F2FC]/50 px-4 py-3 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-900 truncate">
                      {item.subject} · {item.className}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                      {item.conclusion || item.description}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-xs font-medium text-[#54218C] tabular-nums">
                      {formatMalayShortDate(item.date)}
                    </span>
                    <span className="block text-[11px] font-semibold text-emerald-700 mt-0.5">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
