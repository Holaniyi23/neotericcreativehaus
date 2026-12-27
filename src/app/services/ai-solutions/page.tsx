import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "AI Solutions | Neoteric Creative Haus", description: "AI website assistants, AI-powered workflows, business automation and intelligent systems." };

const services = [
  { title: "AI Website Assistants", desc: "Intelligent chatbots that guide visitors, answer questions and capture leads." },
  { title: "AI-Powered Workflows", desc: "Automated processes that reduce manual work and improve accuracy." },
  { title: "Business Automation", desc: "End-to-end automation of repetitive business tasks and processes." },
  { title: "AI Integration", desc: "Adding AI capabilities to existing websites, apps and systems." },
  { title: "Smart Recommendations", desc: "AI-driven product and content recommendations for users." },
  { title: "Data Processing", desc: "Automated data extraction, analysis and reporting pipelines." },
];

export default function AISolutionsPage() {
  return (
    <>
      <PageHeader label="Software & AI Solutions" title="AI Solutions" description="AI assistants and workflows that transform how businesses operate." />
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to add AI to your business?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
