import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "@/data/social-links";

const footerLinks = {
  services: [
    { href: "/services/branding", label: "Brand & Creative" },
    { href: "/services/web-development", label: "Web Development" },
    { href: "/services/ecommerce", label: "E-commerce" },
    { href: "/services/software-development", label: "Software Development" },
    { href: "/services/ai-solutions", label: "AI Solutions" },
    { href: "/services/mobile-applications", label: "Mobile Applications" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "/work", label: "Our Work" },
    { href: "/labs", label: "Labs" },
    { href: "/contact", label: "Contact" },
    { href: "/start-a-project", label: "Start a Project" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-of-service", label: "Terms of Service" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Image
              src="/brand/R112 G153 B248 LOGO.png"
              alt="Neoteric Creative Haus"
              width={160}
              height={58}
              className="h-10 w-auto mb-6"
            />
            <p className="text-sm text-white/80 leading-relaxed max-w-xs">
              We turn bold ideas into brands, digital experiences and business
              solutions. From brand identity and websites to intelligent business
              systems.
            </p>
            <p className="text-sm text-[var(--color-brand-blue)] font-medium mt-4">
              Where bold ideas find Haus.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-blue)] mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-blue)] mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand-blue)] mb-6">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:neotericcreativehaus@gmail.com"
                  className="text-sm text-white/80 hover:text-white transition-colors duration-200"
                >
                  neotericcreativehaus@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-8">
              <Link
                href="/start-a-project"
                className="inline-flex items-center px-6 py-3 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/60">
            &copy; 2026 Neoteric Creative Haus. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-white/60 hover:text-white/80 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-[var(--color-brand-blue)] hover:border-[var(--color-brand-blue)] transition-all duration-300"
                aria-label={social.label}
              >
                <span className="text-xs" dangerouslySetInnerHTML={{ __html: social.icon }} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
