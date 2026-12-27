import PageHeader from "@/components/shared/PageHeader";
import Link from "next/link";

export const metadata = { title: "Mobile Applications | Neoteric Creative Haus", description: "Native and cross-platform mobile app development for iOS and Android." };

const services = [
  { title: "iOS Development", desc: "Native iOS applications built with Swift and modern Apple frameworks." },
  { title: "Android Development", desc: "Native Android applications built with Kotlin for optimal performance." },
  { title: "Cross-Platform Apps", desc: "React Native and Flutter apps that work on both platforms." },
  { title: "App Design", desc: "User-centred mobile interface design following platform guidelines." },
  { title: "App Maintenance", desc: "Ongoing updates, bug fixes and feature additions." },
  { title: "App Store Deployment", desc: "Submission, review management and launch support." },
];

export default function MobileAppsPage() {
  return (
    <>
      <PageHeader label="Software & AI Solutions" title="Mobile Applications" description="Native and cross-platform mobile apps for iOS and Android." />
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
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Need a mobile app?</h2>
          <Link href="/start-a-project" className="inline-flex items-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300">Start a Project</Link>
        </div>
      </section>
    </>
  );
}
