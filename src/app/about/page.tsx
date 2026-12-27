import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "About | Neoteric Creative Haus", description: "A hybrid creative and technology agency combining strategy, design and development." };

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About" title="A hybrid creative and technology agency." description="We combine strategy, design and technology to help businesses solve problems and create opportunities." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-6">Our Philosophy</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
                Neoteric Creative Haus believes that great work happens when creative thinking meets technical precision. We are not just designers or just developers — we are both.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                Every project starts with understanding the business problem, then crafting a solution that is both beautiful and functional.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-[var(--color-navy)] mb-6">Our Approach</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
                We work collaboratively with our clients, maintaining transparent communication throughout every stage. From discovery to deployment, we keep you informed and involved.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                Our process is structured but flexible — adapted to each project's unique requirements and constraints.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Creative Expertise", desc: "Brand identity, graphic design, visual systems and marketing creatives." },
              { title: "Technical Expertise", desc: "Web development, e-commerce, software, AI and mobile applications." },
              { title: "Business Focus", desc: "Every decision tied to outcomes, not just aesthetics." },
            ].map((item) => (
              <div key={item.title} className="border border-[var(--color-border)] p-8">
                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-3">{item.title}</h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Let us help you move forward.</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
