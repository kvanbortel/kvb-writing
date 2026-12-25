import { Target, Calendar, BookOpen } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { ProgressSection } from '@/components/ProgressSection';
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
 * Progress numbers live in src/data/out-of-nowhere.ts.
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
              <p>
                This fantasy novel follows a young scholar in over her head in the city of her dreams
                and a magic academy professor facing the return of one of his greatest students...
                turned murderer. Welcome to the drama and banter of 250-years-young
                legendary oligarchs, a city as perilous as it is full of promise, and characters who run
                as deep as their secrets.
              </p>
              <p>
                The story explores themes of grief, betrayal, obsession, and control. But in Lucium,
                sometimes the best connections are found in the dark.
              </p>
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
          <p>
            The first draft totaled 138,000 words, and then I tore it apart over the course of a month.
            Tweaks didn&apos;t cut the grand image I had in mind, so I worked on a complete rewrite
            and ended up loving every moment.
          </p>
          <p>
            I was knee-deep in balancing carefully planned character arcs, layered themes, immersive settings,
            and intimate emotions refined over years of dedication to this project. I&apos;m in love, I&apos;m
            obsessed, and this rewrite is the one.
          </p>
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
          <p>
            I had never seriously edited a project before, so this was new ground. It&apos;s satisfying to imagine
            shaping a sculpture in the editing phase. I need to get the larger features right before the fine
            detail work and eventually the final polish.
          </p>
          <p>
            I started by rereading the whole draft on my eReader and took notes as a reader. For each chapter, I
            recorded my impressions and my reactions/ideas, using pencil and paper. Switching up the medium
            helps me take off my critical editor hat who told me last time to throw the whole thing out and
            restart. I did not want to throw the whole thing out and restart again.
          </p>
          <p>
            Huzzah! It wasn&apos;t bad! I expanded on some ideas, named and color-coded some plot threads I wanted
            to add or strengthen, and created broad notes for things I wanted to change in each chapter. At the
            same time, I struck out chapters and added new ones in this new outline.
          </p>
          <p>
            So here I go! I&apos;m also trying to cut a few tens of thousands of words. It can be really satisfying
            to cut, cut, cut &mdash; Hah! I don&apos;t have to edit you later because you&apos;re <i>gone!</i> But as
            nice as that is... I also really like to <i>write.</i> It&apos;s a balance.
          </p>
        </ProgressSection>
      </div>
    </main>
  );
}
