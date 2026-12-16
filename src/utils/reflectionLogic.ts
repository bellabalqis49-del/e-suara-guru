import type {
  CompletenessResult,
  GibbsPhaseKey,
  GibbsPhaseMeta,
  PhaseStatus,
  ReflectionDraft,
  ReflectionFormat,
  SavedReflection,
} from '../types/reflection';

export const GIBBS_PHASES: GibbsPhaseMeta[] = [
  {
    key: 'description',
    number: 1,
    code: '01',
    malayName: 'Penerangan',
    englishName: 'Description',
    heading: 'Fasa 1: Penerangan (Description)',
    purpose:
      'Guru menceritakan pengalaman dan perkara yang berlaku sepanjang sesi pengajaran dan pembelajaran.',
    instruction:
      'Ceritakan pengalaman dan perjalanan pengajaran dan pembelajaran yang telah dilaksanakan pada hari ini.',
    guidingQuestions: [
      'Apakah yang berlaku sepanjang sesi PdP yang telah dilaksanakan?',
      'Adakah aktiviti PdP yang dijalankan berjalan dengan lancar?',
      'Berapa orang murid yang hadir dan tidak hadir pada hari ini?',
      'Apakah aktiviti pembelajaran yang telah dilaksanakan?',
      'Adakah objektif pembelajaran yang dirancang berjaya dicapai?',
    ],
    placeholder:
      'Contoh: Seramai 29 daripada 30 orang murid hadir hari ini. Aktiviti perbincangan kumpulan berjalan lancar dan objektif pembelajaran tercapai.',
  },
  {
    key: 'feelings',
    number: 2,
    code: '02',
    malayName: 'Perasaan',
    englishName: 'Feelings',
    heading: 'Fasa 2: Perasaan (Feelings)',
    purpose:
      'Guru mengenal pasti perasaan, pemikiran dan reaksi diri sepanjang melaksanakan PdP.',
    instruction:
      'Luahkan perasaan dan pengalaman anda sepanjang melaksanakan pengajaran dan pembelajaran pada hari ini.',
    guidingQuestions: [
      'Apakah perasaan anda sepanjang melaksanakan PdP pada hari ini?',
      'Adakah anda berasa yakin dan berpuas hati dengan pengajaran yang dilaksanakan?',
      'Bagaimanakah reaksi murid mempengaruhi perasaan anda semasa mengajar?',
      'Adakah terdapat situasi yang menyebabkan anda berasa kurang selesa, kecewa atau bimbang?',
      'Apakah perkara yang membuatkan anda berasa gembira atau bersemangat sepanjang PdP?',
    ],
    placeholder:
      'Contoh: Saya berasa gembira dan yakin melihat kesungguhan murid menjawab soalan, walaupun sedikit bimbang apabila beberapa murid kelihatan kurang fokus.',
  },
  {
    key: 'evaluation',
    number: 3,
    code: '03',
    malayName: 'Penilaian',
    englishName: 'Evaluation',
    heading: 'Fasa 3: Penilaian (Evaluation)',
    purpose:
      'Guru menilai aspek positif dan negatif sepanjang proses pengajaran dan pembelajaran.',
    instruction:
      'Nilai kekuatan dan kelemahan pengajaran dan pembelajaran yang telah dilaksanakan.',
    guidingQuestions: [
      'Apakah kekuatan atau perkara positif yang berlaku sepanjang PdP?',
      'Apakah kelemahan atau perkara yang kurang memuaskan sepanjang PdP?',
      'Bagaimanakah tahap penglibatan murid semasa aktiviti dijalankan?',
      'Adakah bahan bantu mengajar yang digunakan membantu murid memahami pembelajaran?',
      'Adakah masa yang diperuntukkan mencukupi untuk melaksanakan semua aktiviti?',
      'Bahagian manakah dalam PdP yang paling berjaya dan bahagian manakah yang perlu diperbaiki?',
    ],
    placeholder:
      'Contoh: Kekuatan PdP ialah penglibatan aktif murid dengan kad imbas bergambar, manakala kelemahannya ialah masa penutup agak terhad.',
  },
  {
    key: 'analysis',
    number: 4,
    code: '04',
    malayName: 'Analisis',
    englishName: 'Analysis',
    heading: 'Fasa 4: Analisis (Analysis)',
    purpose:
      'Guru menganalisis faktor dan punca yang menyebabkan sesuatu perkara berlaku sepanjang PdP.',
    instruction:
      'Fikirkan sebab dan faktor yang mempengaruhi keberkesanan pengajaran dan pembelajaran anda.',
    guidingQuestions: [
      'Mengapakah aktiviti PdP yang dijalankan berjaya atau berjalan dengan lancar?',
      'Apakah faktor yang menyebabkan kelemahan atau masalah berlaku sepanjang PdP?',
      'Mengapakah terdapat murid yang kurang memahami isi pelajaran?',
      'Adakah pendekatan atau kaedah pengajaran yang digunakan bersesuaian dengan tahap penguasaan murid?',
      'Adakah bahan bantu mengajar yang digunakan membantu mencapai objektif pembelajaran?',
      'Bagaimanakah pengurusan masa, persekitaran kelas dan tingkah laku murid mempengaruhi PdP?',
    ],
    placeholder:
      'Contoh: Aktiviti berjaya kerana pendekatan berpusatkan murid sesuai dengan tahap mereka, namun peralihan antara aktiviti mengambil masa agak lama.',
  },
  {
    key: 'conclusion',
    number: 5,
    code: '05',
    malayName: 'Kesimpulan',
    englishName: 'Conclusion',
    heading: 'Fasa 5: Kesimpulan (Conclusion)',
    purpose:
      'Guru merumuskan pengalaman dan mengenal pasti perkara yang telah dipelajari daripada pelaksanaan PdP.',
    instruction:
      'Rumuskan pengalaman dan perkara yang anda pelajari daripada pengajaran dan pembelajaran hari ini.',
    guidingQuestions: [
      'Apakah perkara penting yang anda pelajari daripada PdP pada hari ini?',
      'Apakah yang boleh dilakukan dengan lebih baik sekiranya aktiviti yang sama dilaksanakan semula?',
      'Apakah pendekatan atau kaedah pengajaran yang anda rasa lebih sesuai berdasarkan pengalaman hari ini?',
      'Adakah terdapat perkara yang perlu diberikan perhatian dalam pengajaran akan datang?',
      'Secara keseluruhannya, apakah kesimpulan anda terhadap pelaksanaan PdP pada hari ini?',
    ],
    placeholder:
      'Contoh: Saya mempelajari bahawa arahan yang ringkas bersama pemasa visual amat membantu melancarkan aktiviti berkumpulan.',
  },
  {
    key: 'actionPlan',
    number: 6,
    code: '06',
    malayName: 'Pelan Tindakan',
    englishName: 'Action Plan',
    heading: 'Fasa 6: Pelan Tindakan (Action Plan)',
    purpose:
      'Guru merancang tindakan dan langkah penambahbaikan yang boleh dilaksanakan untuk meningkatkan keberkesanan PdP pada masa akan datang.',
    instruction:
      'Rancang langkah penambahbaikan yang akan anda laksanakan dalam pengajaran dan pembelajaran akan datang.',
    guidingQuestions: [
      'Apakah langkah penambahbaikan yang akan anda lakukan dalam PdP akan datang?',
      'Apakah kaedah atau pendekatan pengajaran yang ingin anda ubah atau tambah baik?',
      'Bagaimanakah anda akan membantu murid yang masih belum menguasai pembelajaran?',
      'Apakah bahan bantu mengajar atau sumber pembelajaran yang boleh digunakan untuk meningkatkan penglibatan murid?',
      'Bagaimanakah anda akan mengurus masa dan aktiviti PdP dengan lebih berkesan?',
      'Apakah tindakan khusus yang akan anda laksanakan untuk memastikan objektif pembelajaran tercapai?',
    ],
    placeholder:
      'Contoh: Pada PdP akan datang, saya akan menggunakan pemasa digital untuk setiap tugasan kumpulan dan memberi bimbingan berfokus kepada murid lemah.',
  },
];

export function isPhaseComplete(text: string): boolean {
  return text.trim().length > 0;
}

export function getPhaseStatus(
  text: string,
  options: { isRecording?: boolean; isCurrent?: boolean } = {}
): PhaseStatus {
  if (options.isRecording) {
    return 'sedang_dilengkapkan';
  }
  if (isPhaseComplete(text)) {
    return 'selesai';
  }
  if (options.isCurrent) {
    return 'sedang_dilengkapkan';
  }
  return 'belum_lengkap';
}

export function validateGibbsCompleteness(
  draft: Pick<ReflectionDraft, GibbsPhaseKey>
): CompletenessResult {
  const missingPhases: Array<{
    key: GibbsPhaseKey;
    number: number;
    heading: string;
  }> = [];
  let completedCount = 0;
  let firstIncompleteIndex = -1;

  GIBBS_PHASES.forEach((phase, index) => {
    if (isPhaseComplete(draft[phase.key])) {
      completedCount += 1;
    } else {
      if (firstIncompleteIndex === -1) {
        firstIncompleteIndex = index;
      }
      missingPhases.push({
        key: phase.key,
        number: phase.number,
        heading: phase.heading,
      });
    }
  });

  if (firstIncompleteIndex === -1) {
    firstIncompleteIndex = GIBBS_PHASES.length - 1;
  }

  return {
    isComplete: completedCount === 6,
    completedCount,
    totalCount: 6,
    percentage: Math.round((completedCount / 6) * 100),
    missingPhases,
    firstIncompleteIndex,
  };
}

/**
 * Sequential enforcement: teacher cannot skip to a future phase
 * before completing all preceding phases.
 */
export function canNavigateToPhase(
  draft: Pick<ReflectionDraft, GibbsPhaseKey>,
  targetIndex: number
): boolean {
  if (targetIndex < 0 || targetIndex >= GIBBS_PHASES.length) {
    return false;
  }
  for (let i = 0; i < targetIndex; i += 1) {
    const key = GIBBS_PHASES[i].key;
    if (!isPhaseComplete(draft[key])) {
      return false;
    }
  }
  return true;
}

export function normalizeMalaySentence(rawText: string): string {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  const capitalized = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  if (/[.!?]$/.test(capitalized)) {
    return capitalized;
  }
  return `${capitalized}.`;
}

export function formatDetailedGibbsReflection(
  draft: Pick<ReflectionDraft, GibbsPhaseKey>
): string {
  return [
    'REFLEKSI PENGAJARAN DAN PEMBELAJARAN',
    '',
    '1. Penerangan (Description)',
    normalizeMalaySentence(draft.description),
    '',
    '2. Perasaan (Feelings)',
    normalizeMalaySentence(draft.feelings),
    '',
    '3. Penilaian (Evaluation)',
    normalizeMalaySentence(draft.evaluation),
    '',
    '4. Analisis (Analysis)',
    normalizeMalaySentence(draft.analysis),
    '',
    '5. Kesimpulan (Conclusion)',
    normalizeMalaySentence(draft.conclusion),
    '',
    '6. Pelan Tindakan (Action Plan)',
    normalizeMalaySentence(draft.actionPlan),
  ].join('\n');
}

export function formatConciseRphReflection(
  draft: Pick<ReflectionDraft, GibbsPhaseKey | 'subject' | 'className'>
): string {
  const lowerLead = (sentence: string) => {
    if (!sentence) return '';
    const firstWord = sentence.split(/\s+/)[0] ?? '';
    if (/^[A-Z]{2,}/.test(firstWord)) return sentence;
    return sentence.charAt(0).toLowerCase() + sentence.slice(1);
  };

  const contextLead =
    draft.subject.trim() && draft.className.trim()
      ? `Bagi sesi PdP ${draft.subject.trim()} kelas ${draft.className.trim()}, `
      : 'Pada sesi PdP hari ini, ';

  const p1 = `${contextLead}${lowerLead(normalizeMalaySentence(draft.description))}`;
  const p2 = `${normalizeMalaySentence(draft.feelings)} Dari sudut penilaian, ${lowerLead(normalizeMalaySentence(draft.evaluation))}`;
  const p3 = `Berdasarkan analisis PdP, ${lowerLead(normalizeMalaySentence(draft.analysis))} Secara keseluruhannya, ${lowerLead(normalizeMalaySentence(draft.conclusion))}`;
  const p4 = `Sebagai pelan tindakan seterusnya, ${lowerLead(normalizeMalaySentence(draft.actionPlan))}`;

  return [p1, p2, p3, p4].join(' ');
}

export function generateGibbsReflectionText(
  draft: Pick<
    ReflectionDraft,
    GibbsPhaseKey | 'subject' | 'className' | 'format'
  >
): string {
  if (draft.format === 'ringkas') {
    return formatConciseRphReflection(draft);
  }
  return formatDetailedGibbsReflection(draft);
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const MALAY_MONTHS = [
  'Januari',
  'Februari',
  'Mac',
  'April',
  'Mei',
  'Jun',
  'Julai',
  'Ogos',
  'September',
  'Oktober',
  'November',
  'Disember',
];

const MALAY_SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mac',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Ogos',
  'Sep',
  'Okt',
  'Nov',
  'Dis',
];

const MALAY_DAYS = [
  'Ahad',
  'Isnin',
  'Selasa',
  'Rabu',
  'Khamis',
  'Jumaat',
  'Sabtu',
];

export function formatMalayFullDate(dateInput: Date | string): string {
  const date =
    typeof dateInput === 'string'
      ? new Date(`${dateInput}T00:00:00`)
      : dateInput;
  if (Number.isNaN(date.getTime())) return String(dateInput);
  return `${MALAY_DAYS[date.getDay()]}, ${date.getDate()} ${MALAY_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMalayShortDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  const day = String(date.getDate()).padStart(2, '0');
  return `${day} ${MALAY_SHORT_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMalayMonthLabel(yearMonth: string): string {
  const [y, m] = yearMonth.split('-');
  const monthIndex = Number(m) - 1;
  if (!y || Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return yearMonth;
  }
  return `${MALAY_MONTHS[monthIndex]} ${y}`;
}

export function filterReflections(
  records: SavedReflection[],
  options: {
    searchDate?: string;
    monthFilter?: string;
    query?: string;
  } = {}
): SavedReflection[] {
  const { searchDate = '', monthFilter = '', query = '' } = options;
  const q = query.trim().toLowerCase();

  return [...records]
    .filter((item) => {
      if (searchDate && item.date !== searchDate) return false;
      if (monthFilter && !item.date.startsWith(monthFilter)) return false;
      if (q) {
        const hay = `${item.subject} ${item.className} ${item.date} ${item.finalText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.updatedAt.localeCompare(a.updatedAt);
    });
}

export interface ReflectionStats {
  totalSaved: number;
  totalCompleted: number;
  weeklySeries: Array<{ label: string; count: number }>;
  monthlySeries: Array<{ key: string; label: string; count: number }>;
  subjectBreakdown: Array<{ subject: string; count: number }>;
}

export function computeReflectionStats(
  records: SavedReflection[],
  referenceDate: Date = new Date()
): ReflectionStats {
  const totalSaved = records.length;
  const totalCompleted = records.filter((r) => r.status === 'Lengkap').length;

  const weeklySeries: Array<{ label: string; count: number }> = [];
  const refEnd = new Date(referenceDate);
  refEnd.setHours(23, 59, 59, 999);

  for (let i = 5; i >= 0; i -= 1) {
    const bucketEnd = new Date(refEnd);
    bucketEnd.setDate(refEnd.getDate() - i * 7);
    const bucketStart = new Date(bucketEnd);
    bucketStart.setDate(bucketEnd.getDate() - 6);
    bucketStart.setHours(0, 0, 0, 0);

    const startIso = getTodayIsoDate(bucketStart);
    const endIso = getTodayIsoDate(bucketEnd);

    const count = records.filter(
      (r) => r.date >= startIso && r.date <= endIso
    ).length;

    const label =
      i === 0
        ? 'Minggu Ini'
        : `${bucketStart.getDate()} ${MALAY_SHORT_MONTHS[bucketStart.getMonth()]}`;

    weeklySeries.push({ label, count });
  }

  const monthlySeries: Array<{ key: string; label: string; count: number }> = [];
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(
      referenceDate.getFullYear(),
      referenceDate.getMonth() - i,
      1
    );
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = `${MALAY_SHORT_MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`;
    const count = records.filter((r) => r.date.startsWith(key)).length;
    monthlySeries.push({ key, label, count });
  }

  const subjectMap = new Map<string, number>();
  for (const r of records) {
    const subj = r.subject.trim() || 'Lain-lain';
    subjectMap.set(subj, (subjectMap.get(subj) ?? 0) + 1);
  }
  const subjectBreakdown = Array.from(subjectMap.entries())
    .map(([subject, count]) => ({ subject, count }))
    .sort((a, b) => b.count - a.count);

  return {
    totalSaved,
    totalCompleted,
    weeklySeries,
    monthlySeries,
    subjectBreakdown,
  };
}

export function createEmptyDraft(
  defaults: {
    subject?: string;
    className?: string;
    format?: ReflectionFormat;
  } = {}
): ReflectionDraft {
  return {
    date: getTodayIsoDate(),
    subject: defaults.subject ?? 'Bahasa Melayu',
    className: defaults.className ?? '4 Bestari',
    description: '',
    feelings: '',
    evaluation: '',
    analysis: '',
    conclusion: '',
    actionPlan: '',
    savedPhases: {
      description: false,
      feelings: false,
      evaluation: false,
      analysis: false,
      conclusion: false,
      actionPlan: false,
    },
    format: defaults.format ?? 'terperinci',
    customFinalText: '',
    isCustomEdited: false,
  };
}
