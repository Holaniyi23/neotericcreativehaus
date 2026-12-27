"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const serviceLinks = [
  { href: "/services/branding", label: "Brand & Creative" },
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/ecommerce", label: "E-commerce" },
  { href: "/services/software-development", label: "Software Development" },
  { href: "/services/ai-solutions", label: "AI Solutions" },
  { href: "/services/mobile-applications", label: "Mobile Applications" },
];

const industryLinks = [
  { href: "/industries/restaurants", label: "Restaurants" },
  { href: "/industries/churches", label: "Churches" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setIndustriesOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 " +
        (scrolled ? "bg-white/98 backdrop-blur-md shadow-sm border-b border-[var(--color-border)]" : "bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]")
      }
    >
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

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className={"text-sm font-medium transition-colors duration-200 " + (isActive("/") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
            Home
          </Link>

          {/* Services dropdown */}
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button className={"text-sm font-medium transition-colors duration-200 flex items-center gap-1 " + (pathname.startsWith("/services") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
              Services
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {servicesOpen && (
              <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-[var(--color-border)] shadow-lg py-2">
                <Link href="/services" className="block px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] hover:bg-[var(--color-warm-neutral)] transition-colors">
                  All Services
                </Link>
                {serviceLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] hover:bg-[var(--color-warm-neutral)] transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/work" className={"text-sm font-medium transition-colors duration-200 " + (isActive("/work") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
            Our Work
          </Link>

          {/* Industries dropdown */}
          <div className="relative" onMouseEnter={() => setIndustriesOpen(true)} onMouseLeave={() => setIndustriesOpen(false)}>
            <button className={"text-sm font-medium transition-colors duration-200 flex items-center gap-1 " + (pathname.startsWith("/industries") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
              Industries
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {industriesOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-[var(--color-border)] shadow-lg py-2">
                {industryLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="block px-4 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] hover:bg-[var(--color-warm-neutral)] transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/about" className={"text-sm font-medium transition-colors duration-200 " + (isActive("/about") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
            About
          </Link>
          <Link href="/insights" className={"text-sm font-medium transition-colors duration-200 " + (isActive("/insights") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
            Insights
          </Link>
          <Link href="/contact" className={"text-sm font-medium transition-colors duration-200 " + (isActive("/contact") ? "text-[var(--color-navy)] font-semibold" : "text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]")}>
            Contact
          </Link>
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
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={"w-6 h-0.5 bg-[var(--color-navy)] transition-all duration-300 " + (mobileOpen ? "rotate-45 translate-y-2" : "")} />
          <span className={"w-6 h-0.5 bg-[var(--color-navy)] transition-all duration-300 " + (mobileOpen ? "opacity-0" : "")} />
          <span className={"w-6 h-0.5 bg-[var(--color-navy)] transition-all duration-300 " + (mobileOpen ? "-rotate-45 -translate-y-2" : "")} />
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[var(--color-border)] px-6 py-6 space-y-4">
          <Link href="/" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]">Home</Link>
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-2">Services</p>
            {serviceLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block py-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] pl-4">
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/work" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]">Our Work</Link>
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-2">Industries</p>
            {industryLinks.map((link) => (
              <Link key={link.href} href={link.href} className="block py-1 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-navy)] pl-4">
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/about" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]">About</Link>
          <Link href="/insights" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]">Insights</Link>
          <Link href="/contact" className="block text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-navy)]">Contact</Link>
          <Link href="/start-a-project" className="block text-sm font-semibold text-white bg-[var(--color-navy)] px-4 py-3 text-center hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all">
            Start a Project
          </Link>
        </div>
      )}
    </header>
  );
}
