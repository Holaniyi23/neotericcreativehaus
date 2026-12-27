import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Church Connect | Neoteric Creative Haus", description: "Church-focused mobile application concept with community and engagement features." };

export default function ChurchConnectPage() {
  return (
    <>
      <PageHeader label="Product Concept" title="Church Connect" description="Church-focused mobile application with community and engagement features." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="bg-[var(--color-warm-neutral)] border-l-4 border-[var(--color-brand-blue)] p-6 mb-12">
            <p className="text-sm text-[var(--color-text-secondary)]">
              <strong>Note:</strong> This is a product concept, not a completed client deployment.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Vision</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                A mobile application designed to help churches connect with their congregations through events, sermons, giving, and community features.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Intended Capabilities</h2>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                {["Event management and RSVP", "Sermon library and streaming", "Online giving and donations", "Community groups and messaging", "Prayer requests", "Push notifications"].map((c) => (
                  <li key={c} className="flex items-center gap-2"><span className="w-2 h-2 bg-[var(--color-brand-blue)]" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Interested in a church app?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
