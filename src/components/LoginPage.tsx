import React, { useState } from 'react';
import { ArrowRight, Lock, Mic, Sparkles, User } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { TeacherProfile } from '../types/reflection';
import {
  DEMO_TEACHER,
  loadRegisteredUsers,
  saveRegisteredUsers,
} from '../utils/storage';

interface LoginPageProps {
  onLoginSuccess: (teacher: TeacherProfile) => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  onNotify,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [school, setSchool] = useState('SK Taman Seri Harmoni');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg('Sila masukkan nama guru anda.');
      return;
    }
    if (password.length < 4) {
      setErrorMsg('Kata laluan mestilah sekurang-kurangnya 4 aksara.');
      return;
    }

    const users = loadRegisteredUsers();

    if (mode === 'register') {
      const exists = users.some(
        (u) => u.name.toLowerCase() === trimmedName.toLowerCase()
      );
      if (exists) {
        setErrorMsg('Nama guru ini telah didaftarkan. Sila log masuk.');
        return;
      }

      const newTeacher: TeacherProfile = {
        id: `teacher-${Date.now()}`,
        name: trimmedName,
        password,
        school: school.trim() || 'Sekolah Kebangsaan',
        defaultSubject: 'Bahasa Melayu',
        defaultClass: '4 Bestari',
        isDemo: false,
      };
      saveRegisteredUsers([...users, newTeacher]);
      onNotify('success', `Akaun berjaya didaftarkan. Selamat datang, ${newTeacher.name}!`);
      onLoginSuccess(newTeacher);
      return;
    }

    // Login mode
    const matched = users.find(
      (u) => u.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (!matched) {
      setErrorMsg(
        'Akaun tidak ditemui. Sila semak nama guru, daftar akaun baharu, atau gunakan Mod Demo.'
      );
      return;
    }
    if (matched.password !== password) {
      setErrorMsg('Kata laluan tidak sah. Sila cuba lagi.');
      return;
    }

    onNotify('success', `Selamat kembali, ${matched.name}!`);
    onLoginSuccess(matched);
  };

  const handleDemoLogin = () => {
    onNotify('info', 'Anda telah log masuk menggunakan Mod Demo e-SUARA GURU.');
    onLoginSuccess(DEMO_TEACHER);
  };

  return (
    <div className="min-h-screen bg-[#F6F2FC] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left editorial / identity panel */}
        <section className="lg:col-span-6 surface-purple-gradient text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-sm">
          <div>
            <BrandLogo size="lg" showSlogan variant="light" />
            <h1 className="mt-8 font-display text-3xl sm:text-4xl font-bold leading-tight text-balance">
              Selamat Datang ke e-SUARA GURU
            </h1>
            <p className="mt-4 text-purple-100 text-base leading-relaxed max-w-md">
              Sistem rakaman dan analisis refleksi pengajaran dan pembelajaran (PdP) harian berasaskan AI dan Model Refleksi Gibbs (1988) untuk membantu guru menghasilkan penulisan RPH yang tersusun dan bermakna.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-white/15 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Rakaman Suara Bahasa Melayu
                </h2>
                <p className="text-xs text-purple-100 mt-0.5 leading-relaxed">
                  Tukarkan pertuturan refleksi selepas PdP terus menjadi teks bagi setiap fasa yang boleh disemak dan diedit.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">
                  Enam Fasa Model Refleksi Gibbs (1988)
                </h2>
                <p className="text-xs text-purple-100 mt-0.5 leading-relaxed">
                  Penerangan, Perasaan, Penilaian, Analisis, Kesimpulan dan Pelan Tindakan digabung dan diperkemas menjadi refleksi RPH profesional.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Right authentication card */}
        <section className="lg:col-span-6 bg-white rounded-3xl border border-[#EDE3FA] p-8 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-1 p-1 bg-[#F6F2FC] rounded-xl w-full">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setErrorMsg('');
                }}
                className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white text-[#54218C] shadow-xs'
                    : 'text-slate-600 hover:text-[#54218C]'
                }`}
              >
                Log Masuk
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setErrorMsg('');
                }}
                className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white text-[#54218C] shadow-xs'
                    : 'text-slate-600 hover:text-[#54218C]'
                }`}
              >
                Daftar Akaun
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="teacher-name"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Nama Guru
              </label>
              <div className="relative">
                <User
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="teacher-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Cikgu Nurul Huda"
                  autoComplete="username"
                  className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="teacher-school"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Nama Sekolah
                </label>
                <input
                  id="teacher-school"
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="Contoh: SK Taman Seri Harmoni"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="teacher-password"
                className="block text-sm font-semibold text-slate-800 mb-1.5"
              >
                Kata Laluan
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="teacher-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata laluan (min. 4 aksara)"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7B3FC6]/30 focus:border-[#7B3FC6]"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800 font-medium"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full btn-purple-gradient text-white font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{mode === 'login' ? 'Log Masuk' : 'Daftar Akaun & Masuk'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 mb-3 text-center">
              Ingin mencuba sistem tanpa mendaftar akaun?
            </p>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-3 px-5 rounded-xl border border-[#7B3FC6]/30 bg-[#F6F2FC] text-[#54218C] hover:bg-[#EDE3FA] font-semibold text-sm transition-colors cursor-pointer"
            >
              Cuba Mod Demo (Tanpa Akaun)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
