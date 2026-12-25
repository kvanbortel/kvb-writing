import { CharacterCard } from '@/components/CharacterCard';
import { PageHeader } from '@/components/PageHeader';
import { outOfNowhere } from '@/data/out-of-nowhere';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: "Fantasy Novel Characters - Out of Nowhere",
  description: "Meet the characters from 'Out of Nowhere' - Kate, Luko, and Nikolas. Explore their visual development and character descriptions.",
  path: outOfNowhere.charactersPath,
});

/**
 * Fantasy Novel Characters Page Component
 *
 * Displays character artwork and descriptions for the "Out of Nowhere" project.
 * Character data lives in src/data/out-of-nowhere.ts.
 *
 * @component
 */
export default function FantasyNovelCharactersPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <PageHeader
        title={`${outOfNowhere.title} Characters`}
        description={<>Sometimes I imagine I&apos;ll turn the corner and they&apos;ll be there...</>}
      />

      <div className="grid gap-24">
        {outOfNowhere.characters.map((character, index) => (
          <CharacterCard key={character.name} {...character} preload={index === 0} />
        ))}
      </div>
    </main>
  );
}
