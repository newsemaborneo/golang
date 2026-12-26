import React, { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { go } from '@codemirror/lang-go';
import { oneDark } from '@codemirror/theme-one-dark';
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
} from 'lucide-react';
import { Stage } from '../../types/game';
import { useGameStore } from '../../store/useGameStore';
import { runGoCode, reviewGoCodeWithAI, RunResult } from '../../services/goRunner';
import { SimulationPlayer } from '../simulation/SimulationPlayer';

interface CodingArenaProps {
  stage: Stage;
  onBack: () => void;
  onNextStage?: () => void;
}

export const CodingArena: React.FC<CodingArenaProps> = ({ stage, onBack, onNextStage }) => {
  const { progress, unlockedHints, saveCode, incrementAttempt, buyHint, completeStage } =
    useGameStore();

  const saved = progress[stage.id]?.savedCode;
  const [code, setCode] = useState(saved ?? '');
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [submitMessage, setSubmitMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [showVictory, setShowVictory] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);

  const hintUnlocked = unlockedHints.includes(stage.id);

  useEffect(() => {
    setCode(progress[stage.id]?.savedCode ?? '');
    setRunResult(null);
    setSubmitMessage(null);
    setShowVictory(false);
  }, [stage.id]);

  const handleCodeChange = (val: string) => {
    setCode(val);
    saveCode(stage.id, val);
  };

  const handleRun = async () => {
    setIsRunning(true);
    setSubmitMessage(null);
    const res = await runGoCode(code);
    setRunResult(res);
    setIsRunning(false);
  };

  const handleSubmit = async () => {
    setIsRunning(true);
    setSubmitMessage(null);
    incrementAttempt(stage.id);

    const res = await runGoCode(code);
    setRunResult(res);
    setIsRunning(false);

    if (!res.success) {
      setSubmitMessage({ ok: false, text: 'Kode masih memiliki error. Perbaiki dulu ya!' });
      return;
    }

    // Coba cek dengan AI Mentor terlebih dahulu
    const aiReview = await reviewGoCodeWithAI({
      code,
      prompt: stage.exercisePrompt,
      output: res.output,
      error: res.error,
    });

    if (aiReview.usedAi) {
      if (!aiReview.passed) {
        setSubmitMessage({ ok: false, text: `🤖 AI Mentor: ${aiReview.feedback}` });
        return;
      }
      setSubmitMessage({ ok: true, text: `🤖 AI Mentor: ${aiReview.feedback}` });
    } else {
      // Fallback validasi aturan dasar jika Gemini API key belum diatur
      if (stage.validationRules?.mustContain) {
        for (const token of stage.validationRules.mustContain) {
          if (!code.includes(token)) {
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
    <div className="mx-auto max-w-7xl px-4 py-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-cyan-400 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Peta</span>
        </button>
        <div className="text-xs font-mono text-slate-400">
          Bab {stage.chapter} • +{stage.xpReward} XP
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Panel: Story, Material & Simulation */}
        <div className="lg:col-span-5 space-y-4 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto pr-1">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-lg font-bold text-white mb-1">{stage.title}</h2>
            <p className="text-xs text-cyan-400 mb-3">{stage.subtitle}</p>
            <div className="rounded-xl bg-cyan-950/30 border border-cyan-500/20 p-3 text-xs text-cyan-100 leading-relaxed mb-3">
              🐹 {stage.storyBrief}
            </div>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {stage.material.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-3 rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200">
              <span className="font-bold">Inti Materi:</span> {stage.keyTakeaway}
            </div>
            <div className="mt-3">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Contoh Kode (Ketik sendiri di editor →)
              </div>
              <pre className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-cyan-200 overflow-x-auto leading-relaxed">
                {stage.starterCode}
              </pre>
            </div>
          </div>

          <SimulationPlayer type={stage.simulationType} steps={stage.simulationSteps} />

          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
              Misi Latihan
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-3">
              {stage.exercisePrompt}
            </p>
            {hintUnlocked ? (
              <div className="rounded-xl bg-slate-900 border border-amber-500/30 p-3 text-xs text-amber-200">
                💡 <span className="font-semibold">Hint:</span> {stage.solutionHint}
              </div>
            ) : (
              <button
                onClick={() => {
                  if (!buyHint(stage.id, 20)) {
                    alert('Koin tidak cukup! Butuh 20 koin.');
                  }
                }}
                className="flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-lg transition"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Buka Hint (20 Koin)</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Panel: Code Editor & Terminal */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-800 bg-slate-950">
              <span className="text-xs font-mono text-slate-400">main.go</span>
              <button
                onClick={() => handleCodeChange('')}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Kosongkan Editor</span>
              </button>
            </div>
            <CodeMirror
              value={code}
              height="340px"
              theme={oneDark}
              extensions={[go()]}
              onChange={handleCodeChange}
              className="text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="flex items-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 px-4 py-2.5 text-sm font-semibold text-white transition disabled:opacity-50"
            >
              <Play className="w-4 h-4 text-cyan-400" />
              <span>{isRunning ? 'Menjalankan...' : 'Run Kode'}</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={isRunning}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition disabled:opacity-50"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Submit Misi</span>
            </button>
          </div>

          {submitMessage && (
            <div
              className={`rounded-xl border p-3 text-xs flex items-center gap-2 ${
                submitMessage.ok
                  ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
              }`}
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{submitMessage.text}</span>
            </div>
          )}

          {/* Terminal Output */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 min-h-[130px]">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>Terminal Output</span>
              {runResult?.isOfflineFallback && (
                <span className="ml-auto text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded">
                  Mode Offline
                </span>
              )}
            </div>
            {runResult ? (
              <pre
                className={`font-mono text-xs whitespace-pre-wrap ${
                  runResult.error ? 'text-rose-400' : 'text-emerald-300'
                }`}
              >
                {runResult.error ? runResult.error : runResult.output}
              </pre>
            ) : (
              <p className="text-xs font-mono text-slate-600">
                Klik "Run Kode" untuk melihat hasil eksekusi program Go Anda...
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Victory Modal */}
      <AnimatePresence>
        {showVictory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-md rounded-3xl border border-cyan-500/40 bg-slate-900 p-6 text-center shadow-2xl"
            >
              <div className="text-4xl mb-2">🎉</div>
              <h3 className="text-xl font-extrabold text-white mb-1">Misi Selesai!</h3>
              <p className="text-xs text-slate-400 mb-3">{stage.title}</p>

              {submitMessage?.ok && (
                <div className="mb-4 rounded-xl bg-cyan-950/50 border border-cyan-500/30 p-3 text-xs text-cyan-100 text-left leading-relaxed">
                  {submitMessage.text}
                </div>
              )}

              <div className="flex justify-center gap-2 mb-5">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-8 h-8 ${
                      n <= earnedStars ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>

              <div className="flex justify-center gap-4 mb-6 text-sm font-bold">
                <div className="rounded-xl bg-slate-800 px-4 py-2 text-cyan-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> +{stage.xpReward} XP
                </div>
                <div className="rounded-xl bg-slate-800 px-4 py-2 text-amber-300">
                  🪙 +{stage.coinReward} Koin
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onBack}
                  className="flex-1 rounded-xl bg-slate-800 hover:bg-slate-700 py-2.5 text-sm font-semibold text-white transition"
                >
                  Ke Peta
                </button>
                {onNextStage && (
                  <button
                    onClick={onNextStage}
                    className="flex-1 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 text-sm font-bold text-white transition"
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
