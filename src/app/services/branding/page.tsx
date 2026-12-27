import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = {
  title: "Brand & Creative Services | Neoteric Creative Haus",
  description: "Brand strategy, logo design, visual identity systems, graphic design, social media management and marketing creatives.",
};

const services = [
  { title: "Brand Strategy", desc: "Research-driven positioning and messaging frameworks that define how your brand communicates." },
  { title: "Logo Design", desc: "Distinctive, scalable marks that capture your identity and work across every medium." },
  { title: "Visual Identity Systems", desc: "Comprehensive brand guidelines including colour, typography, and usage rules." },
  { title: "Graphic Design", desc: "Marketing materials, print collateral, digital assets and presentation design." },
  { title: "Social Media Management", desc: "Content planning, creation and scheduling across platforms to build engagement." },
  { title: "Marketing Creatives", desc: "Campaign visuals, ad creatives and promotional materials designed for conversion." },
];

export default function BrandingPage() {
  return (
    <>
      <PageHeader
        label="Brand & Creative"
        title="Brand & Creative Services"
        description="Strategy, identity and visual systems that give businesses a distinctive presence."
      />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.title} className="border border-[var(--color-border)] p-8 hover:border-[var(--color-brand-blue)] transition-colors duration-300">
                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-3">{s.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to build your brand?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
