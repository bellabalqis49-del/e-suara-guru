export type AppRoute =
  | 'dashboard'
  | 'refleksi-harian'
  | 'semak-refleksi'
  | 'rekod-refleksi'
  | 'laporan-refleksi'
  | 'tetapan';

export type GibbsPhaseKey =
  | 'description'
  | 'feelings'
  | 'evaluation'
  | 'analysis'
  | 'conclusion'
  | 'actionPlan';

export type PhaseStatus = 'belum_lengkap' | 'sedang_dilengkapkan' | 'selesai';

export type ReflectionFormat = 'terperinci' | 'ringkas';

export interface TeacherProfile {
  id: string;
  name: string;
  password?: string;
  school: string;
  defaultSubject: string;
  defaultClass: string;
  isDemo: boolean;
}

export interface ReflectionDraft {
  id?: string;
  date: string; // YYYY-MM-DD
  subject: string;
  className: string;
  description: string;
  feelings: string;
  evaluation: string;
  analysis: string;
  conclusion: string;
  actionPlan: string;
  savedPhases: Record<GibbsPhaseKey, boolean>;
  format: ReflectionFormat;
  customFinalText: string;
  isCustomEdited: boolean;
}

export interface SavedReflection {
  id: string;
  teacherId: string;
  date: string; // YYYY-MM-DD
  subject: string;
  className: string;
  description: string;
  feelings: string;
  evaluation: string;
  analysis: string;
  conclusion: string;
  actionPlan: string;
  finalText: string;
  format: ReflectionFormat;
  status: 'Lengkap' | 'Disimpan';
  createdAt: string;
  updatedAt: string;
}

export interface GibbsPhaseMeta {
  key: GibbsPhaseKey;
  number: number;
  code: string;
  malayName: string;
  englishName: string;
  heading: string;
  purpose: string;
  instruction: string;
  guidingQuestions: string[];
  placeholder: string;
}

export interface CompletenessResult {
  isComplete: boolean;
  completedCount: number;
  totalCount: 6;
  percentage: number;
  missingPhases: Array<{ key: GibbsPhaseKey; number: number; heading: string }>;
  firstIncompleteIndex: number;
}

export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}
