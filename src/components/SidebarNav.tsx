import React from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  BookOpenCheck,
  Bot,
  Clock,
  Compass,
  Crown,
  Database,
  Download,
  Flame,
  Gamepad2,
  GraduationCap,
  Layers,
  Library,
  Map,
  Menu,
  MessageCircle,
  Pause,
  Play,
  Radio,
  Smartphone,
  Sprout,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import type { AudioSettings, UserProgress } from '../types/curriculum';
import { ALL_UNITS } from '../data';
import { ALL_BEGINNER_VOCAB } from '../data/beginnerVocabPacks';
import { computePlayerRank } from '../utils/gameEngine';

export type ActiveRoute =
  | 'quest-map'
  | 'dashboard'
  | 'zero-start'
  | 'beginner-vocab'
  | 'beginner-arcade'
  | 'roleplay'
  | 'curriculum'
  | 'unit'
  | 'real-fast'
  | 'ngsl'
  | 'fluency'
  | 'srs'
  | 'mistakes'
  | 'ai-tutor'
  | 'exams'
  | 'ielts-toefl'
  | 'references';

interface SidebarNavProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  progress: UserProgress;
  dueSrsCount: number;
  passedExamsCount: number;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onToggleSfx: () => void;
  onToggleBeginnerMode: () => void;
  onUpdateAudio: (audio: AudioSettings) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => void;
  mobileOpen: boolean;
  onToggleMobile: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeRoute,
  onNavigate,
  progress,
  dueSrsCount,
  passedExamsCount,
  canInstallPwa,
  onInstallPwa,
  timerRunning,
  onToggleTimer,
  onToggleSfx,
  onToggleBeginnerMode,
  onUpdateAudio,
  onExportBackup,
  onImportBackup,
  mobileOpen,
  onToggleMobile,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const rank = React.useMemo(() => computePlayerRank(progress.xp), [progress.xp]);

  const allNavItems: {
    id: ActiveRoute;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
    beginnerCore?: boolean;
  }[] = [
    {
      id: 'quest-map',
      label: 'Peta Petualangan',
      desc: 'Stage, Bintang & Boss CEFR',
      icon: Map,
      badge: `Lv.${rank.level}`,
      beginnerCore: true,
    },
    {
      id: 'dashboard',
      label: 'Beranda Ringkasan',
      desc: 'Statistik & target harian',
      icon: Compass,
      beginnerCore: true,
    },
    {
      id: 'zero-start',
      label: 'Mulai dari Nol (30 Hari)',
      desc: 'A–Z, Jam, 30 Pola & 100 Frasa',
      icon: Sprout,
      badge: `${progress.completedPlanDays?.length || 0}/30`,
      beginnerCore: true,
    },
    {
      id: 'beginner-vocab',
      label: '500+ Kosakata Dasar',
      desc: '14 tema harian + kuis suara',
      icon: BookOpenCheck,
      badge: `${progress.masteredBeginnerWords?.length || 0}/${ALL_BEGINNER_VOCAB.length}`,
      beginnerCore: true,
    },
    {
      id: 'beginner-arcade',
      label: 'Arena Latihan Game',
      desc: 'Susun kata, pola & dikte kilat',
      icon: Gamepad2,
      badge:
        (progress.arcadeRoundsCompleted || 0) > 0
          ? `${progress.arcadeRoundsCompleted}x`
          : undefined,
      beginnerCore: true,
    },
    {
      id: 'roleplay',
      label: 'Roleplay Ngobrol 2 Arah',
      desc: 'Simulasi kafe, hotel, kerja',
      icon: MessageCircle,
      badge:
        (progress.completedRoleplayIds?.length || 0) > 0
          ? `${progress.completedRoleplayIds.length}/5`
          : undefined,
      beginnerCore: true,
    },
    {
      id: 'curriculum',
      label: 'Kurikulum Pre-A1 → C2',
      desc: `${ALL_UNITS.length} unit Can-Do lengkap`,
      icon: BookOpen,
      beginnerCore: true,
    },
    {
      id: 'srs',
      label: 'Kartu Memori (SRS)',
      desc: 'Ulasan berjeda SM-2',
      icon: Layers,
      badge: dueSrsCount > 0 ? String(dueSrsCount) : undefined,
      beginnerCore: true,
    },
    {
      id: 'mistakes',
      label: 'Bank Kesalahan Saya',
      desc: 'Ulang khusus soal salah',
      icon: AlertTriangle,
      badge:
        (progress.mistakeBank?.length || 0) > 0
          ? String(progress.mistakeBank.length)
          : undefined,
      beginnerCore: true,
    },
    {
      id: 'ai-tutor',
      label: 'Tutor AI Bebas (BYOK)',
      desc: 'Ngobrol & koreksi esai AI',
      icon: Bot,
      beginnerCore: true,
    },
    {
      id: 'real-fast',
      label: 'Real Fast English',
      desc: 'Gonna/Didja & 50 Phrasal Verbs',
      icon: Radio,
    },
    {
      id: 'ngsl',
      label: 'Korpus NGSL & NAWL',
      desc: '3.764 kata inti + Profiler',
      icon: Database,
      badge:
        (progress.knownNgslWords?.length || 0) > 0
          ? String(progress.knownNgslWords.length)
          : undefined,
    },
    {
      id: 'fluency',
      label: 'Gym Kefasihan',
      desc: 'Minimal Pairs, 4-3-2, Mining',
      icon: Zap,
    },
    {
      id: 'exams',
      label: 'Pusat Ujian CEFR',
      desc: 'Penempatan & 7 sertifikasi',
      icon: GraduationCap,
      badge: passedExamsCount > 0 ? `${passedExamsCount}/7` : undefined,
      beginnerCore: true,
    },
    {
      id: 'ielts-toefl',
      label: 'IELTS & TOEFL Lab',
      desc: 'Band 4–9 & skor 310–677',
      icon: Trophy,
    },
    {
      id: 'references',
      label: 'Lab Referensi & Kamus',
      desc: 'IPA, 16 Tenses, Sumber Irodori',
      icon: Library,
      beginnerCore: true,
    },
  ];

  const visibleNavItems = progress.beginnerMode
    ? allNavItems.filter((item) => item.beginnerCore)
    : allNavItems;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportBackup(file);
      e.target.value = '';
    }
  };

  const goalPct = Math.min(
    100,
    Math.round((progress.dailyMinutesToday / Math.max(1, progress.dailyGoalMinutes)) * 100)
  );

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0F3D2E] text-[#F2EFE7]">
      {/* Brand Masthead */}
      <div className="flex items-center justify-between border-b border-[#1D5442] px-5 py-4">
        <button
          type="button"
          onClick={() => {
            onNavigate('dashboard');
            if (mobileOpen) onToggleMobile();
          }}
          className="flex items-center gap-3 text-left focus-visible:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C8641E] font-serif text-lg font-bold tracking-tight text-[#FFFDF9]">
            V
          </div>
          <div>
            <div className="font-serif text-lg font-semibold leading-tight tracking-[-0.01em] text-[#FAF8F2]">
              VerbaPath
            </div>
            <div className="font-mono text-[11px] text-[#A9C5B9]">
              {progress.beginnerMode ? 'Mode Pemula Nol' : 'CEFR Pre-A1 → C2'}
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={onToggleMobile}
          aria-label="Tutup menu navigasi"
          className="rounded-md p-1.5 text-[#A9C5B9] hover:bg-[#17523F] hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Mode Switch: Pemula Nol vs Lengkap */}
      <div className="border-b border-[#1D5442] px-4 py-2.5">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#0A2B20] p-1">
          <button
            type="button"
            onClick={() => !progress.beginnerMode && onToggleBeginnerMode()}
            className={`rounded-md py-1 text-[11px] font-semibold transition-colors ${
              progress.beginnerMode
                ? 'bg-[#C8641E] text-white'
                : 'text-[#A9C5B9] hover:text-white'
            }`}
          >
            Pemula Nol
          </button>
          <button
            type="button"
            onClick={() => progress.beginnerMode && onToggleBeginnerMode()}
            className={`rounded-md py-1 text-[11px] font-semibold transition-colors ${
              !progress.beginnerMode
                ? 'bg-[#F2EFE7] text-[#0F3D2E]'
                : 'text-[#A9C5B9] hover:text-white'
            }`}
          >
            Mode Lengkap
          </button>
        </div>
      </div>

      {/* Telemetry + RPG Rank + Live Study Timer */}
      <div className="space-y-2 border-b border-[#1D5442] px-4 py-2.5">
        <div className="rounded-lg bg-[#0A2B20] px-3 py-2">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 font-semibold text-[#F4B47B]">
              <Crown className="h-3.5 w-3.5" />
              Lv. {rank.level} · {rank.titleId}
            </span>
            <button
              type="button"
              onClick={onToggleSfx}
              aria-label={progress.sfxEnabled ? 'Matikan efek suara game' : 'Aktifkan efek suara game'}
              title={progress.sfxEnabled ? 'Efek suara game ON' : 'Efek suara game OFF'}
              className="rounded bg-[#17523F] p-1 text-[#C8DDD4] hover:text-white"
            >
              {progress.sfxEnabled ? (
                <Volume2 className="h-3 w-3 text-[#7CCBA5]" />
              ) : (
                <VolumeX className="h-3 w-3 text-[#A9C5B9]" />
              )}
            </button>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#17523F]">
            <div
              className="h-full rounded-full bg-[#E5924E] transition-all"
              style={{ width: `${Math.max(4, rank.progressPercent)}%` }}
            />
          </div>
          <div className="mt-1 flex items-center justify-between font-mono text-[10px] tabular-nums text-[#A9C5B9]">
            <span className="inline-flex items-center gap-1">
              <Flame className="h-3 w-3 text-[#E5924E]" />
              {progress.streakDays}h streak
            </span>
            <span>{progress.xp} XP</span>
          </div>
        </div>

        <div className="rounded-lg bg-[#0A2B20] px-3 py-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="flex items-center gap-1.5 text-[#C8DDD4]">
              <Clock className="h-3 w-3 text-[#7CCBA5]" />
              <span className="font-mono tabular-nums">
                {progress.dailyMinutesToday}/{progress.dailyGoalMinutes} mnt hari ini
              </span>
            </span>
            <button
              type="button"
              onClick={onToggleTimer}
              aria-label={timerRunning ? 'Jeda timer belajar' : 'Lanjutkan timer belajar'}
              className="rounded bg-[#17523F] p-1 text-[#F2EFE7] hover:bg-[#C8641E]"
            >
              {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#17523F]">
            <div
              className="h-full rounded-full bg-[#7CCBA5] transition-all"
              style={{ width: `${Math.max(3, goalPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <nav aria-label="Menu Utama" className="flex-1 space-y-0.5 overflow-y-auto px-3 py-2.5">
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activeRoute === item.id ||
            (activeRoute === 'unit' && item.id === 'curriculum');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                if (mobileOpen) onToggleMobile();
              }}
              className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                isActive
                  ? 'bg-[#F7F5EF] text-[#0F3D2E]'
                  : 'text-[#E3ECE7] hover:bg-[#17523F]'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? 'text-[#C8641E]' : 'text-[#9EC0B2] group-hover:text-white'
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold leading-tight">
                  {item.label}
                </div>
                <div
                  className={`truncate text-[10px] leading-snug ${
                    isActive ? 'text-[#4B5A53]' : 'text-[#9EC0B2]'
                  }`}
                >
                  {item.desc}
                </div>
              </div>
              {item.badge && (
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                    isActive
                      ? 'bg-[#C8641E] text-white'
                      : 'bg-[#1D5442] text-[#F2EFE7]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Global Audio Engine Control */}
      <div className="border-t border-[#1D5442] px-4 py-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[11px] text-[#A9C5B9]">
          <span className="flex items-center gap-1.5 font-medium text-[#E3ECE7]">
            <Volume2 className="h-3.5 w-3.5 text-[#E5924E]" />
            Suara &amp; Tempo
          </span>
          <span className="font-mono tabular-nums">{progress.audio.rate.toFixed(2)}x</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {(['en-US', 'en-GB'] as const).map((accent) => (
            <button
              key={accent}
              type="button"
              onClick={() => onUpdateAudio({ ...progress.audio, accent })}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                progress.audio.accent === accent
                  ? 'bg-[#C8641E] text-white'
                  : 'bg-[#0A2B20] text-[#B9D1C7] hover:bg-[#17523F]'
              }`}
            >
              {accent === 'en-US' ? 'US Aksen' : 'UK Aksen'}
            </button>
          ))}
        </div>

        <div className="mt-1.5 grid grid-cols-3 gap-1">
          {[
            { label: 'Pelan', rate: 0.75 },
            { label: 'Normal', rate: 0.95 },
            { label: 'Cepat', rate: 1.15 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => onUpdateAudio({ ...progress.audio, rate: preset.rate })}
              className={`rounded-md py-1 text-[10px] font-medium transition-colors ${
                Math.abs(progress.audio.rate - preset.rate) < 0.05
                  ? 'bg-[#F2EFE7] text-[#0F3D2E]'
                  : 'bg-[#0A2B20] text-[#A9C5B9] hover:bg-[#17523F]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {canInstallPwa && (
          <button
            type="button"
            onClick={onInstallPwa}
            className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md bg-[#C8641E] px-2 py-1.5 text-[11px] font-semibold text-white hover:bg-[#AE5415]"
          >
            <Smartphone className="h-3.5 w-3.5" />
            Install Aplikasi (PWA)
          </button>
        )}

        <div className="mt-2 flex items-center gap-1.5 border-t border-[#1D5442] pt-2">
          <button
            type="button"
            onClick={onExportBackup}
            className="flex flex-1 items-center justify-center gap-1 rounded-md bg-[#0A2B20] px-2 py-1.5 text-[11px] font-medium text-[#C8DDD4] hover:bg-[#17523F] hover:text-white"
          >
            <Download className="h-3 w-3" />
            Backup
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-1 items-center justify-center gap-1 rounded-md bg-[#0A2B20] px-2 py-1.5 text-[11px] font-medium text-[#C8DDD4] hover:bg-[#17523F] hover:text-white"
          >
            <Upload className="h-3 w-3" />
            Pulihkan
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#1D5442] bg-[#0F3D2E] px-4 py-3 text-[#FAF8F2] lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMobile}
            aria-label="Buka menu navigasi"
            className="rounded-md p-1.5 text-[#F2EFE7] hover:bg-[#17523F]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-serif text-base font-semibold">VerbaPath</span>
          <span className="rounded bg-[#17523F] px-1.5 py-0.5 font-mono text-[10px] text-[#C8DDD4]">
            {progress.beginnerMode ? 'Pemula Nol' : 'Pre-A1 → C2'}
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <span className="flex items-center gap-1 text-[#E5924E]">
            <Flame className="h-3.5 w-3.5" />
            {progress.streakDays}h
          </span>
          <span className="text-[#9EC0B2]">{progress.xp} XP</span>
        </div>
      </header>

      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:block lg:w-68">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="w-72 max-w-[85vw] shadow-2xl">{sidebarContent}</div>
          <button
            type="button"
            aria-label="Tutup latar belakang menu"
            onClick={onToggleMobile}
            className="flex-1 bg-black/45"
          />
        </div>
      )}
    </>
  );
};
