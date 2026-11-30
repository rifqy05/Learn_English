import React from 'react';
import { ArrowRight, Crown, Sparkles, Star, Swords, X } from 'lucide-react';

export interface StageClearPayload {
  kind: 'unit' | 'boss' | 'levelup';
  title: string;
  subtitle: string;
  starsEarned?: 1 | 2 | 3;
  xpEarned: number;
  unlockedNextLabel?: string;
  onContinueNext?: () => void;
}

interface StageClearModalProps {
  payload: StageClearPayload;
  onClose: () => void;
}

export const StageClearModal: React.FC<StageClearModalProps> = ({
  payload,
  onClose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2B20]/65 p-4"
    >
      <div className="animate-panel relative w-full max-w-md rounded-2xl border-2 border-[#C8641E] bg-white p-6 text-center shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup jendela pencapaian"
          className="absolute top-4 right-4 rounded-md p-1 text-[#697871] hover:bg-[#EFECE3] hover:text-[#17211D]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F3D2E] text-[#F4B47B]">
          {payload.kind === 'boss' ? (
            <Swords className="h-7 w-7" />
          ) : payload.kind === 'levelup' ? (
            <Crown className="h-7 w-7" />
          ) : (
            <Sparkles className="h-7 w-7" />
          )}
        </div>

        <div className="mt-3 font-mono text-xs font-bold uppercase tracking-wider text-[#C8641E]">
          {payload.kind === 'boss'
            ? 'Boss Dikalahkan!'
            : payload.kind === 'levelup'
            ? 'Naik Level Karakter!'
            : 'Tahap Diselesaikan!'}
        </div>

        <h2 className="mt-1 font-serif text-2xl font-bold text-[#17211D]">
          {payload.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5A53]">
          {payload.subtitle}
        </p>

        {payload.starsEarned && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {[1, 2, 3].map((st) => (
              <Star
                key={st}
                className={`h-8 w-8 ${
                  payload.starsEarned! >= st
                    ? 'fill-[#D9821E] text-[#D9821E]'
                    : 'text-[#DFD9CB]'
                }`}
              />
            ))}
          </div>
        )}

        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E4F2EC] px-4 py-1.5 font-mono text-sm font-bold text-[#144B37]">
          +{payload.xpEarned} XP Diperoleh
        </div>

        {payload.unlockedNextLabel && (
          <div className="mt-4 rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] p-3 text-xs text-[#17211D]">
            <span className="font-semibold text-[#0F3D2E]">Tahap Baru Terbuka: </span>
            {payload.unlockedNextLabel}
          </div>
        )}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          {payload.onContinueNext && (
            <button
              type="button"
              onClick={() => {
                payload.onContinueNext?.();
                onClose();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F3D2E] px-4 py-3 text-sm font-semibold text-white hover:bg-[#17523F]"
            >
              <span>Lanjut Tahap Berikutnya</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#DFD9CB] bg-[#FAF9F5] px-4 py-3 text-sm font-semibold text-[#17211D] hover:bg-[#EFECE3]"
          >
            Tetap di Sini
          </button>
        </div>
      </div>
    </div>
  );
};
