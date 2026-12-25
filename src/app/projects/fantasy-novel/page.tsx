import { Target, Calendar, BookOpen } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ProgressSection } from '@/components/ProgressSection';
import EditingNotes from '@/content/out-of-nowhere/developmental-editing.md';
import FirstDraftNotes from '@/content/out-of-nowhere/first-draft.md';
import Overview from '@/content/out-of-nowhere/overview.md';
import { outOfNowhere } from '@/data/out-of-nowhere';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: "Fantasy Novel - Out of Nowhere",
  description: "Follow the progress of 'Out of Nowhere (OON)', a fantasy novel about a young scholar and a magic academy professor.",
  path: outOfNowhere.projectPath,
});

/**
 * Fantasy Novel Page Component
 *
 * Dedicated page for the "Out of Nowhere" fantasy novel project:
 * - First draft completion status with exceeded word count
 * - Developmental editing progress tracking
 * - Detailed project information and timeline
 *
 * Progress numbers live in src/data/out-of-nowhere.ts, and the text lives in
 * src/content/out-of-nowhere/.
 *
 * @component
 */
export default function FantasyNovelPage() {
  const { firstDraft, developmentalEditing: editing } = outOfNowhere;
  const iconClass = "w-5 h-5 text-purple-500";

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <PageHeader title={outOfNowhere.title} description={outOfNowhere.summary} />

      <div className="space-y-8">
        {/* Story Overview */}
        <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Story Overview</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
              <Overview />
            </div>
          </div>
        </article>

        <ProgressSection
          title="First Draft (Rewrite)"
          status="✓ Complete"
          stat={`${firstDraft.wordCount.toLocaleString()} words`}
          current={firstDraft.wordCount}
          target={firstDraft.targetWordCount}
          unit="words"
          progressLabel="Writing progress toward target word count"
          details={[
            { icon: <Target className={iconClass} />, label: "Target Word Count", value: firstDraft.targetWordCount.toLocaleString() },
            { icon: <Calendar className={iconClass} />, label: "Started", value: firstDraft.started },
          ]}
        >
          <FirstDraftNotes />
        </ProgressSection>

        <ProgressSection
          title="Developmental Editing"
          status="In Progress"
          stat={`Chapter ${editing.currentChapter} of ${editing.totalChapters}`}
          current={editing.currentChapter}
          target={editing.totalChapters}
          unit="chapters"
          progressLabel="Editing progress through chapters"
          details={[
            { icon: <BookOpen className={iconClass} />, label: "Total Chapters", value: editing.totalChapters },
            { icon: <Calendar className={iconClass} />, label: "Started", value: editing.started },
          ]}
        >
          <EditingNotes />
        </ProgressSection>
      </div>
    </main>
  );
}
