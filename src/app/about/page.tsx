import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { pageMetadata } from '@/lib/metadata';
import { asset } from '@/lib/site';
import AboutText from '@/content/about.md';

export const metadata = pageMetadata({
  title: "About Me",
  description: "Learn about Kayla Van Bortel, a passionate writer exploring storytelling through fantasy novels, short fiction, and interactive narratives. Creative Writing student and avid storyteller.",
  path: "/about",
});

/**
 * About Page Component
 * 
 * Personal biography page featuring:
 * - Two-column layout with text and image on desktop
 * - Responsive design that stacks on mobile
 * - Profile image preloaded for a faster first paint
 * - Dark mode compatible styling
 *
 * The biography text lives in src/content/about.md.
 * 
 * @component
 */
export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <PageHeader title="About Me" description="Get to know the person behind the stories." />
      <div className="grid md:grid-cols-[2fr_1fr] gap-12">
        <article className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed text-justify">
          <AboutText />
        </article>
        <figure className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
          <Image
            src={asset("/Kayla2023.webp")}
            alt="Portrait of Kayla Van Bortel, a writer passionate about storytelling and creative expression"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            preload
            className="object-cover"
          />
        </figure>
      </div>
    </main>
  );
} 
