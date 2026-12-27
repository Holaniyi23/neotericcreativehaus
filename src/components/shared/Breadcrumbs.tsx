interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="max-w-[1400px] mx-auto px-6 lg:px-12 py-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-[var(--color-text-muted)]">/</span>}
            {item.href && i < items.length - 1 ? (
              <a href={item.href} className="text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] transition-colors">
                {item.label}
              </a>
            ) : (
              <span className="text-[var(--color-navy)] font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
