import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Insights | Neoteric Creative Haus", description: "Articles, guides and industry insights from Neoteric Creative Haus." };

const articles = [
  { title: "How AI is transforming small business operations", category: "AI & Technology", slug: "ai-small-business" },
  { title: "Why your restaurant needs more than a menu website", category: "Web Development", slug: "restaurant-website" },
  { title: "Building a brand identity that actually works", category: "Branding", slug: "brand-identity" },
  { title: "The case for custom software over off-the-shelf tools", category: "Software", slug: "custom-software" },
  { title: "Designing for conversion: lessons from e-commerce", category: "Digital Commerce", slug: "conversion-design" },
  { title: "Mobile-first thinking for modern businesses", category: "Mobile", slug: "mobile-first" },
];

export default function InsightsPage() {
  return (
    <>
      <PageHeader label="Insights" title="Thinking that moves you forward." description="Articles, guides and industry insights." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((a) => (
              <Link key={a.slug} href="/insights" className="group block">
                <div className="aspect-[16/9] bg-[var(--color-warm-neutral)] mb-4" />
                <p className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-2">{a.category}</p>
                <h3 className="text-lg font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">{a.title}</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-3">Draft content — coming soon</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
