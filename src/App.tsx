import { useState } from 'react';
import { HeaderStats } from './components/game/HeaderStats';
import { WorldMap } from './components/game/WorldMap';
import { CodingArena } from './components/game/CodingArena';
import { ALL_STAGES } from './data/allStages';
import { Stage } from './types/game';

export function App() {
  const [activeStage, setActiveStage] = useState<Stage | null>(null);

  const handleNextStage = () => {
    if (!activeStage) return;
    const idx = ALL_STAGES.findIndex((s) => s.id === activeStage.id);
    if (idx >= 0 && idx < ALL_STAGES.length - 1) {
      setActiveStage(ALL_STAGES[idx + 1]);
    } else {
      setActiveStage(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <HeaderStats />
      <main>
        {activeStage ? (
          <CodingArena
            stage={activeStage}
            onBack={() => setActiveStage(null)}
            onNextStage={
              ALL_STAGES.findIndex((s) => s.id === activeStage.id) < ALL_STAGES.length - 1
                ? handleNextStage
                : undefined
            }
          />
        ) : (
          <WorldMap onSelectStage={setActiveStage} />
        )}
      </main>
    </div>
  );
}

export default App;
