"use client";

const STEPS = [
  "Kata",
  "Riset",
  "Kesimpulan",
  "Bicara",
  "Transkrip",
  "Feedback",
];

export default function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-1.5 mb-8 overflow-x-auto pb-1">
      {STEPS.map((label, i) => {
        const step = i + 1;
        const isActive = step === current;
        const isDone = step < current;
        return (
          <div key={label} className="flex items-center gap-1.5 shrink-0">
            <div
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors duration-200 ${
                isActive
                  ? "bg-clay-600 border-clay-600 text-white"
                  : isDone
                  ? "bg-sage-100 dark:bg-sage-600/15 border-sage-300 dark:border-sage-600 text-sage-600 dark:text-sage-300"
                  : "border-paper-border dark:border-paper-darkborder text-ink-soft dark:text-ink-darksoft"
              }`}
            >
              <span className="tabular-nums">{step}</span>
              <span className="hidden sm:inline">{label}</span>
            </div>
            {step !== STEPS.length && (
              <div className="w-4 h-px bg-paper-border dark:bg-paper-darkborder" />
            )}
          </div>
        );
      })}
    </div>
  );
}
