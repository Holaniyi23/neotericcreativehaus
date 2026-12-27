import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/brand/R22 G30 B49 LOGO.png"
            alt="Neoteric Creative Haus"
            width={160}
            height={58}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/start-a-project"
          className="hidden md:inline-flex items-center px-6 py-3 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300"
        >
          Start a Project
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Open menu"
        >
          <span className="w-6 h-0.5 bg-[var(--color-navy)]" />
          <span className="w-6 h-0.5 bg-[var(--color-navy)]" />
          <span className="w-6 h-0.5 bg-[var(--color-navy)]" />
        </button>
      </nav>
    </header>
  );
}
