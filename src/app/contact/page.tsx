import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";
import { ContactForm } from "./ContactForm";

export const metadata = pageMetadata({
  title: "Contact Me",
  description: "Get in touch with Kayla Van Bortel. Whether you have questions about my writing or just want to connect, I'd love to hear from you.",
  path: "/contact",
});

/**
 * Contact Page Component
 * 
 * Contact form page featuring:
 * - Embedded Google Form integration
 * - Loading state management
 * - Responsive layout with consistent spacing
 * - SEO optimization with metadata
 * - Accessible form structure
 * 
 * @component
 */
export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <PageHeader
        title="Contact Me"
        description={
          <>
            Have a question about my writing? Want to connect? I&apos;d love to hear from you.
            Drop me a message using the form below.
          </>
        }
      />
      <ContactForm />
    </main>
  );
} 
