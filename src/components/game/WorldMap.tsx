import React from 'react';
import { motion } from 'framer-motion';
import { useTilt } from '../../hooks/useTilt';
import { Lock, CheckCircle2, Star, Swords, Play, Sparkles, ArrowRight, Compass, Flag } from 'lucide-react';
import { WORLDS } from '../../data/worlds';
import { ALL_STAGES } from '../../data/allStages';
import { useGameStore } from '../../store/useGameStore';
import { Stage } from '../../types/game';
import { playSfx } from '../../services/sound';
import { Gopher3D } from '../three/Gopher3D';

interface WorldMapProps {
  onSelectStage: (stage: Stage) => void;
}

interface Biome {
  accent: string;
  rim: string;
  glow: string;
  skyFrom: string;
  skyTo: string;
  region: string;
}

const BIOMES: Record<number, Biome> = {
  1: { accent: '#6ee7b7', rim: '#34d399', glow: 'rgba(52,211,153,0.34)', skyFrom: '#154441', skyTo: '#0f1c2e', region: 'Hutan & Lembah' },
  2: { accent: '#67e8f9', rim: '#22d3ee', glow: 'rgba(34,211,238,0.34)', skyFrom: '#153c50', skyTo: '#0e1930', region: 'Metropolis Data' },
  3: { accent: '#c4b5fd', rim: '#a78bfa', glow: 'rgba(167,139,250,0.36)', skyFrom: '#302258', skyTo: '#13122c', region: 'Menara Arcana' },
  4: { accent: '#fdba74', rim: '#fb923c', glow: 'rgba(251,146,60,0.36)', skyFrom: '#4d271d', skyTo: '#191426', region: 'Benteng API' },
};

const BiomeScene: React.FC<{ worldId: number }> = ({ worldId }) => {
  switch (worldId) {
    case 1:
      return (
        <svg viewBox="0 0 900 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-36 w-full pointer-events-none">
          <circle cx="760" cy="42" r="24" fill="#f5c96b" opacity="0.75" />
          <path d="M0 120 Q150 65 300 112 T600 105 T900 118 L900 160 L0 160Z" fill="#1c5b4f" opacity="0.7" />
          <path d="M0 138 Q180 95 360 132 T720 126 T900 138 L900 160 L0 160Z" fill="#123b37" />
          {[80, 190, 320, 520, 670, 820].map((x, i) => (
            <g key={x} transform={`translate(${x}, ${118 + (i % 2) * 10})`}>
              <rect x="-3" y="0" width="6" height="18" fill="#3b2a1d" />
              <polygon points="0,-26 -16,4 16,4" fill="#2d8a6e" />
              <polygon points="0,-38 -12,-12 12,-12" fill="#3fb98f" />
            </g>
          ))}
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 900 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-36 w-full pointer-events-none">
          <path d="M0 160 L0 118 L70 118 L70 86 L120 86 L120 118 L180 118 L180 62 L240 62 L240 118 L330 118 L330 94 L400 94 L400 52 L460 52 L460 118 L560 118 L560 80 L620 80 L620 118 L710 118 L710 44 L770 44 L770 118 L840 118 L840 90 L900 90 L900 160Z" fill="#123849" />
          <path d="M0 160 L0 138 L110 138 L110 110 L175 110 L175 138 L290 138 L290 96 L355 96 L355 138 L480 138 L480 112 L545 112 L545 138 L660 138 L660 100 L730 100 L730 138 L900 138 L900 160Z" fill="#0d2738" />
          {[198, 214, 420, 436, 728, 744, 352].map((x, i) => (
            <rect key={x} x={x} y={i % 2 === 0 ? 76 : 64} width="7" height="8" rx="1" fill="#67e8f9" opacity="0.7" />
          ))}
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 900 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full pointer-events-none">
          <circle cx="140" cy="42" r="22" fill="#c4b5fd" opacity="0.55" />
          <circle cx="148" cy="38" r="20" fill="#241a44" />
          <circle cx="770" cy="34" r="3" fill="#fff4d2" />
          <circle cx="620" cy="58" r="2" fill="#fff4d2" />
          <path d="M0 160 L0 126 L120 126 L145 40 L170 126 L300 126 L330 70 L360 126 L500 126 L525 26 L550 126 L690 126 L720 62 L750 126 L900 126 L900 160Z" fill="#2a1e52" />
          <path d="M0 160 L0 144 L900 144 L900 160Z" fill="#1b1538" />
          <ellipse cx="525" cy="52" rx="46" ry="11" fill="none" stroke="#a78bfa" strokeWidth="2" opacity="0.6" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 900 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-40 w-full pointer-events-none">
          <path d="M0 160 L0 112 L40 112 L40 96 L70 96 L70 112 L120 112 L120 96 L150 96 L150 112 L230 112 L230 70 L270 70 L270 112 L350 112 L350 70 L390 70 L390 112 L470 112 L470 96 L500 96 L500 112 L600 112 L600 60 L640 60 L640 112 L760 112 L760 96 L790 96 L790 112 L860 112 L860 96 L900 96 L900 160Z" fill="#43241e" />
          <rect x="615" y="54" width="10" height="20" fill="#f5c96b" opacity="0.85" />
          <rect x="635" y="54" width="10" height="20" fill="#f5c96b" opacity="0.85" />
          <path d="M270 84 Q310 50 350 84 Z" fill="#7c3b24" />
          <path d="M0 160 L0 140 L900 140 L900 160Z" fill="#291814" />
        </svg>
      );
    default:
      return null;
  }
};

interface StageNodeProps {
  stage: Stage;
  unlocked: boolean;
  completed: boolean;
  stars: number;
  isNext: boolean;
  biome: Biome;
  onSelect: () => void;
}

const StageNode: React.FC<StageNodeProps> = ({
  stage,
  unlocked,
  completed,
  stars,
  isNext,
  biome,
  onSelect,
}) => {
  const { rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(9);

  const borderColor = !unlocked
    ? '#33415f'
    : stage.isBoss
    ? '#f5c96b'
    : completed
    ? biome.rim
    : isNext
    ? '#f5c96b'
    : '#4b5d89';

  return (
    <motion.button
      whileHover={unlocked ? { y: -5, scale: 1.04 } : {}}
      whileTap={unlocked ? { scale: 0.97 } : {}}
      onMouseMove={unlocked ? onMouseMove : undefined}
      onMouseLeave={onMouseLeave}
      onClick={() => {
        if (!unlocked) return;
        playSfx(isNext ? 'unlock' : 'click');
        onSelect();
      }}
      disabled={!unlocked}
      style={{
        borderColor,
        rotateX: unlocked ? rotateX : 0,
        rotateY: unlocked ? rotateY : 0,
        transformPerspective: 900,
        boxShadow: unlocked
          ? `0 8px 0 rgba(7,11,22,0.85), 0 14px ${isNext || stage.isBoss ? 26 : 14}px ${isNext || stage.isBoss ? 'rgba(245,201,107,0.35)' : biome.glow}`
          : '0 4px 0 rgba(7,11,22,0.6)',
      }}
      className={`group relative overflow-visible w-[188px] sm:w-[200px] rounded-2xl border-2 text-left p-3.5 transition-colors ${
        unlocked
          ? 'bg-gradient-to-b from-[#202c4d] to-[#131b32]'
          : 'bg-[#10162a]/80 opacity-60 cursor-not-allowed'
      } ${stage.isBoss ? 'ring-2 ring-[#f5c96b]/30' : ''}`}
    >
      <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      {isNext && unlocked && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 animate-rpg-float text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" title="Misi Selanjutnya">
          🐹
        </span>
      )}
      {stage.isBoss && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rpg-ribbon text-[9px] px-2.5 py-0.5 rounded-md bg-gradient-to-r from-[#b91c1c] to-[#f59e0b] border border-[#fde68a] text-[#fff6df] shadow">
          BOSS
        </span>
      )}

      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-mono font-bold tracking-wider text-[#f5c96b]">
          BAB {stage.chapter}
        </span>
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center border-2 ${
            !unlocked
              ? 'bg-[#1a2340] border-[#3b496b] text-[#7d8bad]'
              : completed
              ? 'bg-[#134e4a] border-[#6ee7b7] text-[#a7f3d0]'
              : stage.isBoss
              ? 'bg-[#7f1d1d] border-[#f5c96b] text-[#fde68a]'
              : 'bg-[#1e3a5f] border-[#7dd3fc] text-[#bae6fd]'
          }`}
        >
          {!unlocked ? (
            <Lock className="w-3.5 h-3.5" />
          ) : completed ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : stage.isBoss ? (
            <Swords className="w-4 h-4" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current" />
          )}
        </span>
      </div>

      <h3 className="font-display text-[13px] font-bold text-[#fff4d2] leading-snug mb-1 line-clamp-2 min-h-[2.4rem]">
        {stage.title}
      </h3>
      <p className="text-[11px] text-[#a9b6d4] line-clamp-1 mb-2.5">{stage.subtitle}</p>

      <div className="flex items-center justify-between pt-2 border-t border-[#3a486e]/70">
        <div className="flex items-center gap-0.5">
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`w-3.5 h-3.5 ${
                n <= stars ? 'text-[#f5c96b] fill-[#f5c96b] drop-shadow-[0_0_4px_rgba(245,201,107,0.5)]' : 'text-[#3a486e]'
              }`}
            />
          ))}
        </div>
        <span className="text-[11px] font-mono font-bold text-[#f5c96b]">+{stage.xpReward} XP</span>
      </div>
    </motion.button>
  );
};

export const WorldMap: React.FC<WorldMapProps> = ({ onSelectStage }) => {
  const { progress } = useGameStore();

  const isStageUnlocked = (index: number) => {
    if (index === 0) return true;
    return Boolean(progress[ALL_STAGES[index - 1].id]?.completed);
  };

  const totalCompleted = ALL_STAGES.filter((s) => progress[s.id]?.completed).length;
  const totalPercent = Math.round((totalCompleted / ALL_STAGES.length) * 100);
  const nextStageIndex = ALL_STAGES.findIndex(
    (_, idx) => isStageUnlocked(idx) && !progress[ALL_STAGES[idx].id]?.completed
  );
  const nextStage = nextStageIndex >= 0 ? ALL_STAGES[nextStageIndex] : ALL_STAGES[0];

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-4 py-6 sm:py-8 space-y-8">
      <section className="rpg-panel overflow-hidden rpg-starfield">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 80% 30%, rgba(245,201,107,0.16), transparent 55%)' }}
        />
        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 p-6 sm:p-8">
          <div className="space-y-3 max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c96b]/40 bg-[#f5c96b]/10 px-3 py-1 text-[11px] font-bold tracking-wide text-[#ffe298]">
              <Sparkles className="w-3.5 h-3.5" />
              Disusun untuk Newsem Aborneo • Go 1.22+
            </span>
            <h2 className="rpg-heading text-2xl sm:text-4xl leading-tight">
              Peta Petualangan Golang
            </h2>
            <div className="rounded-xl border-l-4 border-[#f5c96b] bg-[#0e1528]/85 px-4 py-3 text-sm text-[#e6dcc4] leading-relaxed shadow-inner">
              <span className="font-display font-bold text-[#f5c96b] mr-1">Gopher Penjaga:</span>
              "Selamat datang, pengelana! Taklukkan 4 wilayah dan 27 misi untuk menguasai seni backend Go. Setiap baris kode adalah langkah-menuju kemenangan."
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold text-[#b8c4df] mb-1.5">
                <span className="flex items-center gap-1.5"><Flag className="w-3.5 h-3.5 text-[#f5c96b]" /> Progres Ekspedisi</span>
                <span className="font-mono text-[#ffe298]">{totalCompleted}/{ALL_STAGES.length} Bab ({totalPercent}%)</span>
              </div>
              <div className="h-3 rounded-full border-2 border-[#3a486e] bg-[#0c1223] p-0.5 overflow-hidden shadow-inner">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#34d399] via-[#f5c96b] to-[#fb923c] transition-all duration-500"
                  style={{ width: `${totalPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 w-full lg:w-auto shrink-0">
            <Gopher3D size={156} mood="idle" onInteract={() => playSfx('star')} />
            <button
              onClick={() => {
                playSfx('unlock');
                onSelectStage(nextStage);
              }}
              className="rpg-btn rpg-btn-gold px-5 py-3 text-sm w-full lg:w-64"
            >
              <Compass className="w-5 h-5" />
              <span className="text-left leading-tight">
                <span className="block text-[10px] rpg-ribbon opacity-75">Lanjutkan Petualangan</span>
                <span className="block text-sm font-extrabold">Bab {nextStage.chapter}: {nextStage.title}</span>
              </span>
              <ArrowRight className="w-5 h-5 ml-auto" />
            </button>
          </div>
        </div>
      </section>

      {WORLDS.map((world) => {
        const worldStages = ALL_STAGES.filter((s) => s.worldId === world.id);
        const completedCount = worldStages.filter((s) => progress[s.id]?.completed).length;
        const biome = BIOMES[world.id] ?? BIOMES[1];
        const rows = Math.ceil(worldStages.length / 3);
        const canvasHeight = rows * 190 + 40;

        const coords = worldStages.map((_, i) => {
          const row = Math.floor(i / 3);
          const col = row % 2 === 0 ? i % 3 : 2 - (i % 3);
          return { x: 150 + col * 300, y: 110 + row * 190 };
        });

        return (
          <section
            key={world.id}
            className="rpg-panel overflow-hidden"
            style={{
              borderColor: `${biome.rim}88`,
              boxShadow: `0 6px 0 rgba(7,11,22,0.8), 0 0 34px ${biome.glow}`,
            }}
          >
            <div
              className="relative overflow-hidden px-5 sm:px-7 py-5 border-b-2 rpg-starfield"
              style={{
                borderColor: `${biome.rim}55`,
                background: `linear-gradient(135deg, ${biome.skyFrom}, ${biome.skyTo})`,
              }}
            >
              <BiomeScene worldId={world.id} />
              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span
                    className="rpg-ribbon inline-block text-[10px] px-2.5 py-0.5 rounded-md border mb-2"
                    style={{
                      color: biome.accent,
                      borderColor: `${biome.rim}77`,
                      background: 'rgba(11,16,32,0.7)',
                    }}
                  >
                    World {world.id} • {biome.region} • {world.badgeName}
                  </span>
                  <h3 className="rpg-heading text-xl sm:text-2xl">{world.title}</h3>
                  <p className="text-xs sm:text-sm text-[#cdd7eb] mt-1">{world.subtitle}</p>
                </div>
                <div className="rounded-xl border-2 bg-[#0b1020]/80 px-3 py-2 text-xs font-bold text-[#e6dcc4] shadow" style={{ borderColor: `${biome.rim}77` }}>
                  DITAKLUKKAN{' '}
                  <span className="font-mono text-sm" style={{ color: biome.accent }}>
                    {completedCount}/{worldStages.length}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative px-4 sm:px-6 py-6" style={{ background: 'linear-gradient(180deg, #121a30, #0d1324)' }}>
              <div className="absolute inset-0 rpg-starfield opacity-40 pointer-events-none" />

              <div className="relative hidden md:block" style={{ height: `${canvasHeight}px` }}>
                <svg
                  viewBox={`0 0 900 ${canvasHeight}`}
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full pointer-events-none"
                >
                  {coords.slice(1).map((to, idx) => {
                    const from = coords[idx];
                    const sameRow = Math.floor(idx / 3) === Math.floor((idx + 1) / 3);
                    const bulge = from.x > 450 ? 130 : -130;
                    const d = sameRow
                      ? `M ${from.x} ${from.y} C ${(from.x + to.x) / 2} ${from.y - 24}, ${(from.x + to.x) / 2} ${to.y + 24}, ${to.x} ${to.y}`
                      : `M ${from.x} ${from.y} C ${from.x + bulge} ${from.y + 65}, ${to.x + bulge} ${to.y - 65}, ${to.x} ${to.y}`;
                    const unlocked = isStageUnlocked(ALL_STAGES.findIndex((s) => s.id === worldStages[idx + 1].id));
                    const prevDone = Boolean(progress[worldStages[idx].id]?.completed);
                    return (
                      <g key={worldStages[idx + 1].id}>
                        <path d={d} fill="none" stroke="#0a0f1f" strokeWidth="16" strokeLinecap="round" />
                        <path
                          d={d}
                          fill="none"
                          stroke={prevDone ? '#f5c96b' : unlocked ? `${biome.rim}99` : '#33415f'}
                          strokeWidth={prevDone ? 6 : 4}
                          strokeLinecap="round"
                          strokeDasharray={prevDone ? undefined : '10 10'}
                          opacity={prevDone ? 0.95 : 0.7}
                        />
                      </g>
                    );
                  })}
                </svg>

                {worldStages.map((stage, i) => {
                  const globalIdx = ALL_STAGES.findIndex((s) => s.id === stage.id);
                  const stProg = progress[stage.id];
                  return (
                    <div
                      key={stage.id}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex justify-center"
                      style={{
                        left: `${(coords[i].x / 900) * 100}%`,
                        top: `${(coords[i].y / canvasHeight) * 100}%`,
                      }}
                    >
                      <StageNode
                        stage={stage}
                        unlocked={isStageUnlocked(globalIdx)}
                        completed={Boolean(stProg?.completed)}
                        stars={stProg?.stars ?? 0}
                        isNext={globalIdx === nextStageIndex}
                        biome={biome}
                        onSelect={() => onSelectStage(stage)}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="relative flex flex-col items-center gap-6 md:hidden">
                {worldStages.map((stage, i) => {
                  const globalIdx = ALL_STAGES.findIndex((s) => s.id === stage.id);
                  const stProg = progress[stage.id];
                  return (
                    <React.Fragment key={stage.id}>
                      <StageNode
                        stage={stage}
                        unlocked={isStageUnlocked(globalIdx)}
                        completed={Boolean(stProg?.completed)}
                        stars={stProg?.stars ?? 0}
                        isNext={globalIdx === nextStageIndex}
                        biome={biome}
                        onSelect={() => onSelectStage(stage)}
                      />
                      {i < worldStages.length - 1 && (
                        <div
                          className="w-1 h-6 rounded-full"
                          style={{
                            background: progress[stage.id]?.completed
                              ? '#f5c96b'
                              : `repeating-linear-gradient(to bottom, ${biome.rim}88 0 6px, transparent 6px 12px)`,
                          }}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
