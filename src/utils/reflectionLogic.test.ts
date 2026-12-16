import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GIBBS_PHASES,
  canNavigateToPhase,
  computeReflectionStats,
  filterReflections,
  formatConciseRphReflection,
  formatDetailedGibbsReflection,
  formatDuration,
  getPhaseStatus,
  isPhaseComplete,
  validateGibbsCompleteness,
} from './reflectionLogic';
import type { SavedReflection } from '../types/reflection';

test('GIBBS_PHASES defines all 6 phases of Gibbs (1988) in exact order', () => {
  assert.equal(GIBBS_PHASES.length, 6);
  assert.deepEqual(
    GIBBS_PHASES.map((p) => p.malayName),
    ['Penerangan', 'Perasaan', 'Penilaian', 'Analisis', 'Kesimpulan', 'Pelan Tindakan']
  );
  assert.deepEqual(
    GIBBS_PHASES.map((p) => p.englishName),
    ['Description', 'Feelings', 'Evaluation', 'Analysis', 'Conclusion', 'Action Plan']
  );
  for (const phase of GIBBS_PHASES) {
    assert.ok(phase.guidingQuestions.length >= 5);
  }
});

test('isPhaseComplete rejects empty or whitespace-only text', () => {
  assert.equal(isPhaseComplete(''), false);
  assert.equal(isPhaseComplete('   \n\t '), false);
  assert.equal(isPhaseComplete('Seramai 28 murid hadir.'), true);
});

test('getPhaseStatus returns belum_lengkap, sedang_dilengkapkan, and selesai accurately', () => {
  assert.equal(getPhaseStatus('', { isRecording: false, isCurrent: false }), 'belum_lengkap');
  assert.equal(getPhaseStatus('', { isRecording: false, isCurrent: true }), 'sedang_dilengkapkan');
  assert.equal(getPhaseStatus('isi', { isRecording: true, isCurrent: true }), 'sedang_dilengkapkan');
  assert.equal(getPhaseStatus('isi', { isRecording: false, isCurrent: true }), 'selesai');
});

test('canNavigateToPhase strictly blocks skipping incomplete phases', () => {
  const emptyDraft = {
    description: '',
    feelings: '',
    evaluation: '',
    analysis: '',
    conclusion: '',
    actionPlan: '',
  };
  assert.equal(canNavigateToPhase(emptyDraft, 0), true);
  assert.equal(canNavigateToPhase(emptyDraft, 1), false);
  assert.equal(canNavigateToPhase(emptyDraft, 5), false);

  const twoDone = {
    ...emptyDraft,
    description: 'PdP berjalan lancar.',
    feelings: 'Saya berasa gembira.',
  };
  assert.equal(canNavigateToPhase(twoDone, 0), true);
  assert.equal(canNavigateToPhase(twoDone, 1), true);
  assert.equal(canNavigateToPhase(twoDone, 2), true);
  assert.equal(canNavigateToPhase(twoDone, 3), false);
});

test('validateGibbsCompleteness tracks 0/6 to 6/6 progress and missing phases', () => {
  const partial = validateGibbsCompleteness({
    description: '28/30 murid hadir',
    feelings: 'Gembira',
    evaluation: '   ',
    analysis: '',
    conclusion: '',
    actionPlan: '',
  });
  assert.equal(partial.isComplete, false);
  assert.equal(partial.completedCount, 2);
  assert.equal(partial.totalCount, 6);
  assert.equal(partial.percentage, 33);
  assert.equal(partial.firstIncompleteIndex, 2);
  assert.deepEqual(
    partial.missingPhases.map((p) => p.key),
    ['evaluation', 'analysis', 'conclusion', 'actionPlan']
  );

  const complete = validateGibbsCompleteness({
    description: '28/30 murid hadir',
    feelings: 'Berpuas hati',
    evaluation: 'Penglibatan aktif',
    analysis: 'Bahan visual berkesan',
    conclusion: 'Perlu pemasa visual',
    actionPlan: 'Guna pemasa pada kelas seterusnya',
  });
  assert.equal(complete.isComplete, true);
  assert.equal(complete.completedCount, 6);
  assert.equal(complete.percentage, 100);
  assert.equal(complete.missingPhases.length, 0);
});

test('formatDetailedGibbsReflection generates Format A with all 6 Gibbs headings and preserves numbers', () => {
  const output = formatDetailedGibbsReflection({
    description: 'seramai 27 daripada 30 orang murid hadir',
    feelings: 'saya berasa gembira',
    evaluation: 'aktiviti kumpulan berjaya',
    analysis: 'murid faham melalui contoh bergambar',
    conclusion: 'kaedah visual perlu diteruskan',
    actionPlan: 'menyediakan lembaran kerja berbeza tahap',
  });

  assert.match(output, /^REFLEKSI PENGAJARAN DAN PEMBELAJARAN/);
  assert.match(output, /1\. Penerangan \(Description\)\nSeramai 27 daripada 30 orang murid hadir\./);
  assert.match(output, /2\. Perasaan \(Feelings\)\nSaya berasa gembira\./);
  assert.match(output, /3\. Penilaian \(Evaluation\)\nAktiviti kumpulan berjaya\./);
  assert.match(output, /4\. Analisis \(Analysis\)\nMurid faham melalui contoh bergambar\./);
  assert.match(output, /5\. Kesimpulan \(Conclusion\)\nKaedah visual perlu diteruskan\./);
  assert.match(output, /6\. Pelan Tindakan \(Action Plan\)\nMenyediakan lembaran kerja berbeza tahap\./);
});

test('formatConciseRphReflection generates Format B cohesive paragraph preserving original facts', () => {
  const output = formatConciseRphReflection({
    subject: 'Sains',
    className: '5 Bestari',
    description: '29 daripada 30 orang murid hadir',
    feelings: 'Saya berasa berpuas hati',
    evaluation: 'eksperimen berjalan lancar',
    analysis: 'arahan jelas membantu murid',
    conclusion: 'amali berkumpulan berkesan',
    actionPlan: 'menambah soalan pengukuhan',
  });

  assert.ok(output.includes('Sains'));
  assert.ok(output.includes('5 Bestari'));
  assert.ok(output.includes('29 daripada 30 orang murid hadir'));
  assert.ok(output.includes('Saya berasa berpuas hati'));
  assert.ok(output.includes('eksperimen berjalan lancar'));
  assert.ok(output.includes('arahan jelas membantu murid'));
  assert.ok(output.includes('amali berkumpulan berkesan'));
  assert.ok(output.includes('menambah soalan pengukuhan'));
});

test('filterReflections and computeReflectionStats work with 6-phase records', () => {
  const records: SavedReflection[] = [
    {
      id: 'r1',
      teacherId: 't1',
      date: '2026-12-15',
      subject: 'Bahasa Melayu',
      className: '5 Cemerlang',
      description: 'D1',
      feelings: 'F1',
      evaluation: 'E1',
      analysis: 'A1',
      conclusion: 'C1',
      actionPlan: 'AP1',
      finalText: 'Teks 1',
      format: 'terperinci',
      status: 'Lengkap',
      createdAt: '2026-12-15T10:00:00Z',
      updatedAt: '2026-12-15T10:00:00Z',
    },
  ];

  assert.equal(filterReflections(records, { monthFilter: '2026-12' }).length, 1);
  assert.equal(filterReflections(records, { searchDate: '2026-12-14' }).length, 0);
  const stats = computeReflectionStats(records, new Date('2026-12-16T12:00:00Z'));
  assert.equal(stats.totalSaved, 1);
  assert.equal(stats.totalCompleted, 1);
  assert.equal(formatDuration(75), '01:15');
});
