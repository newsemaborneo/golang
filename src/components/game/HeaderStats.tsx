import React from 'react';
import { Flame, Coins, RotateCcw, Volume2, VolumeX, Star, Shield } from 'lucide-react';
import { useGameStore, getLevelFromXp, getRankTitle } from '../../store/useGameStore';
import { ALL_STAGES } from '../../data/allStages';
import { playSfx, setSfxEnabled, useSfxEnabled } from '../../services/sound';

export const HeaderStats: React.FC = () => {
  const { xp, coins, streak, progress, resetProgress } = useGameStore();
  const sfxEnabled = useSfxEnabled();
  const level = getLevelFromXp(xp);
  const rank = getRankTitle(level);
  const xpInLevel = xp % 150;
  const filledSegments = Math.round((xpInLevel / 150) * 10);
  const totalStars = ALL_STAGES.reduce((sum, s) => sum + (progress[s.id]?.stars ?? 0), 0);

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#c78b34]/60 bg-[#0d1428]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.45)]">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0">
            <img
              src="/gopher-icon.svg"
              alt="GopherQuest"
              className="w-11 h-11 drop-shadow-[0_3px_0_rgba(0,0,0,0.6)]"
            />
            <span className="absolute -bottom-1 -right-1 rounded-md bg-[#f5c96b] border border-[#fff0c2] px-1 text-[10px] font-mono font-extrabold text-[#2b1a06] shadow">
              {level}
            </span>
          </div>
          <div>
            <h1 className="rpg-heading text-base sm:text-lg leading-tight">GopherQuest</h1>
            <p className="text-[11px] font-bold text-[#f5c96b]/85 flex items-center gap-1">
              <Shield className="w-3 h-3" />
              <span>Lv.{level} • {rank}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex flex-col w-44 rounded-xl border border-[#3a486e] bg-[#11182c] px-3 py-1.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.5)]">
            <div className="flex justify-between text-[10px] font-bold tracking-wider text-[#b8c4df] mb-1">
              <span>XP LEVEL</span>
              <span className="font-mono text-[#f5c96b]">{xpInLevel}/150</span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-sm border transition-all duration-300 ${
                    i < filledSegments
                      ? 'bg-gradient-to-b from-[#ffe298] to-[#e5a743] border-[#fff0c2] shadow-[0_0_6px_rgba(245,201,107,0.5)]'
                      : 'bg-[#1b2542] border-[#2c3a5e]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#7c3f26] bg-gradient-to-b from-[#3b1f1c] to-[#24130f] px-2.5 py-1.5 text-xs font-extrabold text-[#ffb27a] shadow-[0_3px_0_#160a08]" title="Streak harian">
            <Flame className="w-4 h-4 fill-[#fb923c] text-[#ffd3a8]" />
            <span>{streak}</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#c78b34]/70 bg-gradient-to-b from-[#3c2c14] to-[#241a0c] px-2.5 py-1.5 text-xs font-extrabold text-[#ffe298] shadow-[0_3px_0_#150e05]" title="Koin petualangan">
            <Coins className="w-4 h-4 text-[#f5c96b]" />
            <span>{coins}</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 rounded-xl border-2 border-[#6b5a2a] bg-gradient-to-b from-[#2f2a18] to-[#1c190e] px-2.5 py-1.5 text-xs font-extrabold text-[#f7df9c] shadow-[0_3px_0_#100e06]" title="Total bintang">
            <Star className="w-4 h-4 fill-[#f5c96b] text-[#ffe298]" />
            <span>{totalStars}/{ALL_STAGES.length * 3}</span>
          </div>

          <button
            onClick={() => {
              playSfx('click');
              setSfxEnabled(!sfxEnabled);
            }}
            className={`p-2 rounded-xl border-2 transition shadow-[0_3px_0_rgba(0,0,0,0.6)] active:translate-y-0.5 ${
              sfxEnabled
                ? 'border-[#c78b34]/70 bg-[#2d2618] text-[#f5c96b]'
                : 'border-[#3a486e] bg-[#172039] text-[#8594b8]'
            }`}
            title={sfxEnabled ? 'Matikan Efek Suara' : 'Nyalakan Efek Suara'}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              if (window.confirm('Reset semua progres belajar?')) {
                playSfx('click');
                resetProgress();
              }
            }}
            className="p-2 rounded-xl border-2 border-[#3a486e] bg-[#172039] text-[#8594b8] hover:text-rose-300 hover:border-rose-500/50 transition shadow-[0_3px_0_rgba(0,0,0,0.6)] active:translate-y-0.5"
            title="Reset Progres"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
