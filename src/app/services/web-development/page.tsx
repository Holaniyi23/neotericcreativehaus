import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = {
  title: "Web Development Services | Neoteric Creative Haus",
  description: "Business website development, redesigns, e-commerce, Shopify, WooCommerce, restaurant websites and online ordering systems.",
};

const services = [
  { title: "Business Website Development", desc: "Custom-built, responsive websites designed to communicate your value and convert visitors." },
  { title: "Website Redesign", desc: "Modernising existing sites with improved UX, performance and visual identity." },
  { title: "E-commerce Development", desc: "Online stores built for conversion, scalability and seamless checkout experiences." },
  { title: "Shopify Development", desc: "Custom Shopify themes, apps and integrations for growing e-commerce brands." },
  { title: "WooCommerce Development", desc: "Flexible WordPress-based e-commerce solutions tailored to your business." },
  { title: "Restaurant Websites", desc: "Appetising, mobile-first restaurant sites with menus, reservations and ordering." },
  { title: "Online Ordering Systems", desc: "Integrated ordering platforms that connect your kitchen, POS and customers." },
  { title: "Website Optimization", desc: "Performance, SEO and accessibility improvements for existing websites." },
];

export default function WebDevPage() {
  return (
    <>
      <PageHeader label="Websites & Digital Commerce" title="Web Development Services" description="High-performance websites and e-commerce platforms built for conversion." />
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need a website that works?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
