import React from "react";

interface ProgressDetail {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}

interface ProgressSectionProps {
  title: string;
  /** Short status shown in the pill, e.g. "✓ Complete" or "In Progress". */
  status: string;
  /** Headline figure next to the status, e.g. "134,675 words". */
  stat: string;
  current: number;
  target: number;
  /** Plural unit for the progress text, e.g. "words" or "chapters". */
  unit: string;
  /** Accessible name for the progress bar, e.g. "Writing progress". */
  progressLabel: string;
  details: ProgressDetail[];
  children: React.ReactNode;
}

/**
 * Progress Section Component
 *
 * A card for one stage of a project: title, status pill, a progress bar that
 * can show progress past the target, descriptive text, and a list of details.
 *
 * @component
 */
export function ProgressSection({
  title,
  status,
  stat,
  current,
  target,
  unit,
  progressLabel,
  details,
  children,
}: ProgressSectionProps) {
  const percentage = Math.round((current / target) * 100);
  const overflow = current - target;

  let progressText = `${percentage}% complete`;
  if (overflow > 0) progressText += ` (+${overflow.toLocaleString()} ${unit})`;

  let remainingText = `${(-overflow).toLocaleString()} ${unit} remaining`;
  if (overflow > 0) remainingText = "Target exceeded!";
  else if (overflow === 0) remainingText = "Done!";

  return (
    <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
      <div className="space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">{title}</h2>
          <div className="flex flex-wrap items-center gap-4">
            <div className="bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-100 px-4 py-1.5 rounded-full text-sm font-medium">
              {status}
            </div>
            <div className="text-gray-600 dark:text-gray-300 font-mono text-sm tracking-tight">
              {stat}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.min(percentage, 100)}
            aria-valuetext={progressText}
            className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 relative"
          >
            <div
              className="bg-purple-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
            {percentage > 100 && (
              <div
                className="bg-purple-700 h-3 rounded-full transition-all duration-500 absolute top-0 left-0"
                style={{ width: `${Math.min(percentage - 100, 100)}%` }}
              />
            )}
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-purple-600 dark:text-purple-300 font-medium">{progressText}</span>
            <span className="text-gray-500 dark:text-gray-400">{remainingText}</span>
          </div>
        </div>

        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
          {children}
        </div>

        <dl className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          {details.map((detail) => (
            <div key={detail.label} className="flex items-center gap-3">
              <div className="p-2.5 bg-purple-50 dark:bg-purple-900/30 rounded-lg" aria-hidden="true">
                {detail.icon}
              </div>
              <div>
                <dt className="text-sm text-gray-500 dark:text-gray-400">{detail.label}</dt>
                <dd className="font-medium text-purple-600 dark:text-purple-300">{detail.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
