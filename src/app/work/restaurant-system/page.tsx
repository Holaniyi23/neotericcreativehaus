import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Neoteric Restaurant System | Neoteric Creative Haus", description: "Flagship restaurant management platform — customer website, admin dashboard, POS, KDS and AI integration." };

export default function RestaurantSystemPage() {
  return (
    <>
      <PageHeader label="Case Study" title="Neoteric Restaurant System" description="Our flagship internally developed product — a complete restaurant management platform." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Challenge</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                Restaurants need unified systems for online ordering, kitchen management and point-of-sale operations. Disconnected tools create inefficiency and poor customer experiences.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Solution</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                A complete restaurant management platform with customer website, admin dashboard, POS interface, kitchen display system, restaurant operations module and AI integration.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {["Customer Website", "Admin Dashboard", "POS Interface", "Kitchen Display System", "Restaurant Operations", "AI Integration"].map((item) => (
              <div key={item} className="aspect-[4/3] bg-[var(--color-warm-neutral)] flex items-center justify-center">
                <span className="text-lg font-bold text-[var(--color-navy)]/40">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Deliverables</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[var(--color-text-secondary)]">
              {["Customer-facing ordering website", "Admin dashboard for restaurant management", "Point-of-sale interface", "Kitchen display system", "Restaurant operations module", "AI-powered assistance"].map((d) => (
                <li key={d} className="flex items-center gap-2"><span className="w-2 h-2 bg-[var(--color-brand-blue)]" />{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Interested in a similar system?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
