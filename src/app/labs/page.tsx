"use client";
import { useMemo, useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";
import { labsEntries, labsCategories } from "@/data/labs";

export default function LabsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = useMemo(() => {
    return labsEntries.filter((entry) => {
      const matchesSearch =
        search === "" ||
        entry.title.toLowerCase().includes(search.toLowerCase()) ||
        entry.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "all" || entry.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <>
      <PageHeader
        label="Neoteric Labs"
        title="Exploring, building and developing technology."
        description="Products, cybersecurity tools and digital solutions developed by Neoteric."
      />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Search and filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search products and updates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className={activeCategory === "all"
                  ? "px-4 py-2 text-sm font-semibold bg-[var(--color-navy)] text-white"
                  : "px-4 py-2 text-sm font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)] transition-colors"
                }
              >
                All Categories
              </button>
              {labsCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={activeCategory === cat.id
                    ? "px-4 py-2 text-sm font-semibold bg-[var(--color-navy)] text-white"
                    : "px-4 py-2 text-sm font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)] transition-colors"
                  }
                >
                  {cat.label}
                </button>
              ))}
            </div>
            {(search || activeCategory !== "all") && (
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                className="px-4 py-2 text-sm text-[var(--color-brand-blue)] hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[var(--color-text-secondary)] text-lg">
                No products or updates match your criteria.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                className="mt-4 text-[var(--color-brand-blue)] hover:underline text-sm"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((entry) => (
                <Link key={entry.id} href={"/labs/" + entry.id} className="group block">
                  <div className="aspect-[16/9] bg-[var(--color-warm-neutral)] relative overflow-hidden mb-4">
                    {entry.image ? (
                      <img
                        src={entry.image}
                        alt={entry.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <span className="text-lg font-bold text-[var(--color-navy)]/30">
                        {entry.title}
                      </span>
                    )}
                    {entry.status && (
                      <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase bg-[var(--color-brand-blue)] text-[var(--color-navy)]">
                        {entry.statusLabel}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)]">
                      {entry.typeLabel}
                    </span>
                    <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-navy)]/40">
                      {entry.categoryLabel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors mb-1">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2 mb-3">
                    {entry.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-[var(--color-text-muted)]">{entry.date}</span>
                    <span className="text-xs font-medium text-[var(--color-brand-blue)]">Explore &rarr;</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
