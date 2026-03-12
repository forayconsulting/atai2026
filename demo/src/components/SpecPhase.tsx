import { useState } from "react";
import type { ProcessSpec } from "../types";

export function SpecPhase({
  spec,
  onComplete,
}: {
  spec: ProcessSpec;
  onComplete: () => void;
}) {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="flex min-h-screen flex-col pt-20">
      <div className="mx-auto w-full max-w-3xl px-6 pb-32">
        {/* Phase header */}
        <div className="mb-8 pt-8">
          <div className="mb-2 font-mono text-xs font-semibold tracking-widest text-phase-spec uppercase">
            Phase 03 // Specify
          </div>
          <h2 className="text-2xl font-bold text-text-primary">
            Workflow Specifications
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Each cognitive phase has been converted into structured specs with
            ready-to-use prompts.
          </p>
        </div>

        {/* Spec cards with expandable prompts */}
        <div className="space-y-3">
          {spec.phases.map((phase, i) => (
            <div
              key={phase.name}
              className="rounded-xl border border-border bg-surface-1 transition-all"
            >
              {/* Header - always visible */}
              <button
                onClick={() =>
                  setExpandedPhase(expandedPhase === i ? null : i)
                }
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-phase-spec">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary">
                      {phase.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-text-secondary">
                      {phase.inputs.length} inputs / {phase.outputs.length}{" "}
                      outputs
                    </p>
                  </div>
                </div>
                <svg
                  className={`h-4 w-4 text-text-tertiary transition-transform ${expandedPhase === i ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>

              {/* Expanded content */}
              {expandedPhase === i && (
                <div className="border-t border-border px-5 pb-5 pt-4">
                  <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                    {phase.description}
                  </p>

                  {/* I/O grid */}
                  <div className="mb-4 grid grid-cols-2 gap-3">
                    <div>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                        Inputs
                      </span>
                      <div className="mt-1.5 space-y-1">
                        {phase.inputs.map((input) => (
                          <div
                            key={input}
                            className="rounded-md bg-surface-2 px-2.5 py-1.5 font-mono text-xs text-text-secondary"
                          >
                            {input}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                        Outputs
                      </span>
                      <div className="mt-1.5 space-y-1">
                        {phase.outputs.map((output) => (
                          <div
                            key={output}
                            className="rounded-md bg-surface-2 px-2.5 py-1.5 font-mono text-xs text-text-secondary"
                          >
                            {output}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Prompt block */}
                  {phase.prompt && (
                    <div className="relative rounded-lg border border-border bg-surface-0 p-4">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold tracking-wider text-phase-spec uppercase">
                          Ready-to-use Prompt
                        </span>
                        <button
                          onClick={() =>
                            handleCopy(phase.prompt!, `prompt-${i}`)
                          }
                          className="font-mono text-[10px] font-medium text-text-tertiary transition-colors hover:text-text-secondary"
                        >
                          {copied === `prompt-${i}` ? "Copied!" : "Copy"}
                        </button>
                      </div>
                      <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-text-secondary">
                        {phase.prompt}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Data integrations */}
        <div className="mt-6 rounded-xl border border-border bg-surface-1 p-5">
          <h4 className="mb-3 font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
            Data Integration Paths
          </h4>
          <div className="space-y-2">
            {spec.dataIntegrations.map((integration) => (
              <div
                key={integration}
                className="flex items-start gap-2 text-sm text-text-secondary"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-phase-spec/50" />
                {integration}
              </div>
            ))}
          </div>
        </div>

        {/* Production vs Learning */}
        <div className="mt-4 rounded-xl border border-border bg-surface-1 p-5">
          <h4 className="mb-2 font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
            Production vs. Learning Mode
          </h4>
          <p className="text-sm leading-relaxed text-text-secondary">
            {spec.productionVsLearning}
          </p>
        </div>

        {/* Continue to build */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={onComplete}
            className="inline-flex items-center gap-2 rounded-xl bg-phase-spec px-6 py-3 text-sm font-semibold text-black transition-all hover:brightness-110"
          >
            Build in Make.com
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
