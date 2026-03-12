import { useState } from "react";
import type { ProcessSpec } from "../types";

export function BuildPhase({ spec }: { spec: ProcessSpec }) {
  const [mode, setMode] = useState<"choose" | "blueprint" | "deploy">("choose");
  const [isGenerating, setIsGenerating] = useState(false);
  const [blueprintReady, setBlueprintReady] = useState(false);

  const handleGenerateBlueprint = async () => {
    setMode("blueprint");
    setIsGenerating(true);
    // TODO: Replace with actual blueprint generation
    await new Promise((r) => setTimeout(r, 3000));
    setIsGenerating(false);
    setBlueprintReady(true);
  };

  return (
    <div className="flex min-h-screen flex-col pt-20">
      <div className="mx-auto w-full max-w-3xl px-6 pb-32">
        {/* Phase header */}
        <div className="mb-8 pt-8">
          <div className="mb-2 font-mono text-xs font-semibold tracking-widest text-phase-build uppercase">
            Phase 04 // Build
          </div>
          <h2 className="text-2xl font-bold text-text-primary">
            Make.com Automation
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            Transform your workflow spec into a working Make.com scenario.
          </p>
        </div>

        {mode === "choose" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Blueprint option */}
            <button
              onClick={handleGenerateBlueprint}
              className="group rounded-xl border border-border bg-surface-1 p-6 text-left transition-all hover:border-phase-build/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-phase-build/10">
                <svg
                  className="h-6 w-6 text-phase-build"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-base font-semibold text-text-primary">
                Download Blueprint
              </h3>
              <p className="text-sm text-text-secondary">
                Get a Make.com blueprint JSON file you can import into your
                account.
              </p>
            </button>

            {/* Deploy option */}
            <button
              onClick={() => setMode("deploy")}
              className="group rounded-xl border border-border bg-surface-1 p-6 text-left transition-all hover:border-phase-build/50"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-phase-build/10">
                <svg
                  className="h-6 w-6 text-phase-build"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.841m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-base font-semibold text-text-primary">
                Deploy to Make.com
              </h3>
              <p className="text-sm text-text-secondary">
                Connect your Make.com account and deploy the scenario directly.
              </p>
            </button>
          </div>
        )}

        {mode === "blueprint" && (
          <div className="space-y-4">
            {isGenerating ? (
              <div className="rounded-xl border border-border bg-surface-1 p-8">
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="relative h-16 w-16">
                    <div className="absolute inset-0 animate-spin rounded-full border-2 border-surface-3 border-t-phase-build" />
                    <div className="absolute inset-2 animate-spin rounded-full border-2 border-surface-3 border-b-phase-decompose [animation-direction:reverse] [animation-duration:1.5s]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      Generating Make.com blueprint
                    </p>
                    <p className="mt-1 text-xs text-text-tertiary">
                      Mapping cognitive phases to automation modules...
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              blueprintReady && (
                <>
                  {/* Blueprint visualization */}
                  <div className="rounded-xl border border-border bg-surface-1 p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-base font-semibold text-text-primary">
                        {spec.processName}
                      </h3>
                      <span className="rounded-full bg-phase-spec/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-phase-spec">
                        {spec.phases.length} MODULES
                      </span>
                    </div>

                    {/* Visual flow */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {spec.phases.map((phase, i) => (
                        <div key={phase.name} className="flex items-center gap-2">
                          <div className="flex-shrink-0 rounded-lg border border-border bg-surface-2 px-4 py-3 text-center">
                            <span className="block font-mono text-[10px] font-semibold text-phase-build">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="block text-xs font-medium text-text-primary">
                              {phase.name}
                            </span>
                          </div>
                          {i < spec.phases.length - 1 && (
                            <svg
                              className="h-4 w-4 flex-shrink-0 text-text-tertiary"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                              />
                            </svg>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Blueprint JSON preview */}
                  <div className="rounded-xl border border-border bg-surface-0 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                        Blueprint Preview
                      </span>
                      <span className="font-mono text-[10px] text-text-tertiary">
                        JSON
                      </span>
                    </div>
                    <pre className="max-h-48 overflow-auto font-mono text-xs leading-relaxed text-text-secondary">
{`{
  "name": "${spec.processName}",
  "flow": [
${spec.phases
  .map(
    (p, i) => `    {
      "id": ${i + 1},
      "module": "openai:CreateCompletion",
      "mapper": {
        "prompt": "${p.name} phase: ${p.description.slice(0, 50)}..."
      }
    }`
  )
  .join(",\n")}
  ]
}`}
                    </pre>
                  </div>

                  {/* Download button */}
                  <div className="flex gap-3">
                    <button className="flex-1 rounded-xl bg-phase-build py-3 text-center text-sm font-semibold text-white transition-all hover:brightness-110">
                      Download Blueprint
                    </button>
                    <button
                      onClick={() => setMode("choose")}
                      className="rounded-xl border border-border bg-surface-1 px-4 py-3 text-sm font-medium text-text-secondary transition-all hover:bg-surface-2"
                    >
                      Back
                    </button>
                  </div>

                  {/* Lead gen CTA */}
                  <div className="rounded-xl border border-accent/20 bg-accent/5 p-5">
                    <h4 className="mb-1 text-sm font-semibold text-text-primary">
                      Want help implementing this?
                    </h4>
                    <p className="mb-3 text-sm text-text-secondary">
                      Govincorp helps organizations adopt AI-augmented knowledge
                      work at scale.
                    </p>
                    <a
                      href="https://www.govincorp.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
                    >
                      Learn more
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                        />
                      </svg>
                    </a>
                  </div>
                </>
              )
            )}
          </div>
        )}

        {mode === "deploy" && (
          <div className="rounded-xl border border-border bg-surface-1 p-6">
            <h3 className="mb-4 text-base font-semibold text-text-primary">
              Connect Make.com
            </h3>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                  Make.com API Token
                </label>
                <input
                  type="password"
                  placeholder="Enter your Make.com API token"
                  className="w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-phase-build"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-semibold tracking-wider text-text-tertiary uppercase">
                  Zone
                </label>
                <select className="w-full rounded-lg border border-border bg-surface-2 px-4 py-2.5 text-sm text-text-primary outline-none focus:border-phase-build">
                  <option value="us1">US (us1.make.com)</option>
                  <option value="eu1">EU (eu1.make.com)</option>
                  <option value="eu2">EU2 (eu2.make.com)</option>
                </select>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 rounded-xl bg-phase-build py-3 text-center text-sm font-semibold text-white transition-all hover:brightness-110">
                  Deploy Scenario
                </button>
                <button
                  onClick={() => setMode("choose")}
                  className="rounded-xl border border-border bg-surface-1 px-4 py-3 text-sm font-medium text-text-secondary transition-all hover:bg-surface-2"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
