import PageHeader from "@/components/shared/PageHeader";

export const metadata = { title: "Privacy Policy | Neoteric Creative Haus", description: "Privacy policy for Neoteric Creative Haus." };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader label="Legal" title="Privacy Policy" />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-12 prose">
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            Neoteric Creative Haus respects your privacy. This policy describes how we collect, use and protect your personal information.
          </p>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mt-8 mb-4">Information We Collect</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            We collect information you provide through our contact forms, including name, email, business name and project details.
          </p>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mt-8 mb-4">How We Use Your Information</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
            We use your information to respond to enquiries, provide services and improve our website. We do not sell your data to third parties.
          </p>
          <h2 className="text-xl font-bold text-[var(--color-navy)] mt-8 mb-4">Contact</h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            For privacy questions, contact us at neotericcreativehaus@gmail.com.
          </p>
        </div>
      </section>
    </>
  );
}
