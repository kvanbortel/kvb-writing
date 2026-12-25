import { ArrowRight, BookOpen } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { outOfNowhere } from '@/data/out-of-nowhere';
import { pageMetadata } from '@/lib/metadata';
import { SummaryCard } from '@/components/SummaryCard';

export const metadata = pageMetadata({
  title: "Projects",
  description: "Explore my current and upcoming writing projects, from fantasy novels to other creative works.",
  path: "/projects",
});

/**
 * Projects Landing Page Component
 * 
 * Showcases all writing projects with project cards:
 * - Current active projects with progress tracking
 * - Responsive grid layout
 * - Interactive project cards with hover effects
 * - Dark mode support
 * 
 * @component
 */
export default function ProjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <PageHeader title="Projects" description="Explore my writing projects and view my progress." />
      
      {/* Current Projects */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-8">Current Projects</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Fantasy Novel Card */}
          <SummaryCard
            href={outOfNowhere.projectPath}
            icon={<BookOpen className="w-6 h-6 text-purple-500" />}
            title={outOfNowhere.title}
            subtitle={outOfNowhere.genre}
            description={outOfNowhere.summary}
            footer={
              <>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">First Draft Complete</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
              </>
            }
          />
        </div>
      </section>
    </main>
  );
} 
