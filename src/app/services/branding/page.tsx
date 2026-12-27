import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";
import Accordion from "@/components/shared/Accordion";
import Breadcrumbs from "@/components/shared/Breadcrumbs";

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

const faqs = [
  { question: "How long does a branding project take?", answer: "Typically 4-8 weeks depending on scope. A logo alone may take 2-3 weeks, while a full identity system can take 6-8 weeks." },
  { question: "Do you provide brand guidelines?", answer: "Yes. Every identity project includes comprehensive brand guidelines covering logo usage, colour palette, typography and application rules." },
  { question: "Can you work with an existing brand?", answer: "Absolutely. We can refresh, refine or completely rebrand existing businesses." },
];

export default function BrandingPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: "Brand & Creative" }]} />\n      <PageHeader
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

      <section className="py-24 lg:py-32 bg-[var(--color-warm-neutral)]">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-8">Frequently Asked Questions</h2>
          <Accordion items={faqs} />
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to build your brand?</h2>
          <Link href="/start-a-project?service=branding" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
