import { useState } from "react";
import type { Phase, QAResponse, ProcessSpec } from "./types";
import { PhaseIndicator } from "./components/PhaseIndicator";
import { IntroScreen } from "./components/IntroScreen";
import { GatherPhase } from "./components/GatherPhase";
import { DecomposePhase } from "./components/DecomposePhase";
import { SpecPhase } from "./components/SpecPhase";
import { BuildPhase } from "./components/BuildPhase";

function App() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [responses, setResponses] = useState<QAResponse[]>([]);
  const [spec, setSpec] = useState<ProcessSpec | null>(null);

  return (
    <div className="min-h-screen bg-surface-0 font-sans antialiased">
      <PhaseIndicator currentPhase={phase} />

      {phase === "intro" && <IntroScreen onStart={() => setPhase("gather")} />}

      {phase === "gather" && (
        <GatherPhase
          onComplete={(r) => {
            setResponses(r);
            setPhase("decompose");
          }}
        />
      )}

      {phase === "decompose" && (
        <DecomposePhase
          _responses={responses}
          onComplete={(s) => {
            setSpec(s);
            setPhase("spec");
          }}
        />
      )}

      {phase === "spec" && spec && (
        <SpecPhase spec={spec} onComplete={() => setPhase("build")} />
      )}

      {phase === "build" && spec && <BuildPhase spec={spec} />}
    </div>
  );
}

export default App;
