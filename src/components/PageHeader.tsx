import React from "react";

interface PageHeaderProps {
  title: string;
  description: React.ReactNode;
}

/**
 * Page Header Component
 *
 * The gradient page title and intro paragraph used at the top of each
 * inner page.
 *
 * @component
 */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-12 space-y-4">
      <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">
        {title}
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
        {description}
      </p>
    </div>
  );
}
