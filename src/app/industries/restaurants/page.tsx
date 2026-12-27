import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Restaurants & Hospitality | Neoteric Creative Haus", description: "Digital solutions for restaurants and hospitality businesses." };

export default function RestaurantsPage() {
  return (
    <>
      <PageHeader label="Industries" title="Restaurants & Hospitality" description="Websites, ordering systems and management platforms for food businesses." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mb-8">
            We build digital experiences for restaurants and hospitality businesses — from appetising websites to complete ordering and management systems.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {["Restaurant websites", "Online ordering systems", "Menu management", "Reservation systems", "POS integration", "Kitchen display systems"].map((s) => (
              <div key={s} className="border border-[var(--color-border)] p-6">
                <h3 className="text-lg font-bold text-[var(--color-navy)]">{s}</h3>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
