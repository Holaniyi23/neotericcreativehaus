import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <p className="text-8xl font-bold text-[var(--color-brand-blue)]/30 mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-4">Page not found</h1>
        <p className="text-[var(--color-text-secondary)] mb-8 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
          Go Home
        </Link>
      </div>
    </section>
  );
}
