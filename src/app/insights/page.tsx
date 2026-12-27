"use client";
import { useState, useMemo } from "react";
import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

const articles = [
  { title: "How AI is transforming small business operations", category: "AI & Technology", slug: "ai-small-business", excerpt: "Exploring how artificial intelligence is changing the way small businesses operate and compete." },
  { title: "Why your restaurant needs more than a menu website", category: "Web Development", slug: "restaurant-website", excerpt: "A menu page is not enough. Learn what makes a restaurant website effective." },
  { title: "Building a brand identity that actually works", category: "Branding", slug: "brand-identity", excerpt: "Practical guidance on creating a brand identity that resonates with your audience." },
  { title: "The case for custom software over off-the-shelf tools", category: "Software", slug: "custom-software", excerpt: "When to invest in custom software and when off-the-shelf solutions make sense." },
  { title: "Designing for conversion: lessons from e-commerce", category: "Digital Commerce", slug: "conversion-design", excerpt: "Key principles for designing e-commerce experiences that convert visitors into customers." },
  { title: "Mobile-first thinking for modern businesses", category: "Mobile", slug: "mobile-first", excerpt: "Why mobile-first design is essential and how to implement it effectively." },
];

const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];

export default function InsightsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const matchesSearch = search === "" || a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "All" || a.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  function clearAll() {
    setSearch("");
    setActiveCategory("All");
  }

  return (
    <>
      <PageHeader label="Insights" title="Thinking that moves you forward." description="Articles, guides and industry insights." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Search and filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={activeCategory === cat
                    ? "px-4 py-2 text-sm font-semibold bg-[var(--color-navy)] text-white"
                    : "px-4 py-2 text-sm font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)] transition-colors"
                  }
                >
                  {cat}
                </button>
              ))}
            </div>
            {(search || activeCategory !== "All") && (
              <button onClick={clearAll} className="px-4 py-2 text-sm text-[var(--color-brand-blue)] hover:underline">
                Clear all
              </button>
            )}
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[var(--color-text-secondary)] text-lg">No articles found matching your criteria.</p>
              <button onClick={clearAll} className="mt-4 text-[var(--color-brand-blue)] hover:underline text-sm">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((article) => (
                <Link key={article.slug} href="/insights" className="group block">
                  <div className="aspect-[16/9] bg-[var(--color-warm-neutral)] mb-4" />
                  <p className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-2">{article.category}</p>
                  <h3 className="text-lg font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">{article.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-2">{article.excerpt}</p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-3">~{Math.ceil(article.excerpt.split(" ").length * 5 / 200)} min read</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
