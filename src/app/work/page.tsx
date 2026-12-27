"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/portfolio";
import PageHeader from "@/components/shared/PageHeader";


const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHeader label="Our Work" title="Projects that move businesses forward." description="A selection of our strongest work across brand, web and software." />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat
                    ? "px-4 py-2 text-sm font-semibold bg-[var(--color-navy)] text-white"
                    : "px-4 py-2 text-sm font-semibold border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-navy)] hover:text-[var(--color-navy)] transition-colors"
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <Link key={project.id} href={"/work/" + project.id} className="group block">
                <div className="aspect-[4/3] bg-[var(--color-warm-neutral)] relative overflow-hidden mb-4">
                  {project.screenshot && project.screenshot.includes("smash-brothers") ? (
                    <Image src={project.screenshot} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-[var(--color-navy)]/30">{project.title}</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)]">{project.status}</span>
                </div>
                <h3 className="text-xl font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">{project.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] mt-1">{project.category}</p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-2 line-clamp-2">{project.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
