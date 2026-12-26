import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StageProgress } from '../types/game';

interface GameState {
  xp: number;
  coins: number;
  streak: number;
  lastActiveDate: string;
  progress: Record<string, StageProgress>;
  unlockedHints: string[];
  completeStage: (stageId: string, xpReward: number, coinReward: number, stars: number, code: string) => void;
  saveCode: (stageId: string, code: string) => void;
  incrementAttempt: (stageId: string) => void;
  buyHint: (stageId: string, cost?: number) => boolean;
  resetProgress: () => void;
}

export const getLevelFromXp = (xp: number) => Math.floor(xp / 150) + 1;

export const getRankTitle = (level: number) => {
  if (level >= 15) return 'Grandmaster Gopher';
  if (level >= 10) return 'Concurrency Architect';
  if (level >= 6) return 'Backend Knight';
  if (level >= 3) return 'Code Explorer';
  return 'Gopher Apprentice';
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      xp: 0,
      coins: 50,
      streak: 1,
      lastActiveDate: new Date().toISOString().slice(0, 10),
      progress: {},
      unlockedHints: [],

      completeStage: (stageId, xpReward, coinReward, stars, code) => {
        const state = get();
        const today = new Date().toISOString().slice(0, 10);
        const existing = state.progress[stageId];
        const isFirstTime = !existing?.completed;

        let newStreak = state.streak;
        if (state.lastActiveDate !== today) {
          const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
          newStreak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
        }

        set({
          xp: state.xp + (isFirstTime ? xpReward : Math.floor(xpReward * 0.2)),
          coins: state.coins + (isFirstTime ? coinReward : 5),
          streak: newStreak,
          lastActiveDate: today,
          progress: {
            ...state.progress,
            [stageId]: {
              completed: true,
              stars: Math.max(existing?.stars ?? 0, stars),
              savedCode: code,
              attempts: (existing?.attempts ?? 0) + 1,
            },
          },
        });
      },

      saveCode: (stageId, code) => {
        const state = get();
        const existing = state.progress[stageId] ?? {
          completed: false,
          stars: 0,
          savedCode: code,
          attempts: 0,
        };
        set({
          progress: {
            ...state.progress,
            [stageId]: { ...existing, savedCode: code },
          },
        });
      },

      incrementAttempt: (stageId) => {
        const state = get();
        const existing = state.progress[stageId] ?? {
          completed: false,
          stars: 0,
          savedCode: '',
          attempts: 0,
        };
        set({
          progress: {
            ...state.progress,
            [stageId]: { ...existing, attempts: existing.attempts + 1 },
          },
        });
      },

      buyHint: (stageId, cost = 20) => {
        const state = get();
        if (state.unlockedHints.includes(stageId)) return true;
        if (state.coins < cost) return false;
        set({
          coins: state.coins - cost,
          unlockedHints: [...state.unlockedHints, stageId],
        });
        return true;
      },

      resetProgress: () =>
        set({
          xp: 0,
          coins: 50,
          streak: 1,
          lastActiveDate: new Date().toISOString().slice(0, 10),
          progress: {},
          unlockedHints: [],
        }),
    }),
    {
      name: 'gopher-quest-storage',
    }
  )
);
