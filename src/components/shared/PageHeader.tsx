interface PageHeaderProps {
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
}

export default function PageHeader({ label, title, description, dark = false }: PageHeaderProps) {
  return (
    <section className={dark ? "bg-[var(--color-navy)] text-white py-24 lg:py-32" : "bg-white py-24 lg:py-32"}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
          {label}
        </p>
        <h1 className={dark ? "text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-4xl" : "text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-navy)] leading-tight max-w-4xl"}>
          {title}
        </h1>
        {description && (
          <p className={dark ? "text-lg text-white/70 leading-relaxed max-w-2xl mt-6" : "text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mt-6"}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
