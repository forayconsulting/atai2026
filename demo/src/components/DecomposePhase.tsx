import { useEffect, useState } from "react";
import type { QAResponse, ProcessSpec } from "../types";

// Placeholder - will be replaced with actual AI decomposition
const mockSpec: ProcessSpec = {
  processName: "Weekly Client Status Reporting",
  summary:
    "A multi-step process involving data reconciliation, analysis, and stakeholder communication that recurs weekly.",
  imaginaryWrapper:
    "An automated timesheet-to-status-report pipeline that reconciles hours, flags risks, and drafts client communications.",
  phases: [
    {
      name: "Comprehension",
      description:
        "Ingest timesheet data and SOW budget lines. Map entries to budget categories. Build working understanding of current project state.",
      inputs: ["Timesheet CSV export", "SOW budget document", "Prior week context"],
      outputs: ["Reconciliation table", "Flagged unmapped entries"],
      automatable: true,
      auditCapability: "high",
      prompt: "Review the attached timesheet export and SOW budget lines...",
    },
    {
      name: "Generation",
      description:
        "Produce draft invoice, calculate burndown metrics, and generate variance flags.",
      inputs: ["Reconciliation table", "Billing rates", "Historical burn data"],
      outputs: ["Draft invoice", "Burndown metrics", "Variance flags"],
      automatable: true,
      auditCapability: "high",
    },
    {
      name: "Analysis",
      description:
        "Identify at-risk budget lines, spot scope creep patterns, surface resource allocation issues.",
      inputs: ["Burndown metrics", "Variance flags", "4-week trend data"],
      outputs: ["Risk assessment", "Recommended conversations"],
      automatable: true,
      auditCapability: "medium",
    },
    {
      name: "Communication",
      description:
        "Draft client-facing status email that conveys overall health, progress, and any decisions needed.",
      inputs: ["Risk assessment", "Week summary", "Client relationship context"],
      outputs: ["Client status email draft"],
      automatable: true,
      auditCapability: "high",
    },
  ],
  dataIntegrations: [
    "Harvest (timesheet export via CSV or API)",
    "SOW document (static upload, reference repeatedly)",
    "Email/Slack (communication delivery)",
    "Your head (project context that must be articulated)",
  ],
  productionVsLearning:
    "Most phases are production-mode for an experienced PM. The analysis phase may require learning mode if statistical burndown projections are new to you.",
};

const phaseColors: Record<string, { bg: string; text: string; border: string }> = {
  Comprehension: {
    bg: "bg-phase-gather/10",
    text: "text-phase-gather",
    border: "border-phase-gather/30",
  },
  Generation: {
    bg: "bg-phase-decompose/10",
    text: "text-phase-decompose",
    border: "border-phase-decompose/30",
  },
  Analysis: {
    bg: "bg-phase-spec/10",
    text: "text-phase-spec",
    border: "border-phase-spec/30",
  },
  Communication: {
    bg: "bg-accent/10",
    text: "text-accent",
    border: "border-accent/30",
  },
};

export function DecomposePhase({
  onComplete,
}: {
  _responses: QAResponse[];
  onComplete: (spec: ProcessSpec) => void;
}) {
  const [revealedPhases, setRevealedPhases] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(true);

  useEffect(() => {
    // Simulate AI analysis
    const analyzeTimer = setTimeout(() => setIsAnalyzing(false), 2000);
    return () => clearTimeout(analyzeTimer);
  }, []);

  useEffect(() => {
    if (isAnalyzing) return;
    if (revealedPhases >= mockSpec.phases.length) return;

    const timer = setTimeout(() => {
      setRevealedPhases((prev) => prev + 1);
    }, 600);
    return () => clearTimeout(timer);
  }, [isAnalyzing, revealedPhases]);

  return (
    <div className="flex min-h-screen flex-col pt-20">
      <div className="mx-auto w-full max-w-3xl px-6 pb-32">
        {/* Phase header */}
        <div className="mb-8 pt-8">
          <div className="mb-2 font-mono text-xs font-semibold tracking-widest text-phase-decompose uppercase">
            Phase 02 // Decompose
          </div>
          <h2 className="text-2xl font-bold text-text-primary">
            Cognitive Phase Breakdown
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Your process has been decomposed into distinct cognitive phases.
          </p>
        </div>

        {/* Analysis indicator */}
        {isAnalyzing && (
          <div className="mb-8 flex items-center gap-3 rounded-xl border border-border bg-surface-1 px-5 py-4">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-phase-decompose border-t-transparent" />
            <span className="text-sm text-text-secondary">
              Applying framework to your process...
            </span>
          </div>
        )}

        {/* Process summary */}
        {!isAnalyzing && (
          <div className="mb-8 rounded-xl border border-border bg-surface-1 p-6">
            <h3 className="mb-1 text-lg font-bold text-text-primary">
              {mockSpec.processName}
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-text-secondary">
              {mockSpec.summary}
            </p>
            <div className="rounded-lg bg-surface-2 px-4 py-3">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                The Imaginary Wrapper
              </span>
              <p className="mt-1 text-sm italic text-text-secondary">
                {mockSpec.imaginaryWrapper}
              </p>
            </div>
          </div>
        )}

        {/* Phase cards */}
        <div className="space-y-4">
          {mockSpec.phases.slice(0, revealedPhases).map((phase, i) => {
            const colors = phaseColors[phase.name];
            return (
              <div
                key={phase.name}
                className={`animate-in slide-in-from-bottom-4 rounded-xl border ${colors.border} bg-surface-1 p-6 transition-all duration-500`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${colors.bg} font-mono text-xs font-bold ${colors.text}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h4 className="text-base font-bold text-text-primary">
                      {phase.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    {phase.automatable && (
                      <span className="rounded-full bg-phase-spec/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-phase-spec">
                        AI-READY
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        phase.auditCapability === "high"
                          ? "bg-phase-spec/10 text-phase-spec"
                          : phase.auditCapability === "medium"
                            ? "bg-phase-decompose/10 text-phase-decompose"
                            : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      AUDIT: {phase.auditCapability.toUpperCase()}
                    </span>
                  </div>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                  {phase.description}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-surface-2 px-3 py-2.5">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                      Inputs
                    </span>
                    <ul className="mt-1.5 space-y-1">
                      {phase.inputs.map((input) => (
                        <li
                          key={input}
                          className="flex items-start gap-1.5 text-xs text-text-secondary"
                        >
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-text-tertiary" />
                          {input}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg bg-surface-2 px-3 py-2.5">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                      Outputs
                    </span>
                    <ul className="mt-1.5 space-y-1">
                      {phase.outputs.map((output) => (
                        <li
                          key={output}
                          className="flex items-start gap-1.5 text-xs text-text-secondary"
                        >
                          <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-text-tertiary" />
                          {output}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Continue button */}
        {revealedPhases >= mockSpec.phases.length && (
          <div className="mt-8 flex justify-end">
            <button
              onClick={() => onComplete(mockSpec)}
              className="inline-flex items-center gap-2 rounded-xl bg-phase-decompose px-6 py-3 text-sm font-semibold text-black transition-all hover:brightness-110"
            >
              Generate workflow specs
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
        )}
      </div>
    </div>
  );
}
