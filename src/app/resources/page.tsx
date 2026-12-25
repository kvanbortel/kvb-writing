import { ResourceCard } from "@/components/ResourceCard";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Writing Resources",
  description: "A curated collection of writing tools and resources, from thesauri to name generators, that help shape my creative process.",
  path: "/resources",
});

/**
 * Resources Page Component
 * 
 * Showcases writing tools and resources:
 * - Curated collection of writing aids
 * - Interactive resource cards with hover states
 * - Categorized sections for easy navigation
 * - Accessible external links
 * - Dark mode compatible styling
 * 
 * @component
 */
export default function ResourcesPage() {
  const thesauri = [
    {
      name: "Historical Thesaurus of English",
      url: "https://ht.ac.uk/",
      description: "A unique resource mapping the evolution of English words throughout history, perfect for historical accuracy in writing."
    },
    {
      name: "Word Associations Network",
      url: "https://wordassociations.net/en",
      description: "Find word associations and related concepts, great for brainstorming and expanding vocabulary."
    },
    {
      name: "OneLook Thesaurus",
      url: "https://onelook.com/thesaurus/",
      description: "A versatile tool that finds synonyms, related words, and even lets you search by word descriptions."
    },
    {
      name: "Related Words",
      url: "https://relatedwords.org/",
      description: "Discover words connected by meaning and context, helpful for finding the perfect word choice."
    },
    {
      name: "WordHippo",
      url: "https://www.wordhippo.com/",
      description: "A comprehensive word tool for synonyms, antonyms, and word forms."
    }
  ];

  const nameGenerators = [
    {
      name: "Baby Names Pedia",
      url: "https://www.babynamespedia.com/",
      description: "Extensive database of names with meanings and origins, great for contemporary character names."
    },
    {
      name: "Behind the Name",
      url: "https://www.behindthename.com/",
      description: "Detailed etymological history of names from various cultures and time periods."
    },
    {
      name: "Fantasy Name Generators",
      url: "https://www.fantasynamegenerators.com/",
      description: "Generate names for any genre or setting, from fantasy to sci-fi."
    }
  ];

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <PageHeader
        title="Writing Resources"
        description={
          <>
            Discover some of my favorite writing tools. From finding the perfect word to naming characters,
            these resources are valuable for my creative process, and perhaps you&apos;ll find them useful too.
          </>
        }
      />

      <section className="mb-12" aria-labelledby="thesauri-heading">
        <h2 id="thesauri-heading" className="text-2xl font-semibold mb-6">Thesauri & Word Tools</h2>
        <div className="grid gap-6" role="list">
          {thesauri.map((tool) => (
            <ResourceCard
              key={tool.name}
              href={tool.url}
              title={tool.name}
              description={tool.description}
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="names-heading">
        <h2 id="names-heading" className="text-2xl font-semibold mb-6">Character Name Resources</h2>
        <div className="grid gap-6" role="list">
          {nameGenerators.map((tool) => (
            <ResourceCard
              key={tool.name}
              href={tool.url}
              title={tool.name}
              description={tool.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
} 
