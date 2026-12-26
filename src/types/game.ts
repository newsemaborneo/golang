export type SimulationType =
  | 'hello-compile'
  | 'memory-box'
  | 'operator-flow'
  | 'branch-gate'
  | 'loop-track'
  | 'function-machine'
  | 'slice-memory'
  | 'map-dictionary'
  | 'rune-bytes'
  | 'pointer-arrow'
  | 'struct-blueprint'
  | 'interface-plug'
  | 'error-return'
  | 'package-tree'
  | 'generics-mold'
  | 'goroutine-channel'
  | 'json-file'
  | 'test-runner'
  | 'http-server'
  | 'architecture-layers';

export interface SimulationStep {
  label: string;
  explanation: string;
  highlightCode?: string;
  visualState: Record<string, unknown>;
}

export interface Stage {
  id: string;
  chapter: number;
  worldId: number;
  title: string;
  subtitle: string;
  xpReward: number;
  coinReward: number;
  isBoss?: boolean;
  storyBrief: string;
  material: string[];
  keyTakeaway: string;
  simulationType: SimulationType;
  simulationSteps: SimulationStep[];
  starterCode: string;
  solutionHint: string;
  exercisePrompt: string;
  expectedOutputIncludes?: string[];
  validationRules?: {
    mustContain?: string[];
    description: string;
  };
}

export interface World {
  id: number;
  title: string;
  subtitle: string;
  color: string;
  badgeName: string;
}

export interface StageProgress {
  completed: boolean;
  stars: number;
  savedCode: string;
  attempts: number;
}
