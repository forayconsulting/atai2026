import type { Phase } from "../types";

const phases: { key: Phase; label: string; number: string }[] = [
  { key: "gather", label: "Gather", number: "01" },
  { key: "decompose", label: "Decompose", number: "02" },
  { key: "spec", label: "Specify", number: "03" },
  { key: "build", label: "Build", number: "04" },
];

const phaseColors: Record<string, string> = {
  gather: "bg-phase-gather",
  decompose: "bg-phase-decompose",
  spec: "bg-phase-spec",
  build: "bg-phase-build",
};

const phaseTextColors: Record<string, string> = {
  gather: "text-phase-gather",
  decompose: "text-phase-decompose",
  spec: "text-phase-spec",
  build: "text-phase-build",
};

export function PhaseIndicator({ currentPhase }: { currentPhase: Phase }) {
  if (currentPhase === "intro") return null;

  const currentIndex = phases.findIndex((p) => p.key === currentPhase);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-surface-0/80 backdrop-blur-xl">
      <div className="mx-auto max-w-4xl px-6 py-4">
        <div className="flex items-center gap-1">
          {phases.map((phase, i) => {
            const isActive = phase.key === currentPhase;
            const isPast = i < currentIndex;

            return (
              <div key={phase.key} className="flex flex-1 items-center gap-1">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-xs font-semibold transition-colors duration-500 ${
                      isActive
                        ? phaseTextColors[phase.key]
                        : isPast
                          ? "text-text-secondary"
                          : "text-text-tertiary"
                    }`}
                  >
                    {phase.number}
                  </span>
                  <span
                    className={`text-sm font-medium tracking-wide transition-colors duration-500 ${
                      isActive
                        ? "text-text-primary"
                        : isPast
                          ? "text-text-secondary"
                          : "text-text-tertiary"
                    }`}
                  >
                    {phase.label}
                  </span>
                </div>
                {i < phases.length - 1 && (
                  <div className="mx-3 h-px flex-1 bg-border">
                    <div
                      className={`h-full transition-all duration-700 ${
                        isPast
                          ? `${phaseColors[phase.key]} w-full`
                          : isActive
                            ? `${phaseColors[phase.key]} w-1/2`
                            : "w-0"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
