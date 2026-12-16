import { useCallback, useEffect, useState } from 'react';
import type {
  AppRoute,
  ReflectionDraft,
  ReflectionFormat,
  SavedReflection,
  TeacherProfile,
  ToastNotification,
} from './types/reflection';
import {
  createEmptyDraft,
  validateGibbsCompleteness,
} from './utils/reflectionLogic';
import {
  DEMO_TEACHER,
  deleteReflectionRecord,
  loadCurrentUser,
  loadDraft,
  loadReflectionsForTeacher,
  loadRegisteredUsers,
  saveCurrentUser,
  saveDraft,
  saveReflectionRecord,
  saveRegisteredUsers,
} from './utils/storage';
import { ToastContainer } from './components/ToastContainer';
import { LoginPage } from './components/LoginPage';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/DashboardView';
import { DailyReflectionView } from './components/DailyReflectionView';
import { ReflectionReviewView } from './components/ReflectionReviewView';
import { RecordsView } from './components/RecordsView';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';

export default function App() {
  const [teacher, setTeacher] = useState<TeacherProfile | null>(() => {
    const existing = loadCurrentUser();
    if (existing) return existing;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        saveCurrentUser(DEMO_TEACHER);
        return DEMO_TEACHER;
      }
    }
    return null;
  });

  const [route, setRoute] = useState<AppRoute>('dashboard');
  const [reflections, setReflections] = useState<SavedReflection[]>(() =>
    teacher ? loadReflectionsForTeacher(teacher.id) : []
  );
  const [draft, setDraft] = useState<ReflectionDraft>(() => {
    if (teacher) {
      return (
        loadDraft(teacher.id) ??
        createEmptyDraft({
          subject: teacher.defaultSubject,
          className: teacher.defaultClass,
        })
      );
    }
    return createEmptyDraft();
  });

  const [selectedRecordForView, setSelectedRecordForView] =
    useState<SavedReflection | null>(null);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const notify = useCallback(
    (type: ToastNotification['type'], message: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, message }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4500);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    if (teacher) {
      saveDraft(teacher.id, draft);
    }
  }, [teacher, draft]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const handleLoginSuccess = (loggedInTeacher: TeacherProfile) => {
    saveCurrentUser(loggedInTeacher);
    setTeacher(loggedInTeacher);
    setReflections(loadReflectionsForTeacher(loggedInTeacher.id));
    setDraft(
      loadDraft(loggedInTeacher.id) ??
        createEmptyDraft({
          subject: loggedInTeacher.defaultSubject,
          className: loggedInTeacher.defaultClass,
        })
    );
    setRoute('dashboard');
  };

  const handleLogout = () => {
    saveCurrentUser(null);
    setTeacher(null);
    setSelectedRecordForView(null);
    setRoute('dashboard');
    notify('info', 'Anda telah berjaya log keluar daripada e-SUARA GURU.');
  };

  const handleUpdateDraft = (
    updater: (prev: ReflectionDraft) => ReflectionDraft
  ) => {
    setDraft((prev) => updater(prev));
  };

  const handleStartNewReflection = () => {
    if (!teacher) return;
    const fresh = createEmptyDraft({
      subject: teacher.defaultSubject,
      className: teacher.defaultClass,
    });
    setDraft(fresh);
    setRoute('refleksi-harian');
  };

  const handleContinueOrStartDailyReflection = () => {
    setRoute('refleksi-harian');
  };

  const handleSaveReflection = (finalText: string, format: ReflectionFormat) => {
    if (!teacher) return;
    const check = validateGibbsCompleteness(draft);
    if (!check.isComplete) {
      notify(
        'warning',
        'Refleksi anda masih belum lengkap. Sila lengkapkan keenam-enam fasa Model Refleksi Gibbs (1988) sebelum menjana refleksi akhir.'
      );
      setRoute('refleksi-harian');
      return;
    }

    const now = new Date().toISOString();
    const recordId = draft.id ?? `gibbs-${Date.now()}`;
    const existing = reflections.find((r) => r.id === recordId);

    const record: SavedReflection = {
      id: recordId,
      teacherId: teacher.id,
      date: draft.date,
      subject: draft.subject.trim() || teacher.defaultSubject,
      className: draft.className.trim() || teacher.defaultClass,
      description: draft.description.trim(),
      feelings: draft.feelings.trim(),
      evaluation: draft.evaluation.trim(),
      analysis: draft.analysis.trim(),
      conclusion: draft.conclusion.trim(),
      actionPlan: draft.actionPlan.trim(),
      finalText: finalText.trim(),
      format,
      status: 'Lengkap',
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };

    const updatedList = saveReflectionRecord(record);
    setReflections(updatedList);

    const nextDraft = createEmptyDraft({
      subject: teacher.defaultSubject,
      className: teacher.defaultClass,
    });
    setDraft(nextDraft);
    saveDraft(teacher.id, null);

    notify(
      'success',
      'Refleksi Model Gibbs (1988) berjaya disimpan ke dalam Rekod Refleksi!'
    );
    setRoute('rekod-refleksi');
  };

  const handleEditExistingRecord = (record: SavedReflection) => {
    setDraft({
      id: record.id,
      date: record.date,
      subject: record.subject,
      className: record.className,
      description: record.description,
      feelings: record.feelings,
      evaluation: record.evaluation,
      analysis: record.analysis,
      conclusion: record.conclusion,
      actionPlan: record.actionPlan,
      savedPhases: {
        description: Boolean(record.description.trim()),
        feelings: Boolean(record.feelings.trim()),
        evaluation: Boolean(record.evaluation.trim()),
        analysis: Boolean(record.analysis.trim()),
        conclusion: Boolean(record.conclusion.trim()),
        actionPlan: Boolean(record.actionPlan.trim()),
      },
      format: record.format,
      customFinalText: record.finalText,
      isCustomEdited: false,
    });
    setRoute('refleksi-harian');
  };

  const handleDeleteRecord = (recordId: string) => {
    if (!teacher) return;
    const updatedList = deleteReflectionRecord(teacher.id, recordId);
    setReflections(updatedList);
    notify('success', 'Rekod refleksi telah dipadamkan.');
  };

  const handleUpdateTeacher = (updated: TeacherProfile) => {
    setTeacher(updated);
    saveCurrentUser(updated);
    if (!updated.isDemo) {
      const users = loadRegisteredUsers();
      const nextUsers = users.map((u) => (u.id === updated.id ? updated : u));
      saveRegisteredUsers(nextUsers);
    }
  };

  const hasActiveDraft =
    Boolean(draft.description.trim()) ||
    Boolean(draft.feelings.trim()) ||
    Boolean(draft.evaluation.trim()) ||
    Boolean(draft.analysis.trim()) ||
    Boolean(draft.conclusion.trim()) ||
    Boolean(draft.actionPlan.trim());

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {!teacher ? (
        <LoginPage onLoginSuccess={handleLoginSuccess} onNotify={notify} />
      ) : (
        <AppShell
          teacher={teacher}
          currentRoute={route}
          onNavigate={setRoute}
          onLogout={handleLogout}
        >
          {route === 'dashboard' && (
            <DashboardView
              teacher={teacher}
              reflections={reflections}
              hasActiveDraft={hasActiveDraft}
              onStartDailyReflection={handleContinueOrStartDailyReflection}
              onViewAllRecords={() => setRoute('rekod-refleksi')}
              onInspectRecord={(rec) => {
                setSelectedRecordForView(rec);
                setRoute('rekod-refleksi');
              }}
            />
          )}

          {route === 'refleksi-harian' && (
            <DailyReflectionView
              draft={draft}
              onUpdateDraft={handleUpdateDraft}
              onProceedToReview={() => setRoute('semak-refleksi')}
              onBackToDashboard={() => setRoute('dashboard')}
              onNotify={notify}
            />
          )}

          {route === 'semak-refleksi' && (
            <ReflectionReviewView
              draft={draft}
              onUpdateDraft={handleUpdateDraft}
              onBackToPhases={() => setRoute('refleksi-harian')}
              onSaveReflection={handleSaveReflection}
              onNotify={notify}
            />
          )}

          {route === 'rekod-refleksi' && (
            <RecordsView
              reflections={reflections}
              selectedRecordForView={selectedRecordForView}
              onSelectRecordForView={setSelectedRecordForView}
              onEditRecord={handleEditExistingRecord}
              onDeleteRecord={handleDeleteRecord}
              onStartNewReflection={handleStartNewReflection}
              onNotify={notify}
            />
          )}

          {route === 'laporan-refleksi' && (
            <ReportsView reflections={reflections} />
          )}

          {route === 'tetapan' && (
            <SettingsView
              teacher={teacher}
              onUpdateTeacher={handleUpdateTeacher}
              onNotify={notify}
            />
          )}
        </AppShell>
      )}
    </>
  );
}
