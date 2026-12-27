import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";
import { labsEntries } from "@/data/labs";

const entry = labsEntries.find((e) => e.id === "checkscam")!;

export const metadata = {
  title: "CheckScam | Neoteric Labs",
  description: "Online scam-awareness and detection platform developed by Neoteric.",
};

export default function CheckScamPage() {
  return (
    <>
      <PageHeader
        label="Neoteric Labs"
        title={entry.title}
        description={entry.description}
      />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
            <div>
              <div className="bg-[var(--color-warm-neutral)] aspect-video flex items-center justify-center mb-6">
                {entry.image ? (
                  <img src={entry.image} alt={entry.title} className="w-full h-full object-contain" />
                ) : (
                  <span className="text-lg font-bold text-[var(--color-navy)]/30">Screenshot placeholder</span>
                )}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)]">
                  {entry.typeLabel}
                </span>
                <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-navy)]/40">
                  {entry.categoryLabel}
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-4">{entry.title}</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                {entry.description}
              </p>
              <ul className="space-y-3 text-sm text-[var(--color-text-secondary)] mb-8">
                <li className="flex items-start gap-3">
                  <span className="font-semibold text-[var(--color-navy)]">Category:</span>
                  Security & Digital Safety
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-semibold text-[var(--color-navy)]">Status:</span>
                  {entry.statusLabel}
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-semibold text-[var(--color-navy)]">Type:</span>
                  Online safety platform
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-[var(--color-warm-neutral)] border-l-4 border-[var(--color-brand-blue)] p-8 mb-8">
            <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
              CheckScam is an online scam-awareness and detection platform developed by Neoteric. It helps users identify and verify potential scams.
            </p>
            <p className="text-[var(--color-text-secondary)] text-sm text-[var(--color-text-muted)]">
              No security certifications, user numbers or performance claims are made about this product.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={entry.externalUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300"
            >
              Explore CheckScam &rarr;
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
