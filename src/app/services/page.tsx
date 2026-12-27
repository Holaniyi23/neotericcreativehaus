import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = {
  title: "Services | Neoteric Creative Haus",
  description: "Brand & Creative, Websites & Digital Commerce, Software & AI Solutions — three divisions, one unified approach.",
};

const divisions = [
  {
    title: "Brand & Creative",
    href: "/services/branding",
    desc: "Strategy, identity and visual systems that give businesses a distinctive presence.",
    services: ["Brand strategy", "Logo design", "Visual identity systems", "Graphic design", "Social media management", "Marketing creatives"],
  },
  {
    title: "Websites & Digital Commerce",
    href: "/services/web-development",
    desc: "High-performance websites and e-commerce platforms built for conversion.",
    services: ["Business website development", "Website redesign", "E-commerce development", "Shopify & WooCommerce", "Restaurant websites", "Online ordering systems"],
  },
  {
    title: "Software & AI Solutions",
    href: "/services/software-development",
    desc: "Custom software, AI assistants and automation that transform operations.",
    services: ["Custom business software", "AI website assistants", "AI-powered workflows", "Restaurant management systems", "Point-of-sale systems", "Mobile application development"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Services"
        title="Three divisions. One unified approach."
        description="We combine creative thinking with technical precision to help businesses build stronger brands, create meaningful digital experiences and transform their operations."
      />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {divisions.map((div) => (
              <Link key={div.title} href={div.href} className="group block border border-[var(--color-border)] p-8 lg:p-10 hover:border-[var(--color-brand-blue)] transition-colors duration-300">
                <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4 group-hover:text-[var(--color-brand-blue)] transition-colors">
                  {div.title}
                </h2>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
                  {div.desc}
                </p>
                <ul className="space-y-2 text-sm text-[var(--color-text-muted)]">
                  {div.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <span className="inline-block mt-6 text-sm font-semibold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">
                  Learn more &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-[var(--color-warm-neutral)]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-6">
            Not sure which service you need?
          </h2>
          <p className="text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-8">
            Tell us about your project and we will recommend the right approach.
          </p>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
