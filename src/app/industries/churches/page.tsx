import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Churches & Religious Organizations | Neoteric Creative Haus", description: "Digital solutions for churches and religious organizations." };

export default function ChurchesPage() {
  return (
    <>
      <PageHeader label="Industries" title="Churches & Religious Organizations" description="Websites and mobile apps that help faith communities connect and grow." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-3xl mb-8">
            We build digital platforms for churches and religious organizations — from websites to mobile apps that foster community engagement.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {["Church websites", "Mobile applications", "Event management", "Online giving", "Sermon libraries", "Community groups"].map((s) => (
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
