import React, { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { go } from '@codemirror/lang-go';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  CheckCircle,
  Lightbulb,
  RotateCcw,
  Terminal,
  Star,
  Sparkles,
  AlertTriangle,
  Swords,
  Coins,
  BookOpen,
  ScrollText,
  ShieldAlert,
  Trophy,
  Compass,
} from 'lucide-react';
import { Stage } from '../../types/game';
import { useGameStore } from '../../store/useGameStore';
import { runGoCode, reviewGoCodeWithAI, RunResult } from '../../services/goRunner';
import { SimulationPlayer } from '../simulation/SimulationPlayer';
import { questEditorExtensions } from './editorTheme';
import { playSfx } from '../../services/sound';
import { useTilt } from '../../hooks/useTilt';
import { Gopher3D } from '../three/Gopher3D';

interface CodingArenaProps {
  stage: Stage;
  onBack: () => void;
  onNextStage?: () => void;
}

const CONFETTI = [
  { left: '8%', delay: '0s', color: '#f5c96b' },
  { left: '18%', delay: '0.35s', color: '#6ee7b7' },
  { left: '29%', delay: '0.15s', color: '#67e8f9' },
  { left: '41%', delay: '0.5s', color: '#fb923c' },
  { left: '55%', delay: '0.2s', color: '#f5c96b' },
  { left: '66%', delay: '0.6s', color: '#c4b5fd' },
  { left: '78%', delay: '0.1s', color: '#6ee7b7' },
  { left: '89%', delay: '0.45s', color: '#f5c96b' },
];

export const CodingArena: React.FC<CodingArenaProps> = ({ stage, onBack, onNextStage }) => {
  const { progress, unlockedHints, saveCode, incrementAttempt, buyHint, completeStage } =
    useGameStore();

  const [code, setCode] = useState(progress[stage.id]?.savedCode ?? '');
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [submitMessage, setSubmitMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [showVictory, setShowVictory] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const bannerTilt = useTilt(4);
  const editorTilt = useTilt(3);

  const hintUnlocked = unlockedHints.includes(stage.id);

  useEffect(() => {
    setCode(progress[stage.id]?.savedCode ?? '');
    setRunResult(null);
    setSubmitMessage(null);
    setShowVictory(false);
  }, [stage.id]);

  useEffect(() => {
    if (!showVictory) return;
    playSfx('success');
    [0, 1, 2].forEach((i) => {
      window.setTimeout(() => playSfx('star'), 450 + i * 260);
    });
  }, [showVictory]);

  const handleCodeChange = (val: string) => {
    setCode(val);
    saveCode(stage.id, val);
  };

  const handleRun = async () => {
    playSfx('run');
    setIsRunning(true);
    setSubmitMessage(null);
    const res = await runGoCode(code);
    setRunResult(res);
    setIsRunning(false);
    if (res.error) playSfx('error');
  };

  const handleSubmit = async () => {
    playSfx('run');
    setIsRunning(true);
    setSubmitMessage(null);
    incrementAttempt(stage.id);

    const res = await runGoCode(code);
    setRunResult(res);
    setIsRunning(false);

    if (!res.success) {
      playSfx('error');
      setSubmitMessage({ ok: false, text: 'Kode masih memiliki error. Perbaiki dulu ya!' });
      return;
    }

    const aiReview = await reviewGoCodeWithAI({
      code,
      prompt: stage.exercisePrompt,
      output: res.output,
      error: res.error,
    });

    if (aiReview.usedAi) {
      if (!aiReview.passed) {
        playSfx('error');
        setSubmitMessage({ ok: false, text: `🤖 AI Mentor: ${aiReview.feedback}` });
        return;
      }
      setSubmitMessage({ ok: true, text: `🤖 AI Mentor: ${aiReview.feedback}` });
    } else {
      if (stage.validationRules?.mustContain) {
        for (const token of stage.validationRules.mustContain) {
          if (!code.includes(token)) {
            playSfx('error');
            setSubmitMessage({
              ok: false,
              text: `Validasi gagal: ${stage.validationRules.description} (kurang "${token}")`,
            });
            return;
          }
        }
      }

      if (stage.expectedOutputIncludes && !res.isOfflineFallback) {
        for (const expected of stage.expectedOutputIncludes) {
          if (!res.output.includes(expected)) {
            playSfx('error');
            setSubmitMessage({
              ok: false,
              text: `Output belum sesuai. Pastikan output mengandung "${expected}".`,
            });
            return;
          }
        }
      }
    }

    const attempts = (progress[stage.id]?.attempts ?? 0) + 1;
    const stars = hintUnlocked ? 2 : attempts > 2 ? 2 : 3;
    setEarnedStars(stars);
    completeStage(stage.id, stage.xpReward, stage.coinReward, stars, code);
    setShowVictory(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-4 py-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => {
            playSfx('click');
            onBack();
          }}
          className="rpg-btn rpg-btn-stone px-3.5 py-2 text-xs"
        >
          <ArrowLeft className="w-4 h-4 text-[#f5c96b]" />
          <span>Kembali ke Peta</span>
        </button>
        <div className="flex flex-wrap items-center gap-2">
          {stage.isBoss && (
            <span className="rpg-ribbon text-[10px] px-2.5 py-1 rounded-lg border border-[#f5c96b]/70 bg-[#7f1d1d] text-[#fde68a] shadow">
              ⚔ BOSS QUEST
            </span>
          )}
          <span className="rounded-lg border border-[#3a486e] bg-[#11182c] px-3 py-1.5 text-xs font-mono font-bold text-[#f5c96b]">
            BAB {stage.chapter}
          </span>
          <span className="rounded-lg border border-[#6b5a2a] bg-[#2f2a18] px-3 py-1.5 text-xs font-mono font-bold text-[#ffe298]">
            +{stage.xpReward} XP
          </span>
          <span className="rounded-lg border border-[#c78b34]/60 bg-[#3c2c14] px-3 py-1.5 text-xs font-mono font-bold text-[#ffe298]">
            🪙 {stage.coinReward}
          </span>
        </div>
      </div>

      <motion.div
        onMouseMove={bannerTilt.onMouseMove}
        onMouseLeave={bannerTilt.onMouseLeave}
        style={{ rotateX: bannerTilt.rotateX, rotateY: bannerTilt.rotateY, transformPerspective: 1100 }}
        className="rpg-panel overflow-hidden px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3"
      >
        <div>
          <div className="rpg-ribbon text-[10px] text-[#f5c96b]/85 mb-1 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" /> QUEST LOG • WILAYAH {stage.worldId}
          </div>
          <h2 className="rpg-heading text-xl sm:text-2xl">{stage.title}</h2>
          <p className="text-xs text-[#a9b6d4] mt-0.5">{stage.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#e6dcc4] rounded-xl border border-[#3a486e] bg-[#0e1528] px-3 py-2">
          <ShieldAlert className="w-4 h-4 text-[#f5c96b] shrink-0" />
          <span>Selesaikan misi untuk membuka bab berikutnya</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-4 lg:max-h-[calc(100vh-210px)] lg:overflow-y-auto pr-1">
          <section className="rpg-panel p-4 space-y-3.5">
            <div className="flex items-center gap-2 rpg-ribbon text-[11px] text-[#f5c96b] border-b border-[#3a486e]/80 pb-2">
              <BookOpen className="w-4 h-4" />
              <span>Kitab Pengetahuan</span>
            </div>

            <div className="flex items-start gap-3 rounded-xl border-l-4 border-[#f5c96b] bg-[#0e1528]/90 p-3 shadow-inner">
              <img src="/gopher-icon.svg" alt="Gopher Penjaga" className="w-10 h-10 shrink-0 animate-rpg-float" />
              <div>
                <div className="rpg-ribbon text-[10px] text-[#f5c96b] mb-0.5">Gopher Penjaga</div>
                <p className="text-xs text-[#eee4cd] leading-relaxed">{stage.storyBrief}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs sm:text-[13px] text-[#d6deef] leading-relaxed">
              {stage.material.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="rounded-xl border border-[#c78b34]/50 bg-gradient-to-r from-[#3b2c14]/70 to-[#1d190f]/80 p-3 text-xs text-[#ffe298]">
              <span className="rpg-ribbon text-[10px] mr-1">Inti Materi:</span>
              {stage.keyTakeaway}
            </div>

            <div>
              <div className="text-[10px] rpg-ribbon text-[#b8c4df] mb-1.5">
                Contoh Mantra (ketik sendiri di editor →)
              </div>
              <pre className="rpg-panel-deep p-3 font-mono text-xs text-[#67e8f9] overflow-x-auto leading-relaxed">
                {stage.starterCode}
              </pre>
            </div>
          </section>

          <SimulationPlayer type={stage.simulationType} steps={stage.simulationSteps} />

          <section className="rpg-panel p-4" style={{ borderColor: 'rgba(110,231,183,0.55)' }}>
            <div className="flex items-center gap-2 rpg-ribbon text-[11px] text-[#6ee7b7] border-b border-[#3a486e]/80 pb-2 mb-3">
              <ScrollText className="w-4 h-4" />
              <span>Misi Latihan</span>
            </div>
            <p className="text-xs sm:text-[13px] text-[#eee4cd] leading-relaxed mb-3">
              {stage.exercisePrompt}
            </p>
            {hintUnlocked ? (
              <div className="rounded-xl border border-[#f5c96b]/45 bg-[#3b2c14]/60 p-3 text-xs text-[#ffe298]">
                <span className="font-bold">💡 Petunjuk Terbuka:</span> {stage.solutionHint}
              </div>
            ) : (
              <button
                onClick={() => {
                  if (!buyHint(stage.id, 20)) {
                    playSfx('error');
                    alert('Koin tidak cukup! Butuh 20 koin.');
                  } else {
                    playSfx('unlock');
                  }
                }}
                className="rpg-btn rpg-btn-gold px-3.5 py-2 text-xs"
              >
                <Lightbulb className="w-4 h-4" />
                <span>Buka Petunjuk (20 Koin)</span>
              </button>
            )}
          </section>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-3">
          <section className="rpg-panel overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b-2 border-[#3a486e] bg-gradient-to-b from-[#1c2745] to-[#121a30]">
              <div className="flex items-center gap-2">
                <span className="flex gap-1.5 mr-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f87171]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f5c96b]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6ee7b7]" />
                </span>
                <span className="text-xs font-mono font-bold text-[#ffe298]">main.go</span>
                <span className="text-[10px] rpg-ribbon text-[#8594b8] hidden sm:inline">• Forge Kode</span>
              </div>
              <button
                onClick={() => {
                  playSfx('click');
                  handleCodeChange('');
                }}
                className="flex items-center gap-1 text-[11px] font-bold text-[#a9b6d4] hover:text-[#f5c96b] transition"
                title="Kosongkan Editor"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Kosongkan</span>
              </button>
            </div>
            <CodeMirror
              value={code}
              height="340px"
              extensions={[go(), ...questEditorExtensions]}
              onChange={handleCodeChange}
              className="text-sm"
            />
          </section>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="rpg-btn rpg-btn-stone px-4 py-2.5 text-sm"
            >
              <Play className="w-4 h-4 text-[#67e8f9] fill-current" />
              <span>{isRunning ? 'Menjalankan...' : 'Uji Kode'}</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={isRunning}
              className="rpg-btn rpg-btn-gold px-5 py-2.5 text-sm flex-1 sm:flex-none"
            >
              <Swords className="w-4 h-4" />
              <span>Selesaikan Misi</span>
            </button>
          </div>

          {submitMessage && (
            <div
              className={`rounded-xl border-2 p-3 text-xs font-semibold flex items-center gap-2 ${
                submitMessage.ok
                  ? 'border-[#6ee7b7]/60 bg-[#0f3a32]/80 text-[#bbf7d0]'
                  : 'border-rose-500/60 bg-[#3b1620]/80 text-[#fecdd3]'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{submitMessage.text}</span>
            </div>
          )}

          <section className="rpg-panel-deep p-4 min-h-[140px]">
            <div className="flex items-center gap-2 text-xs rpg-ribbon text-[#f5c96b] mb-2">
              <Terminal className="w-4 h-4" />
              <span>Log Eksekusi</span>
              {runResult?.isOfflineFallback && (
                <span className="ml-auto text-[10px] rpg-ribbon bg-[#c78b34]/20 text-[#ffe298] border border-[#c78b34]/50 px-2 py-0.5 rounded">
                  Mode Offline
                </span>
              )}
            </div>
            {runResult ? (
              <pre
                className={`font-mono text-xs whitespace-pre-wrap leading-relaxed ${
                  runResult.error ? 'text-[#fda4af]' : 'text-[#6ee7b7]'
                }`}
              >
                {runResult.error ? runResult.error : runResult.output}
              </pre>
            ) : (
              <p className="text-xs font-mono text-[#6c7ca3]">
                Klik "Uji Kode" untuk melihat hasil eksekusi program Go Anda...
              </p>
            )}
          </section>
        </div>
      </div>

      <AnimatePresence>
        {showVictory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#070b16]/90 backdrop-blur-sm flex items-center justify-center p-4 overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {CONFETTI.map((piece) => (
                <span
                  key={piece.left}
                  className="rpg-confetti absolute top-[-20px] w-2.5 h-4 rounded-sm"
                  style={{
                    left: piece.left,
                    backgroundColor: piece.color,
                    animationDelay: piece.delay,
                  }}
                />
              ))}
            </div>
            <motion.div
              initial={{ scale: 0.82, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              className="rpg-panel w-full max-w-md p-7 text-center overflow-hidden"
              style={{ borderColor: '#f5c96b', boxShadow: '0 0 60px rgba(245,201,107,0.3), 0 8px 0 rgba(7,11,22,0.9)' }}
            >
              <div className="rpg-ribbon text-xs text-[#f5c96b] mb-2 flex items-center justify-center gap-1.5">
                <Trophy className="w-4 h-4" /> STAGE CLEAR
              </div>
              <div className="flex justify-center mb-1">
                <Gopher3D size={150} mood="victory" onInteract={() => playSfx('star')} />
              </div>
              <h3 className="rpg-heading text-2xl mb-1">Misi Selesai!</h3>
              <p className="text-xs text-[#a9b6d4] mb-5">{stage.title}</p>

              <div className="flex justify-center gap-3 mb-5">
                {[1, 2, 3].map((n) => (
                  <motion.div
                    key={n}
                    initial={{ scale: 0, rotate: -40 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.35 + n * 0.18, type: 'spring', stiffness: 220 }}
                  >
                    <Star
                      className={`w-9 h-9 ${
                        n <= earnedStars
                          ? 'text-[#f5c96b] fill-[#f5c96b] drop-shadow-[0_0_10px_rgba(245,201,107,0.7)]'
                          : 'text-[#3a486e]'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center gap-3 mb-6 text-sm font-extrabold">
                <div className="rounded-xl border-2 border-[#6ee7b7]/50 bg-[#0f3a32]/70 px-4 py-2 text-[#a7f3d0] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> +{stage.xpReward} XP
                </div>
                <div className="rounded-xl border-2 border-[#c78b34]/60 bg-[#3c2c14]/70 px-4 py-2 text-[#ffe298] flex items-center gap-1.5">
                  <Coins className="w-4 h-4" /> +{stage.coinReward} Koin
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    playSfx('click');
                    onBack();
                  }}
                  className="rpg-btn rpg-btn-stone flex-1 py-2.5 text-sm"
                >
                  Ke Peta
                </button>
                {onNextStage && (
                  <button
                    onClick={() => {
                      playSfx('unlock');
                      onNextStage();
                    }}
                    className="rpg-btn rpg-btn-gold flex-1 py-2.5 text-sm"
                  >
                    Stage Berikutnya →
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
