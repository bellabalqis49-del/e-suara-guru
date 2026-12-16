import React, { useState } from 'react';
import { Save } from 'lucide-react';
import type { TeacherProfile } from '../types/reflection';

interface SettingsViewProps {
  teacher: TeacherProfile;
  onUpdateTeacher: (updated: TeacherProfile) => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  teacher,
  onUpdateTeacher,
  onNotify,
}) => {
  const [name, setName] = useState(teacher.name);
  const [school, setSchool] = useState(teacher.school);
  const [defaultSubject, setDefaultSubject] = useState(teacher.defaultSubject);
  const [defaultClass, setDefaultClass] = useState(teacher.defaultClass);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onNotify('warning', 'Nama guru tidak boleh dibiarkan kosong.');
      return;
    }

    onUpdateTeacher({
      ...teacher,
      name: name.trim(),
      school: school.trim() || 'Sekolah Kebangsaan',
      defaultSubject: defaultSubject.trim() || 'Bahasa Melayu',
      defaultClass: defaultClass.trim() || '4 Bestari',
    });
    onNotify('success', 'Tetapan profil guru berjaya dikemas kini.');
  };

  return (
    <div className="page-enter max-w-2xl space-y-6">
      <section className="bg-white rounded-2xl border border-[#EDE3FA] p-6 sm:p-8">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Tetapan Profil Guru
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Kemas kini maklumat guru serta mata pelajaran dan kelas lalai untuk mempercepatkan pengisian refleksi harian.
        </p>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="settings-name"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Nama Guru
            </label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
            />
          </div>

          <div>
            <label
              htmlFor="settings-school"
              className="block text-sm font-semibold text-slate-800 mb-1.5"
            >
              Nama Sekolah
            </label>
            <input
              id="settings-school"
              type="text"
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="settings-subject"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Mata Pelajaran Lalai
              </label>
              <input
                id="settings-subject"
                type="text"
                value={defaultSubject}
                onChange={(e) => setDefaultSubject(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
              />
            </div>

            <div>
              <label
                htmlFor="settings-class"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Kelas Lalai
              </label>
              <input
                id="settings-class"
                type="text"
                value={defaultClass}
                onChange={(e) => setDefaultClass(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="btn-purple-gradient text-white px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Simpan Tetapan</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
