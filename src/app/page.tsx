export default function Home() {
  return (
    <>
      {/* SECTION 01 — HERO */}
      <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-6">
                Creative &amp; Technology Agency
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-[var(--color-navy)] mb-8">
                We turn bold ideas into brands, digital experiences and business
                solutions.
              </h1>
              <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mb-10">
                From brand identity and websites to intelligent business systems,
                we help ambitious businesses move forward.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/work"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300"
                >
                  Explore Our Work
                </a>
                <a
                  href="/start-a-project"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[var(--color-navy)] text-[var(--color-navy)] text-sm font-semibold hover:bg-[var(--color-navy)] hover:text-white transition-all duration-300"
                >
                  Start a Project
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 hidden lg:flex justify-end">
              <div className="relative w-full max-w-md aspect-square bg-[var(--color-warm-neutral)] flex items-center justify-center">
                <div className="absolute inset-8 border border-[var(--color-brand-blue)]/30" />
                <div className="text-center px-8">
                  <p className="text-6xl font-bold text-[var(--color-navy)] mb-2">
                    Haus
                  </p>
                  <p className="text-sm tracking-widest uppercase text-[var(--color-text-muted)]">
                    Where bold ideas find
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — INTRODUCTION */}
      <section className="py-24 lg:py-32 bg-[var(--color-warm-neutral)]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)] leading-tight">
                More than creative. Built for progress.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                Neoteric Creative Haus combines strategy, design and technology
                to help businesses solve problems and create opportunities. We
                believe that great work happens when creative thinking meets
                technical precision.
              </p>
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                From brand identity and websites to intelligent business systems,
                we build digital experiences that are not just visually striking
                but genuinely useful for the businesses we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — SELECTED WORK */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
                Selected Work
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)]">
                Projects that move businesses forward.
              </h2>
            </div>
            <a
              href="/work"
              className="mt-6 md:mt-0 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-brand-blue)] transition-colors"
            >
              View all work &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Project 1 */}
            <a href="/work/restaurant-system" className="group block">
              <div className="aspect-[4/3] bg-[var(--color-warm-neutral)] flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--color-navy)]/5 group-hover:bg-[var(--color-navy)]/10 transition-colors" />
                <span className="text-2xl font-bold text-[var(--color-navy)]/30">
                  Restaurant System
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">
                Neoteric Restaurant System
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-2">
                Flagship product — Customer website, admin dashboard, POS, KDS &amp; AI
              </p>
            </a>

            {/* Project 2 */}
            <a href="/work/smash-brothers" className="group block">
              <div className="aspect-[4/3] bg-[var(--color-warm-neutral)] flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--color-navy)]/5 group-hover:bg-[var(--color-navy)]/10 transition-colors" />
                <span className="text-2xl font-bold text-[var(--color-navy)]/30">
                  Smash Brothers
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">
                Smash Brothers Florida
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-2">
                Restaurant website redesign concept — Premium presentation &amp; online ordering
              </p>
            </a>

            {/* Project 3 */}
            <a href="/work/church-connect" className="group block">
              <div className="aspect-[4/3] bg-[var(--color-warm-neutral)] flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--color-navy)]/5 group-hover:bg-[var(--color-navy)]/10 transition-colors" />
                <span className="text-2xl font-bold text-[var(--color-navy)]/30">
                  Church Connect
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">
                Church Connect
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-2">
                Church-focused mobile application — Product concept
              </p>
            </a>

            {/* Project 4 */}
            <a href="/work" className="group block">
              <div className="aspect-[4/3] bg-[var(--color-warm-neutral)] flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[var(--color-navy)]/5 group-hover:bg-[var(--color-navy)]/10 transition-colors" />
                <span className="text-2xl font-bold text-[var(--color-navy)]/30">
                  Branding
                </span>
              </div>
              <h3 className="text-xl font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">
                Brand Identity Projects
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-2">
                Logo design, visual identity systems &amp; brand guidelines
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 04 — SERVICES */}
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
              Services
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Three divisions. One unified approach.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Brand & Creative */}
            <div className="border border-white/10 p-8 lg:p-10 hover:border-[var(--color-brand-blue)] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">
                Brand &amp; Creative
              </h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Strategy, identity and visual systems that give businesses a
                distinctive presence.
              </p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Brand strategy</li>
                <li>Logo design</li>
                <li>Visual identity systems</li>
                <li>Graphic design</li>
                <li>Social media management</li>
                <li>Marketing creatives</li>
              </ul>
            </div>

            {/* Websites & Digital Commerce */}
            <div className="border border-white/10 p-8 lg:p-10 hover:border-[var(--color-brand-blue)] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">
                Websites &amp; Digital Commerce
              </h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                High-performance websites and e-commerce platforms built for
                conversion.
              </p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Business website development</li>
                <li>Website redesign</li>
                <li>E-commerce development</li>
                <li>Shopify &amp; WooCommerce</li>
                <li>Restaurant websites</li>
                <li>Online ordering systems</li>
              </ul>
            </div>

            {/* Software & AI Solutions */}
            <div className="border border-white/10 p-8 lg:p-10 hover:border-[var(--color-brand-blue)] transition-colors duration-300">
              <h3 className="text-2xl font-bold text-white mb-4">
                Software &amp; AI Solutions
              </h3>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Custom software, AI assistants and automation that transform
                operations.
              </p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>Custom business software</li>
                <li>AI website assistants</li>
                <li>AI-powered workflows</li>
                <li>Restaurant management systems</li>
                <li>Point-of-sale systems</li>
                <li>Mobile application development</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — WHY NEOTERIC */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
                Why Neoteric
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)]">
                Creative and technical expertise under one roof.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: "Creative & Technical",
                    desc: "Design and development expertise in a single team, ensuring seamless execution.",
                  },
                  {
                    title: "Business-Focused",
                    desc: "Every decision is tied to business outcomes, not just aesthetics.",
                  },
                  {
                    title: "AI Integration",
                    desc: "AI-powered solutions that automate workflows and enhance customer experiences.",
                  },
                  {
                    title: "Custom Experiences",
                    desc: "No templates. Every project is built from the ground up for your specific needs.",
                  },
                  {
                    title: "Collaborative Delivery",
                    desc: "Transparent communication and structured processes throughout every project.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-[var(--color-brand-blue)] pl-6">
                    <h3 className="text-lg font-bold text-[var(--color-navy)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — INDUSTRIES */}
      <section className="py-24 lg:py-32 bg-[var(--color-warm-neutral)]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
              Industries
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)]">
              We work across sectors.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              "Restaurants & Hospitality",
              "Churches & Religious Organizations",
              "E-commerce Businesses",
              "Startups & Entrepreneurs",
              "Established Businesses",
            ].map((industry) => (
              <div
                key={industry}
                className="bg-white p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <p className="text-sm font-semibold text-[var(--color-navy)]">
                  {industry}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — OUR PROCESS */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
              Our Process
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)]">
              Six stages. One clear path.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Discover",
                desc: "We learn about your business, goals and challenges through structured discovery sessions.",
              },
              {
                step: "02",
                title: "Define",
                desc: "We establish scope, strategy and a clear roadmap for the project.",
              },
              {
                step: "03",
                title: "Design",
                desc: "We create visual concepts, wireframes and prototypes for review.",
              },
              {
                step: "04",
                title: "Develop",
                desc: "We build the solution with clean code, rigorous testing and quality assurance.",
              },
              {
                step: "05",
                title: "Deploy",
                desc: "We launch with careful monitoring, optimization and performance checks.",
              },
              {
                step: "06",
                title: "Deliver & Drive",
                desc: "We hand over, train your team and provide ongoing support for growth.",
              },
            ].map((item) => (
              <div key={item.step} className="group">
                <span className="text-5xl font-bold text-[var(--color-brand-blue)]/30 group-hover:text-[var(--color-brand-blue)] transition-colors">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold text-[var(--color-navy)] mt-2 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — CASE STUDIES */}
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
              Case Studies
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Real projects. Real challenges.
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="border border-white/10 p-8 lg:p-10">
              <h3 className="text-xl font-bold text-white mb-4">
                Neoteric Restaurant System
              </h3>
              <p className="text-sm text-white/70 mb-4">
                <span className="text-[var(--color-brand-blue)] font-semibold">
                  Challenge:
                </span>{" "}
                Restaurants need unified systems for online ordering, kitchen
                management and point-of-sale operations.
              </p>
              <p className="text-sm text-white/70 mb-4">
                <span className="text-[var(--color-brand-blue)] font-semibold">
                  Solution:
                </span>{" "}
                A complete restaurant management platform with customer website,
                admin dashboard, POS interface, kitchen display system and AI
                integration.
              </p>
              <p className="text-sm text-white/70">
                <span className="text-[var(--color-brand-blue)] font-semibold">
                  Deliverables:
                </span>{" "}
                Customer website, admin dashboard, POS, KDS, restaurant operations
                module, AI assistant.
              </p>
            </div>
            <div className="border border-white/10 p-8 lg:p-10">
              <h3 className="text-xl font-bold text-white mb-4">
                Smash Brothers Florida
              </h3>
              <p className="text-sm text-white/70 mb-4">
                <span className="text-[var(--color-brand-blue)] font-semibold">
                  Challenge:
                </span>{" "}
                A restaurant needing a premium digital presence and modern online
                ordering experience.
              </p>
              <p className="text-sm text-white/70 mb-4">
                <span className="text-[var(--color-brand-blue)] font-semibold">
                  Solution:
                </span>{" "}
                A visual redesign concept with premium restaurant presentation,
                online ordering opportunity and AI website assistance.
              </p>
              <p className="text-sm text-white/70">
                <span className="text-[var(--color-brand-blue)] font-semibold">
                  Note:
                </span>{" "}
                Presented as a concept/redesign proposal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — INSIGHTS */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-4">
                Insights
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-navy)]">
                Thinking that moves you forward.
              </h2>
            </div>
            <a
              href="/insights"
              className="mt-6 md:mt-0 text-sm font-semibold text-[var(--color-navy)] hover:text-[var(--color-brand-blue)] transition-colors"
            >
              Read all insights &rarr;
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "How AI is transforming small business operations",
                category: "AI & Technology",
              },
              {
                title: "Why your restaurant needs more than a menu website",
                category: "Web Development",
              },
              {
                title: "Building a brand identity that actually works",
                category: "Branding",
              },
            ].map((article) => (
              <a key={article.title} href="/insights" className="group block">
                <div className="aspect-[16/9] bg-[var(--color-warm-neutral)] mb-4" />
                <p className="text-xs font-semibold tracking-widest uppercase text-[var(--color-brand-blue)] mb-2">
                  {article.category}
                </p>
                <h3 className="text-lg font-bold text-[var(--color-navy)] group-hover:text-[var(--color-brand-blue)] transition-colors">
                  {article.title}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA */}
      <section className="py-24 lg:py-32 bg-[var(--color-navy)] text-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Have something in mind? Let&apos;s make it happen.
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-10">
            Whether you need a new brand, a website, or a custom software
            solution, we are ready to help you move forward.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/start-a-project"
              className="inline-flex items-center justify-center px-8 py-4 bg-[var(--color-brand-blue)] text-[var(--color-navy)] text-sm font-semibold hover:bg-white transition-all duration-300"
            >
              Start a Project
            </a>
            <a
              href="mailto:neotericcreativehaus@gmail.com"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white text-sm font-semibold hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
