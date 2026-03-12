export function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      {/* Geometric accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full bg-phase-gather/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-2xl text-center">
        {/* Overline */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5">
          <div className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-xs font-medium tracking-widest text-text-secondary uppercase">
            AI-Augmented Knowledge Work
          </span>
        </div>

        {/* Title */}
        <h1 className="mb-4 text-5xl font-black tracking-tight sm:text-7xl">
          <span className="text-text-primary">Process</span>
          <span className="mx-3 text-text-tertiary">//</span>
          <span className="text-accent">Augment</span>
        </h1>

        {/* Subtitle */}
        <p className="mb-12 text-lg leading-relaxed text-text-secondary">
          Describe how you work. We'll decompose it into cognitive phases,
          identify where AI fits in, and generate a working automation.
        </p>

        {/* CTA */}
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-accent px-8 py-4 text-base font-semibold text-white transition-all hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/20"
        >
          <span>Describe your process</span>
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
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

        {/* Footer note */}
        <p className="mt-8 font-mono text-xs text-text-tertiary">
          Powered by Claude + Make.com
        </p>
      </div>
    </div>
  );
}
