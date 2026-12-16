import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Copy,
  Edit3,
  Eye,
  Filter,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { SavedReflection } from '../types/reflection';
import {
  GIBBS_PHASES,
  filterReflections,
  formatMalayMonthLabel,
  formatMalayShortDate,
} from '../utils/reflectionLogic';

interface RecordsViewProps {
  reflections: SavedReflection[];
  selectedRecordForView: SavedReflection | null;
  onSelectRecordForView: (record: SavedReflection | null) => void;
  onEditRecord: (record: SavedReflection) => void;
  onDeleteRecord: (recordId: string) => void;
  onStartNewReflection: () => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export const RecordsView: React.FC<RecordsViewProps> = ({
  reflections,
  selectedRecordForView,
  onSelectRecordForView,
  onEditRecord,
  onDeleteRecord,
  onStartNewReflection,
  onNotify,
}) => {
  const [searchDate, setSearchDate] = useState('');
  const [monthFilter, setMonthFilter] = useState('');
  const [query, setQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [modalTab, setModalTab] = useState<'akhir' | 'fasa'>('akhir');

  const availableMonths = useMemo(() => {
    const months = new Set<string>();
    for (const r of reflections) {
      if (r.date && r.date.length >= 7) {
        months.add(r.date.slice(0, 7));
      }
    }
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [reflections]);

  const filtered = useMemo(
    () =>
      filterReflections(reflections, {
        searchDate,
        monthFilter,
        query,
      }),
    [reflections, searchDate, monthFilter, query]
  );

  const hasActiveFilters = Boolean(searchDate || monthFilter || query.trim());

  const handleCopyRecord = async (text: string) => {
    const msg =
      'Refleksi berjaya disalin. Anda boleh menampalnya ke dalam RPH.';
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        onNotify('success', msg);
        return;
      }
    } catch {
      // Fallback below
    }

    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      onNotify('success', msg);
    } catch {
      onNotify('info', 'Sila pilih dan salin teks secara manual.');
    }
  };

  return (
    <div className="page-enter space-y-6">
      {/* Header & Filters */}
      <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              Rekod Refleksi Guru
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Lihat refleksi akhir serta jawapan asal keenam-enam fasa Model Gibbs (1988), tapis mengikut tarikh atau bulan, dan sunting rekod anda.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartNewReflection}
            className="btn-purple-gradient text-white text-sm font-semibold px-5 py-2.5 rounded-xl cursor-pointer whitespace-nowrap self-start"
          >
            + Refleksi Baharu
          </button>
        </div>

        <div className="mt-5 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div>
            <label
              htmlFor="filter-query"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Cari Mata Pelajaran / Kelas
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="filter-query"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Contoh: Bahasa Melayu"
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="filter-date"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Cari Mengikut Tarikh
            </label>
            <div className="relative">
              <Calendar
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="filter-date"
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="filter-month"
              className="block text-xs font-semibold text-slate-600 mb-1.5"
            >
              Tapis Mengikut Bulan
            </label>
            <div className="relative">
              <Filter
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="filter-month"
                value={monthFilter}
                onChange={(e) => setMonthFilter(e.target.value)}
                className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
              >
                <option value="">Semua Bulan</option>
                {availableMonths.map((ym) => (
                  <option key={ym} value={ym}>
                    {formatMalayMonthLabel(ym)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={() => {
                setSearchDate('');
                setMonthFilter('');
                setQuery('');
              }}
              disabled={!hasActiveFilters}
              className="w-full py-2 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-[#F6F2FC] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              Set Semula Tapisan
            </button>
          </div>
        </div>
      </section>

      {/* Records Table */}
      <section className="bg-white rounded-2xl border border-[#EDE3FA] overflow-hidden">
        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <p className="font-display font-semibold text-slate-800">
              {hasActiveFilters
                ? 'Tiada rekod refleksi sepadan dengan tapisan anda.'
                : 'Belum ada rekod refleksi disimpan lagi.'}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {hasActiveFilters
                ? 'Cuba tukar tarikh atau bulan tapisan untuk melihat rekod lain.'
                : 'Mulakan refleksi harian Model Gibbs (1988) anda sekarang.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F6F2FC]/80 text-xs font-semibold text-slate-600 border-b border-[#EDE3FA]">
                  <th className="py-3.5 px-5 w-16">Bil.</th>
                  <th className="py-3.5 px-4">Tarikh</th>
                  <th className="py-3.5 px-4">Mata Pelajaran</th>
                  <th className="py-3.5 px-4">Kelas</th>
                  <th className="py-3.5 px-4">Status Refleksi</th>
                  <th className="py-3.5 px-5 text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((rec, index) => (
                  <tr
                    key={rec.id}
                    className="hover:bg-[#F6F2FC]/40 transition-colors"
                  >
                    <td className="py-3.5 px-5 font-mono text-xs text-slate-500 tabular-nums">
                      {index + 1}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs sm:text-sm text-slate-800 tabular-nums whitespace-nowrap">
                      {formatMalayShortDate(rec.date)}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {rec.subject}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {rec.className}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{rec.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setModalTab('akhir');
                            onSelectRecordForView(rec);
                          }}
                          aria-label={`Lihat refleksi ${rec.subject} ${rec.date}`}
                          className="p-2 rounded-lg text-[#54218C] hover:bg-[#EDE3FA] transition-colors cursor-pointer"
                          title="Lihat Refleksi"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditRecord(rec)}
                          aria-label={`Edit refleksi ${rec.subject} ${rec.date}`}
                          className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                          title="Edit Refleksi"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {pendingDeleteId === rec.id ? (
                          <div className="inline-flex items-center gap-1 ml-1">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteRecord(rec.id);
                                setPendingDeleteId(null);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 cursor-pointer"
                            >
                              Sahkan
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDeleteId(null)}
                              className="px-2 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPendingDeleteId(rec.id)}
                            aria-label={`Padam refleksi ${rec.subject} ${rec.date}`}
                            className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Padam Rekod"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* View Detail Modal with Final Text + 6 Original Gibbs Phase Answers */}
      {selectedRecordForView && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-reflection-title"
        >
          <div className="bg-white rounded-3xl border border-[#EDE3FA] max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-5 border-b border-slate-100 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#7B3FC6]">
                  {formatMalayShortDate(selectedRecordForView.date)} ·{' '}
                  {selectedRecordForView.className}
                </p>
                <h2
                  id="modal-reflection-title"
                  className="font-display text-xl font-bold text-slate-900 mt-0.5"
                >
                  {selectedRecordForView.subject}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectRecordForView(null)}
                aria-label="Tutup paparan refleksi"
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal View Switcher */}
            <div className="px-6 pt-4">
              <div className="inline-flex p-1 bg-[#F6F2FC] rounded-xl border border-[#EDE3FA]">
                <button
                  type="button"
                  onClick={() => setModalTab('akhir')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    modalTab === 'akhir'
                      ? 'bg-white text-[#54218C] shadow-xs'
                      : 'text-slate-600 hover:text-[#54218C]'
                  }`}
                >
                  Hasil Refleksi Akhir
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('fasa')}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    modalTab === 'fasa'
                      ? 'bg-white text-[#54218C] shadow-xs'
                      : 'text-slate-600 hover:text-[#54218C]'
                  }`}
                >
                  Jawapan Asal 6 Fasa Gibbs
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              {modalTab === 'akhir' ? (
                <div className="rounded-2xl border border-[#EDE3FA] bg-[#F6F2FC]/70 p-5">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-900 leading-relaxed">
                    {selectedRecordForView.finalText}
                  </pre>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {GIBBS_PHASES.map((phase) => (
                    <div
                      key={phase.key}
                      className="rounded-2xl border border-[#EDE3FA] bg-[#F6F2FC]/50 p-4"
                    >
                      <h3 className="font-display text-sm font-bold text-[#54218C]">
                        {phase.heading}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                        {selectedRecordForView[phase.key] || '-'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-white">
              <button
                type="button"
                onClick={() => {
                  const rec = selectedRecordForView;
                  onSelectRecordForView(null);
                  onEditRecord(rec);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-2 cursor-pointer"
              >
                <Edit3 className="w-4 h-4" aria-hidden="true" />
                <span>Edit Rekod</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyRecord(selectedRecordForView.finalText)}
                className="btn-purple-gradient text-white px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Refleksi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
