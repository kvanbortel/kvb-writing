import { ArrowRight, Users } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';
import { outOfNowhere } from '@/data/out-of-nowhere';
import { pageMetadata } from '@/lib/metadata';
import { SummaryCard } from '@/components/SummaryCard';

export const metadata = pageMetadata({
  title: "Characters",
  description: "Explore the characters from my writing projects. Meet the personalities that bring my stories to life through visual development and detailed descriptions.",
  path: "/characters",
});

/**
 * Characters Landing Page Component
 * 
 * Showcases character collections from different writing projects:
 * - Current character collections with visual previews
 * - Responsive grid layout
 * - Interactive character cards with hover effects
 * - Dark mode support
 * 
 * @component
 */
export default function CharactersPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <PageHeader
        title="Characters"
        description="Meet the characters that bring my stories to life. Visual development is an essential part of my creative process, helping me connect with each character on a deeper level."
      />
      
      {/* Current Character Collections */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-8">Character Collections</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Fantasy Novel Characters Card */}
          <SummaryCard
            href={outOfNowhere.charactersPath}
            icon={
              <Users className="w-6 h-6 text-purple-500" />
            }
            title={outOfNowhere.title}
            subtitle={outOfNowhere.genre}
            description="Meet Kate, Luko, and Nikolas: Three complex characters whose intertwined stories 
            drive this fantasy tale of obsession, paranoia, and legacy."
            footer={
              <>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{outOfNowhere.characters.length} Characters</span>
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
