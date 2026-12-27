import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "E-commerce Development | Neoteric Creative Haus", description: "Online stores, Shopify, WooCommerce, restaurant ordering systems." };

const services = [
  { title: "E-commerce Development", desc: "Full-featured online stores built for conversion and scalability." },
  { title: "Shopify Development", desc: "Custom themes, apps and integrations for Shopify stores." },
  { title: "WooCommerce Development", desc: "Flexible WordPress e-commerce solutions tailored to your business." },
  { title: "Restaurant Online Ordering", desc: "Integrated ordering platforms connecting kitchen, POS and customers." },
  { title: "Payment Integration", desc: "Secure payment gateway setup and checkout optimization." },
  { title: "Inventory & Fulfilment", desc: "Stock management and fulfilment workflow integrations." },
];

export default function EcommercePage() {
  return (
    <>
      <PageHeader label="Websites & Digital Commerce" title="E-commerce Development" description="Online stores built for conversion, scalability and seamless checkout experiences." />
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to sell online?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
