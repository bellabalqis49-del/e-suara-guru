import type {
  ReflectionDraft,
  SavedReflection,
  TeacherProfile,
} from '../types/reflection';
import {
  formatDetailedGibbsReflection,
  getTodayIsoDate,
} from './reflectionLogic';

const STORAGE_KEYS = {
  CURRENT_USER: 'esuara_current_user_v2',
  USERS: 'esuara_registered_users_v2',
  RECORDS: 'esuara_gibbs_reflections_v2',
  DRAFT_PREFIX: 'esuara_gibbs_draft_v2_',
  DEMO_SEEDED: 'esuara_gibbs_demo_seeded_v2',
} as const;

export const DEMO_TEACHER: TeacherProfile = {
  id: 'demo-teacher',
  name: 'Cikgu Aisyah Humaira',
  school: 'SK Taman Seri Harmoni',
  defaultSubject: 'Bahasa Melayu',
  defaultClass: '5 Cemerlang',
  isDemo: true,
};

function offsetIsoDate(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return getTodayIsoDate(d);
}

export function buildDemoSeedReflections(teacherId: string): SavedReflection[] {
  const seeds: Array<
    Omit<SavedReflection, 'finalText' | 'createdAt' | 'updatedAt'>
  > = [
    {
      id: 'gibbs-seed-1',
      teacherId,
      date: offsetIsoDate(1),
      subject: 'Bahasa Melayu',
      className: '5 Cemerlang',
      description:
        'Seramai 31 daripada 32 orang murid hadir hari ini. Sesi PdP dimulakan dengan aktiviti sumbang saran peta minda dan diteruskan dengan pembentangan kumpulan bagi mengenal pasti isi tersurat dan tersirat.',
      feelings:
        'Saya berasa gembira dan bersemangat melihat penglibatan aktif murid sepanjang sesi pembentangan, namun sedikit bimbang apabila 4 orang murid kelihatan ragu-ragu semasa membina ayat majmuk.',
      evaluation:
        'Kekuatan PdP ialah kerjasama kumpulan yang amat baik serta penggunaan kad kata hubung berwarna. Kelemahannya ialah masa pembentangan mengambil tempoh lebih panjang sehingga fasa penulisan individu terpaksa disingkatkan.',
      analysis:
        'Aktiviti kumpulan berjalan lancar kerana contoh visual membantu murid memahami konsep dengan pantas. Kekangan masa berlaku kerana transisi antara pembentangan tidak ditetapkan had masa yang jelas.',
      conclusion:
        'Saya mempelajari bahawa gabungan aktiviti kolaboratif dan had masa yang berstruktur sangat penting untuk memastikan latihan penulisan individu tidak terjejas.',
      actionPlan:
        'Pada PdP akan datang, saya akan menggunakan pemasa visual selama 5 minit bagi setiap pembentangan serta menyediakan lembaran bimbingan berfokus untuk 4 orang murid berkenaan.',
      format: 'terperinci',
      status: 'Lengkap',
    },
    {
      id: 'gibbs-seed-2',
      teacherId,
      date: offsetIsoDate(3),
      subject: 'Sejarah',
      className: '5 Amanah',
      description:
        'Semua 29 orang murid hadir penuh. PdP dilaksanakan menggunakan aktiviti garis masa peristiwa tokoh kemerdekaan dan kuiz interaktif secara berpasangan.',
      feelings:
        'Saya berasa amat berpuas hati dan yakin apabila murid menunjukkan minat mendalam dan saling bertukar pandangan.',
      evaluation:
        'Kekuatan utama ialah bahan garis masa bergambar yang memudahkan murid mengingati kronologi. Kelemahan kecil ialah beberapa pasangan tidak sempat menyempurnakan dua soalan kuiz terakhir.',
      analysis:
        'Kaedah pembelajaran berasaskan visual sesuai dengan gaya pembelajaran majoriti murid kelas ini, namun soalan kuiz aras tinggi memerlukan masa perbincangan tambahan.',
      conclusion:
        'Penggunaan garis masa visual terbukti berkesan, tetapi bilangan soalan kuiz perlu diselaraskan dengan peruntukan waktu PdP.',
      actionPlan:
        'Saya akan menyusun semula kuiz kepada 5 soalan teras dan menyediakan aktiviti pengayaan tambahan untuk pasangan yang siap awal.',
      format: 'terperinci',
      status: 'Lengkap',
    },
    {
      id: 'gibbs-seed-3',
      teacherId,
      date: offsetIsoDate(8),
      subject: 'Bahasa Melayu',
      className: '4 Bestari',
      description:
        'Seramai 26 daripada 28 orang murid hadir. Murid menjalankan latihan tatabahasa kata hubung pancangan dan bacaan dialog berpasangan.',
      feelings:
        'Saya berasa teruja dengan keyakinan murid membaca dialog, namun sedikit kecewa kerana sebahagian murid masih keliru memilih kata hubung yang tepat.',
      evaluation:
        'Bacaan dialog berjalan lancar dengan intonasi yang baik. Kelemahan berlaku pada bahagian latihan bertulis apabila 6 orang murid masih keliru dengan fungsi kata hubung.',
      analysis:
        'Murid kurang terdedah kepada perbezaan penggunaan kata hubung dalam ayat majmuk panjang kerana contoh yang diberikan pada awal kelas terlalu ringkas.',
      conclusion:
        'Contoh kontekstual yang pelbagai dan perbandingan terus antara dua jenis kata hubung amat diperlukan sebelum latihan bertulis bermula.',
      actionPlan:
        'Saya akan menyediakan jadual perbandingan ringkas beserta latihan pemulihan berpandu pada sesi ulang kaji minggu hadapan.',
      format: 'terperinci',
      status: 'Lengkap',
    },
    {
      id: 'gibbs-seed-4',
      teacherId,
      date: offsetIsoDate(16),
      subject: 'Pendidikan Moral',
      className: '5 Cemerlang',
      description:
        'Semua 22 orang murid hadir. Murid melaksanakan lakonan simulasi situasi nilai kerjasama di kawasan kejiranan.',
      feelings:
        'Saya berasa bangga melihat murid menghayati watak dengan penuh tanggungjawab dan empati.',
      evaluation:
        'Lakonan berjalan sangat berkesan dan objektif nilai murni tercapai. Namun susun atur semula kerusi meja mengambil masa agak lama.',
      analysis:
        'Keterujaan murid selepas lakonan menyebabkan peralihan ke fasa refleksi kelas agak bising dan lambat.',
      conclusion:
        'Pengurusan transisi fizikal dalam kelas perlu dirancang dengan tugasan ketua kumpulan supaya suasana kembali terkawal dengan pantas.',
      actionPlan:
        'Saya akan melantik ketua kumpulan untuk menyelaras susunan meja dalam masa 1 minit sebelum sesi rumusan bermula.',
      format: 'terperinci',
      status: 'Lengkap',
    },
    {
      id: 'gibbs-seed-5',
      teacherId,
      date: offsetIsoDate(34),
      subject: 'Bahasa Melayu',
      className: '5 Cemerlang',
      description:
        'Seramai 30 daripada 32 orang murid hadir. Sesi penulisan karangan berpandu berdasarkan gambar bersiri dijalankan.',
      feelings:
        'Saya berasa tenang dan berpuas hati melihat peningkatan disiplin murid semasa menyusun isi karangan.',
      evaluation:
        'Majoriti murid dapat membina tiga perenggan isi dengan baik, namun masih terdapat kesilapan ejaan dan tanda baca.',
      analysis:
        'Murid cenderung menulis dengan tergesa-gesa tanpa menyemak semula hasil penulisan mereka.',
      conclusion:
        'Budaya menyemak kendiri perlu diterapkan sebagai langkah wajib sebelum menghantar buku latihan.',
      actionPlan:
        'Saya akan memperkenalkan senarai semak ejaan dan tanda baca di papan tulis pada setiap sesi penulisan karangan.',
      format: 'terperinci',
      status: 'Lengkap',
    },
  ];

  return seeds.map((s) => ({
    ...s,
    finalText: formatDetailedGibbsReflection(s),
    createdAt: `${s.date}T13:30:00.000Z`,
    updatedAt: `${s.date}T13:30:00.000Z`,
  }));
}

export function loadCurrentUser(): TeacherProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) return null;
    return JSON.parse(raw) as TeacherProfile;
  } catch {
    return null;
  }
}

export function saveCurrentUser(user: TeacherProfile | null): void {
  try {
    if (!user) {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      return;
    }
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRegisteredUsers(): TeacherProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!raw) return [];
    return JSON.parse(raw) as TeacherProfile[];
  } catch {
    return [];
  }
}

export function saveRegisteredUsers(users: TeacherProfile[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  } catch {
    // Ignore
  }
}

export function loadReflectionsForTeacher(teacherId: string): SavedReflection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
    if (!raw) {
      if (teacherId === DEMO_TEACHER.id) {
        const seeded = buildDemoSeedReflections(DEMO_TEACHER.id);
        localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(seeded));
        localStorage.setItem(STORAGE_KEYS.DEMO_SEEDED, '1');
        return seeded;
      }
      return [];
    }
    const all = JSON.parse(raw) as SavedReflection[];
    const mine = all.filter((r) => r.teacherId === teacherId);
    if (mine.length === 0 && teacherId === DEMO_TEACHER.id) {
      const seededFlag = localStorage.getItem(STORAGE_KEYS.DEMO_SEEDED);
      if (!seededFlag) {
        const seeded = buildDemoSeedReflections(DEMO_TEACHER.id);
        localStorage.setItem(STORAGE_KEYS.DEMO_SEEDED, '1');
        localStorage.setItem(
          STORAGE_KEYS.RECORDS,
          JSON.stringify([...all, ...seeded])
        );
        return seeded;
      }
    }
    return mine;
  } catch {
    return [];
  }
}

export function saveReflectionRecord(record: SavedReflection): SavedReflection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
    const all: SavedReflection[] = raw
      ? (JSON.parse(raw) as SavedReflection[])
      : [];
    const existingIndex = all.findIndex((item) => item.id === record.id);
    if (existingIndex >= 0) {
      all[existingIndex] = record;
    } else {
      all.unshift(record);
    }
    if (record.teacherId === DEMO_TEACHER.id) {
      localStorage.setItem(STORAGE_KEYS.DEMO_SEEDED, '1');
    }
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(all));
    return all.filter((item) => item.teacherId === record.teacherId);
  } catch {
    return [record];
  }
}

export function deleteReflectionRecord(
  teacherId: string,
  recordId: string
): SavedReflection[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECORDS);
    const all: SavedReflection[] = raw
      ? (JSON.parse(raw) as SavedReflection[])
      : [];
    const remaining = all.filter((item) => item.id !== recordId);
    if (teacherId === DEMO_TEACHER.id) {
      localStorage.setItem(STORAGE_KEYS.DEMO_SEEDED, '1');
    }
    localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(remaining));
    return remaining.filter((item) => item.teacherId === teacherId);
  } catch {
    return [];
  }
}

export function loadDraft(teacherId: string): ReflectionDraft | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_KEYS.DRAFT_PREFIX}${teacherId}`);
    if (!raw) return null;
    return JSON.parse(raw) as ReflectionDraft;
  } catch {
    return null;
  }
}

export function saveDraft(
  teacherId: string,
  draft: ReflectionDraft | null
): void {
  try {
    const key = `${STORAGE_KEYS.DRAFT_PREFIX}${teacherId}`;
    if (!draft) {
      localStorage.removeItem(key);
      return;
    }
    localStorage.setItem(key, JSON.stringify(draft));
  } catch {
    // Ignore
  }
}
