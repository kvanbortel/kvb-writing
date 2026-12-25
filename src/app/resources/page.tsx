import { ResourceCard } from "@/components/ResourceCard";
import { PageHeader } from "@/components/PageHeader";
import { nameGenerators, thesauri } from "@/data/resources";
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
 * The links live in src/data/resources.ts.
 * 
 * @component
 */
export default function ResourcesPage() {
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
