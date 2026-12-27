import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";
import { projects } from "@/data/portfolio";

const project = projects.find((pr) => pr.id === "megagrace")!;

export const metadata = { title: "MegaGrace Assembly | Neoteric Creative Haus", description: "Church website and digital platform for community engagement and online presence." };

export default function Page() {
  return (
    <>
      <PageHeader label="Case Study" title={project.title} description={project.description} />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Overview</h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                A church website and digital platform designed to help the congregation connect, engage and stay informed.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-4">Project Details</h2>
              <ul className="space-y-2 text-[var(--color-text-secondary)]">
                <li><span className="font-semibold text-[var(--color-navy)]">Category:</span> {project.category}</li>
                <li><span className="font-semibold text-[var(--color-navy)]">Status:</span> {project.status}</li>
              </ul>
            </div>
          </div>
          <div className="bg-[var(--color-warm-neutral)] aspect-video flex items-center justify-center mb-8">
            <span className="text-lg font-bold text-[var(--color-navy)]/30">Screenshot placeholder — please provide</span>
          </div>
          <div className="text-center">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
              View Live Project
            </a>
          </div>
        </div>
      </section>
    </>
  );
}