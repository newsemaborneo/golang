import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, ChevronRight, ChevronLeft, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { SimulationStep, SimulationType } from '../../types/game';

interface SimulationPlayerProps {
  type: SimulationType;
  steps: SimulationStep[];
}

export const SimulationPlayer: React.FC<SimulationPlayerProps> = ({ type, steps }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    if (!audioEnabled || !text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.startsWith('id') && /google|natural|online|gadis|ardi/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('id')) ||
      voices.find((v) => /natural|google/i.test(v.name));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    utterance.lang = 'id-ID';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [type, steps]);

  useEffect(() => {
    const currentStep = steps[stepIndex];
    if (currentStep && audioEnabled && (isPlaying || stepIndex > 0)) {
      speak(`${currentStep.label}. ${currentStep.explanation}`);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [stepIndex, isPlaying, audioEnabled]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  if (!steps || steps.length === 0) return null;
  const current = steps[stepIndex];
  const vs = current.visualState || {};

  const renderVisual = () => {
    switch (type) {
      case 'memory-box': {
        const boxes = (vs.boxes as Array<{ name: string; type: string; value: string; active?: boolean }>) || [];
        return (
          <div className="flex flex-wrap gap-3 justify-center py-4">
            {boxes.map((b) => (
              <motion.div
                key={b.name}
                layout
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{
                  scale: b.active ? 1.06 : 1,
                  opacity: 1,
                  borderColor: b.active ? '#22d3ee' : '#334155',
                }}
                className="w-32 rounded-xl border-2 bg-slate-900/90 p-3 text-center shadow-lg"
              >
                <div className="text-xs font-mono text-cyan-400">{b.name}</div>
                <div className="text-[10px] text-slate-400 mb-2">{b.type}</div>
                <motion.div
                  key={b.value}
                  initial={{ y: -8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="rounded-lg bg-slate-800 py-1.5 px-2 font-mono text-sm font-bold text-amber-300"
                >
                  {b.value}
                </motion.div>
              </motion.div>
            ))}
          </div>
        );
      }

      case 'loop-track': {
        const items = (vs.items as number[]) || [1, 2, 3, 4, 5];
        const activeIdx = (vs.activeIdx as number) ?? 0;
        const condition = (vs.condition as string) || 'i <= 5';
        const passed = (vs.passed as boolean) ?? true;
        return (
          <div className="py-4 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-slate-400">Kondisi:</span>
              <span className={`px-2 py-0.5 rounded font-bold ${passed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                {condition} → {passed ? 'TRUE' : 'FALSE (Stop)'}
              </span>
            </div>
            <div className="flex gap-2">
              {items.map((item, idx) => (
                <motion.div
                  key={item}
                  animate={{
                    scale: idx === activeIdx ? 1.15 : 1,
                    backgroundColor: idx === activeIdx ? '#0891b2' : idx < activeIdx ? '#1e293b' : '#0f172a',
                  }}
                  className="w-11 h-11 rounded-xl border border-slate-700 flex items-center justify-center font-mono font-bold text-sm relative"
                >
                  {item}
                  {idx === activeIdx && (
                    <motion.span
                      layoutId="gopher-runner"
                      className="absolute -top-2 -right-2 text-xs bg-amber-400 text-slate-950 rounded-full w-5 h-5 flex items-center justify-center font-bold"
                    >
                      🐹
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        );
      }

      case 'pointer-arrow': {
        const addr = (vs.addr as string) || '0xc001';
        const val = (vs.val as string) || '10';
        const ptrActive = Boolean(vs.ptrActive);
        return (
          <div className="py-4 flex items-center justify-center gap-6">
            <div className="rounded-xl border-2 border-cyan-500/60 bg-slate-900 p-3 text-center w-28">
              <div className="text-xs font-mono text-cyan-300">p (*int)</div>
              <div className="text-[10px] text-slate-400 mb-1">Pointer</div>
              <div className="bg-slate-800 rounded py-1 font-mono text-xs text-emerald-300">
                {ptrActive ? addr : 'nil'}
              </div>
            </div>
            <motion.div
              animate={{ x: ptrActive ? [0, 6, 0] : 0, opacity: ptrActive ? 1 : 0.25 }}
              transition={{ repeat: ptrActive ? Infinity : 0, duration: 1.2 }}
              className="text-cyan-400 font-mono text-xl font-bold"
            >
              ───►
            </motion.div>
            <motion.div
              animate={{ scale: ptrActive ? 1.05 : 1, borderColor: ptrActive ? '#fbbf24' : '#334155' }}
              className="rounded-xl border-2 bg-slate-900 p-3 text-center w-28"
            >
              <div className="text-xs font-mono text-amber-300">x (int)</div>
              <div className="text-[10px] text-slate-400 mb-1">{addr}</div>
              <motion.div
                key={val}
                initial={{ scale: 1.3, color: '#34d399' }}
                animate={{ scale: 1, color: '#fde68a' }}
                className="bg-slate-800 rounded py-1 font-mono text-sm font-bold"
              >
                {val}
              </motion.div>
            </motion.div>
          </div>
        );
      }

      case 'goroutine-channel': {
        const packet = (vs.packet as string) || '';
        const stage = (vs.stage as string) || 'idle';
        return (
          <div className="py-4 flex items-center justify-center gap-3">
            <div className="rounded-xl border border-cyan-500/40 bg-slate-900 px-3 py-2 text-center">
              <div className="text-xs font-bold text-cyan-300">Goroutine 1</div>
              <div className="text-[10px] text-slate-400">Pengirim</div>
            </div>
            <div className="relative w-32 h-8 rounded-full bg-slate-800 border border-slate-600 flex items-center px-2 overflow-hidden">
              <span className="text-[10px] font-mono text-slate-500 mx-auto">chan</span>
              {packet && (
                <motion.div
                  initial={{ x: -40 }}
                  animate={{ x: stage === 'received' ? 50 : stage === 'in-channel' ? 5 : -35 }}
                  transition={{ type: 'spring', stiffness: 120 }}
                  className="absolute left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-xs font-mono font-bold px-2 py-0.5 rounded-full shadow"
                >
                  {packet}
                </motion.div>
              )}
            </div>
            <div className="rounded-xl border border-emerald-500/40 bg-slate-900 px-3 py-2 text-center">
              <div className="text-xs font-bold text-emerald-300">Goroutine 2</div>
              <div className="text-[10px] text-slate-400">Penerima</div>
            </div>
          </div>
        );
      }

      case 'architecture-layers': {
        const activeLayer = (vs.activeLayer as string) || 'handler';
        const layers = [
          { id: 'handler', name: 'Handler (HTTP)', desc: 'Terima Request & JSON' },
          { id: 'service', name: 'Service (Bisnis)', desc: 'Validasi & Aturan' },
          { id: 'repo', name: 'Repository (SQL)', desc: 'Query Database' },
        ];
        return (
          <div className="py-3 flex flex-col sm:flex-row items-center justify-center gap-2">
            {layers.map((l, idx) => (
              <React.Fragment key={l.id}>
                <motion.div
                  animate={{
                    scale: activeLayer === l.id ? 1.06 : 0.96,
                    borderColor: activeLayer === l.id ? '#22d3ee' : '#334155',
                  }}
                  className="rounded-xl border-2 bg-slate-900 px-3 py-2 text-center w-36"
                >
                  <div className="text-xs font-bold text-cyan-300">{l.name}</div>
                  <div className="text-[10px] text-slate-400">{l.desc}</div>
                </motion.div>
                {idx < layers.length - 1 && <span className="text-slate-500 font-bold">→</span>}
              </React.Fragment>
            ))}
          </div>
        );
      }

      default: {
        const nodes = (vs.nodes as string[]) || [current.label];
        return (
          <div className="py-4 flex flex-wrap items-center justify-center gap-2">
            {nodes.map((node, i) => (
              <React.Fragment key={i}>
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="rounded-xl border border-cyan-500/40 bg-slate-900 px-3.5 py-2 font-mono text-xs text-cyan-200 shadow"
                >
                  {node}
                </motion.div>
                {i < nodes.length - 1 && <span className="text-cyan-500 font-bold">→</span>}
              </React.Fragment>
            ))}
          </div>
        );
      }
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
          <Sparkles className="w-4 h-4" />
          <span>Simulasi Interaktif ({stepIndex + 1}/{steps.length})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              const next = !audioEnabled;
              setAudioEnabled(next);
              if (!next && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              } else if (next) {
                speak(`${current.label}. ${current.explanation}`);
              }
            }}
            className={`p-1.5 rounded-lg transition ${
              audioEnabled
                ? 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
            title={audioEnabled ? 'Matikan Audio Penjelasan' : 'Nyalakan Audio Penjelasan'}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
            disabled={stepIndex === 0}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 transition"
            title="Langkah Sebelumnya"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white transition"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
          </button>
          <button
            onClick={() => setStepIndex((s) => Math.min(steps.length - 1, s + 1))}
            disabled={stepIndex === steps.length - 1}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 transition"
            title="Langkah Berikutnya"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
            title="Reset Simulasi"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="min-h-[120px] rounded-xl bg-slate-950/80 border border-slate-800/80 flex flex-col justify-center px-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {renderVisual()}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-col gap-1.5">
        <div className="text-sm font-semibold text-slate-100">{current.label}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{current.explanation}</p>
        {current.highlightCode && (
          <pre className="mt-1 rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-xs text-amber-300 overflow-x-auto border border-slate-800">
            {current.highlightCode}
          </pre>
        )}
      </div>
    </div>
  );
};
