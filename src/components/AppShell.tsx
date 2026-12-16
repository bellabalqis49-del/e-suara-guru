import React, { useState } from 'react';
import {
  BarChart3,
  BookOpenCheck,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Mic,
  Settings,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { AppRoute, TeacherProfile } from '../types/reflection';

interface AppShellProps {
  teacher: TeacherProfile;
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{
  route: AppRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { route: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { route: 'refleksi-harian', label: 'Refleksi Harian', icon: Mic },
  { route: 'rekod-refleksi', label: 'Rekod Refleksi', icon: FolderKanban },
  { route: 'laporan-refleksi', label: 'Laporan Refleksi', icon: BarChart3 },
  { route: 'tetapan', label: 'Tetapan', icon: Settings },
];

export const AppShell: React.FC<AppShellProps> = ({
  teacher,
  currentRoute,
  onNavigate,
  onLogout,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeRouteForNav: AppRoute =
    currentRoute === 'semak-refleksi' ? 'refleksi-harian' : currentRoute;

  const currentPageTitle =
    currentRoute === 'semak-refleksi'
      ? 'Semak & Jana Refleksi RPH'
      : NAV_ITEMS.find((n) => n.route === currentRoute)?.label ?? 'Dashboard';

  const handleNavClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F2FC] flex flex-col lg:flex-row">
      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-[#EDE3FA] px-4 py-3 flex items-center justify-between gap-4">
        <BrandLogo size="sm" />
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileMenuOpen}
          className="p-2.5 rounded-xl border border-[#EDE3FA] text-[#54218C] hover:bg-[#F6F2FC] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile overlay drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/35"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside
        aria-label="Navigasi utama"
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-screen w-68 bg-white border-r border-[#EDE3FA] flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between">
            <BrandLogo size="sm" showSlogan />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Tutup menu"
              className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="mt-8 space-y-1.5" aria-label="Menu papan pemuka">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeRouteForNav === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'btn-purple-gradient text-white shadow-xs'
                      : 'text-slate-700 hover:bg-[#F6F2FC] hover:text-[#54218C]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-5 border-t border-[#EDE3FA] space-y-3">
          <div className="px-3 py-2.5 rounded-xl bg-[#F6F2FC]">
            <p className="text-sm font-semibold text-[#54218C] truncate">
              {teacher.name}
            </p>
            <p className="text-xs text-slate-600 truncate mt-0.5">
              {teacher.school}
              {teacher.isDemo ? ' · Mod Demo' : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Log Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="hidden lg:flex items-center justify-between gap-8 bg-white/85 backdrop-blur-xs border-b border-[#EDE3FA] px-8 py-4 sticky top-0 z-10">
          <div className="flex items-center gap-2.5 text-sm">
            <BookOpenCheck className="w-4 h-4 text-[#7B3FC6]" aria-hidden="true" />
            <span className="font-display font-bold text-slate-900 whitespace-nowrap">
              {currentPageTitle}
            </span>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="font-medium text-slate-900">{teacher.name}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{teacher.school}</span>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
