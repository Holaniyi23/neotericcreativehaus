import PageHeader from "@/components/shared/PageHeader";

export const metadata = { title: "Terms of Service | Neoteric Creative Haus", description: "Terms of service for Neoteric Creative Haus." };

export default function TermsPage() {
  return (
    <>
      <PageHeader label="Legal" title="Terms of Service" />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            By using the Neoteric Creative Haus website, you agree to these terms of service.
          </p>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mt-8 mb-4">Use of Website</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            This website is provided for informational purposes. Content is subject to change without notice.
          </p>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mt-8 mb-4">Intellectual Property</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            All content, design and code on this website are the property of Neoteric Creative Haus unless otherwise stated.
          </p>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mt-8 mb-4">Contact</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            For questions about these terms, contact us at neotericcreativehaus@gmail.com.
          </p>
        </div>
      </section>
    </>
  );
}
