import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Software Development | Neoteric Creative Haus", description: "Custom business software, restaurant management systems, POS, mobile apps and business automation." };

const services = [
  { title: "Custom Business Software", desc: "Tailored applications that solve specific operational challenges." },
  { title: "Restaurant Management Systems", desc: "End-to-end platforms for orders, kitchen, staff and inventory." },
  { title: "Point-of-Sale Systems", desc: "Modern POS solutions integrated with your operations." },
  { title: "Mobile Application Development", desc: "Native and cross-platform mobile apps for iOS and Android." },
  { title: "Business Automation", desc: "Workflow automation that reduces manual effort and errors." },
  { title: "API & Integrations", desc: "Connecting your tools and systems for seamless data flow." },
];

export default function SoftwareDevPage() {
  return (
    <>
      <PageHeader label="Software & AI Solutions" title="Software Development" description="Custom software, AI assistants and automation that transform operations." />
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need custom software?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
