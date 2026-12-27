import PageHeader from "@/components/shared/PageHeader";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Smash Brothers Florida | Neoteric Creative Haus", description: "Restaurant website redesign concept — premium presentation, online ordering and AI assistance." };

export default function SmashBrothersPage() {
  return (
    <>
      <PageHeader label="Case Study — Concept" title="Smash Brothers Florida" description="Restaurant website redesign concept with premium presentation and online ordering opportunity." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="bg-[var(--color-warm-neutral)] border-l-4 border-[var(--color-brand-blue)] p-6 mb-12">
            <p className="text-sm text-[var(--color-text-secondary)]">
              <strong>Note:</strong> This project is presented as a concept/redesign proposal, not a completed client engagement.
            </p>
          </div>

          <div className="mb-16">
            <Image
              src="/portfolio/smash-brothers/home-photo.jpg"
              alt="Smash Brothers Florida homepage"
              width={1200}
              height={675}
              className="w-full h-auto"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Challenge</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                A restaurant needing a premium digital presence and modern online ordering experience to attract customers and streamline operations.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Solution</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                A visual redesign concept with premium restaurant presentation, online ordering opportunity, AI website assistance and mobile-optimised experience.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <Image
              src="/portfolio/smash-brothers/about-photo.jpg"
              alt="Smash Brothers Florida about page"
              width={1200}
              height={675}
              className="w-full h-auto"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {["Visual Redesign", "Premium Presentation", "Online Ordering", "AI Website Assistant", "Mobile Experience", "Menu Showcase"].map((item) => (
              <div key={item} className="aspect-[16/9] bg-[var(--color-warm-neutral)] flex items-center justify-center">
                <span className="text-lg font-bold text-[var(--color-navy)]/40">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Want a similar redesign?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
