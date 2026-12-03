import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cloud,
  Code,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Shield,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/service" },
  { label: "Contact", href: "/contact" },
];

const services = [
  {
    icon: Code,
    title: "Web Engineering",
    text: "Fast, accessible product interfaces built on modern React and Next.js foundations.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    text: "Resilient infrastructure, automated pipelines and zero-downtime deployments.",
  },
  {
    icon: Shield,
    title: "Security Audits",
    text: "Threat modelling and hardening so your data stays protected at every layer.",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    text: "Dashboards and pipelines that turn raw events into decisions you can trust.",
  },
  {
    icon: Layers,
    title: "Product Design",
    text: "Design systems and flows that make complex products feel effortless to use.",
  },
  {
    icon: Zap,
    title: "AI Automation",
    text: "Ship intelligent workflows that save your team hours of repetitive work.",
  },
];

const stats = [
  { value: "12+", label: "Years building" },
  { value: "240", label: "Projects shipped" },
  { value: "98%", label: "Client retention" },
  { value: "35", label: "Engineers on team" },
];

const checklist = [
  "Senior engineers on every project, no hand-offs",
  "Transparent sprint planning and weekly demos",
  "Security and performance baked in from day one",
  "Flexible engagement — team extension or fixed scope",
];

const testimonials = [
  {
    quote:
      "HawkTech rebuilt our platform in eight weeks. Load times dropped 60% and our churn followed.",
    name: "Amara Okafor",
    role: "VP Product, Northwind",
  },
  {
    quote:
      "The most dependable engineering partner we've worked with. Clear communication, zero drama.",
    name: "Daniel Reyes",
    role: "CTO, Lumen Labs",
  },
  {
    quote:
      "They understood our compliance needs and delivered without cutting a single corner.",
    name: "Priya Nair",
    role: "Head of Ops, Atlas Bank",
  },
];

const chartBars = [42, 68, 35, 82, 55, 92, 73];

const currentYear = new Date().getFullYear();

const HomePage = () => {
  return (
    <div className="min-h-screen bg-brand-off-white">
      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
        <div className="container-main flex h-[var(--navbar-height)] items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand-blue text-white shadow-[var(--shadow-blue)]">
              <Sparkles className="size-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-brand-navy">
              Hawk<span className="text-brand-blue">Tech</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-text-secondary transition-colors hover:text-brand-navy"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-semibold text-brand-text-secondary transition-colors hover:text-brand-navy"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-hover"
            >
              Get started
            </Link>
          </div>

          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-lg border border-border text-brand-navy md:hidden"
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 -right-24 size-[28rem] rounded-full bg-brand-blue/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-brand-blue-light blur-3xl" />

        <div className="container-main section-padding relative">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-blue-light px-4 py-1.5 text-sm font-semibold text-brand-blue-dark">
                <Rocket className="size-4" />
                Trusted by teams worldwide
              </span>

              <h1 className="mt-6 text-brand-navy">
                Software that moves your
                <span className="text-brand-blue"> business forward</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-brand-text-secondary">
                HawkTech designs, builds and runs digital products for ambitious
                teams — from first prototype to planet-scale infrastructure.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-blue)] transition-colors hover:bg-brand-blue-hover"
                >
                  Start a project
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/service"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-ice"
                >
                  Explore services
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-8 border-t border-border pt-6">
                <div>
                  <p className="text-2xl font-bold text-brand-navy">4.9/5</p>
                  <p className="text-sm text-brand-text-muted">Avg. client rating</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="text-2xl font-bold text-brand-navy">240+</p>
                  <p className="text-sm text-brand-text-muted">Products delivered</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="text-2xl font-bold text-brand-navy">24/7</p>
                  <p className="text-sm text-brand-text-muted">Support coverage</p>
                </div>
              </div>
            </div>

            {/* Dashboard mock */}
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand-blue/10 blur-2xl" />
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                <div className="flex items-center gap-1.5 border-b border-border bg-brand-ice px-4 py-3">
                  <span className="size-2.5 rounded-full bg-brand-error" />
                  <span className="size-2.5 rounded-full bg-brand-warning" />
                  <span className="size-2.5 rounded-full bg-brand-success" />
                  <span className="ml-3 flex items-center gap-1.5 text-xs text-brand-text-muted">
                    <Lock className="size-3" />
                    app.hawktech.io
                  </span>
                </div>

                <div className="space-y-5 p-5">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Revenue", value: "$48.2k" },
                      { label: "Users", value: "12.4k" },
                      { label: "Uptime", value: "99.9%" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-border bg-brand-off-white p-3"
                      >
                        <p className="text-xs text-brand-text-muted">{item.label}</p>
                        <p className="mt-1 text-lg font-bold text-brand-navy">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-border bg-brand-off-white p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-semibold text-brand-navy">
                        Weekly growth
                      </p>
                      <span className="rounded-full bg-brand-success/10 px-2 py-0.5 text-xs font-semibold text-brand-success">
                        +18.6%
                      </span>
                    </div>
                    <div className="flex h-28 items-end gap-2">
                      {chartBars.map((height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-md bg-brand-blue/80 transition-colors hover:bg-brand-blue"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-xl">
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-success/10 text-brand-success">
                  <CheckCircle2 className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Deploy passed</p>
                  <p className="text-xs text-brand-text-muted">2 minutes ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}
      <section className="border-y border-border bg-background">
        <div className="container-main flex flex-col items-center gap-6 py-8 md:flex-row md:justify-between">
          <p className="text-xs font-semibold tracking-widest text-brand-text-muted uppercase">
            Powering teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-brand-text-muted">
            {["Northwind", "Lumen", "Atlas", "Vertex", "Orbit"].map((brand) => (
              <span key={brand} className="text-lg font-bold tracking-tight">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold tracking-widest text-brand-blue uppercase">
              What we do
            </span>
            <h2 className="mt-3 text-brand-navy">Everything you need to ship</h2>
            <p className="mt-4 text-brand-text-secondary">
              One partner across design, engineering and operations — so nothing
              falls between the cracks.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="group rounded-2xl border border-border bg-background p-7 transition-all hover:-translate-y-1 hover:border-brand-blue/30 hover:shadow-[var(--shadow-blue)]"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brand-blue-light text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-brand-navy">{service.title}</h3>
                  <p className="mt-2 text-brand-text-secondary">{service.text}</p>
                  <Link
                    href="/service"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-blue-hover"
                  >
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURE SPLIT ================= */}
      <section className="bg-brand-ice">
        <div className="container-main section-padding">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <span className="text-sm font-semibold tracking-widest text-brand-blue uppercase">
                Why HawkTech
              </span>
              <h2 className="mt-3 text-brand-navy">
                A team that treats your product like our own
              </h2>
              <p className="mt-4 text-brand-text-secondary">
                We embed with your team, share context openly and measure success
                by the outcomes you care about — not hours billed.
              </p>

              <ul className="mt-8 space-y-4">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-success" />
                    <span className="text-brand-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
              >
                Meet the team
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="order-1 grid gap-5 sm:grid-cols-2 lg:order-2">
              {[
                { icon: Users, label: "Embedded teams", value: "Dedicated squads that scale with you" },
                { icon: Globe, label: "Global delivery", value: "Follow-the-sun coverage" },
                { icon: Lock, label: "Secure by default", value: "SOC 2 aligned practices" },
                { icon: Zap, label: "Fast turnaround", value: "First release in weeks" },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="rounded-2xl border border-border bg-background p-6 shadow-sm"
                  >
                    <span className="flex size-11 items-center justify-center rounded-lg bg-brand-blue text-white">
                      <Icon className="size-5" />
                    </span>
                    <p className="mt-4 font-semibold text-brand-navy">{card.label}</p>
                    <p className="mt-1 text-sm text-brand-text-muted">{card.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="bg-brand-navy">
        <div className="container-main grid grid-cols-2 gap-8 py-16 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 text-sm text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold tracking-widest text-brand-blue uppercase">
              Testimonials
            </span>
            <h2 className="mt-3 text-brand-navy">Loved by the teams we build with</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col rounded-2xl border border-border bg-background p-7"
              >
                <div className="flex gap-0.5 text-brand-warning">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-brand-text-secondary">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-blue-light font-semibold text-brand-blue-dark">
                    {item.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-brand-navy">{item.name}</p>
                    <p className="text-xs text-brand-text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="pb-20 md:pb-28">
        <div className="container-main">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy to-brand-blue-dark px-8 py-16 text-center md:px-16">
            <div className="pointer-events-none absolute -top-20 -right-16 size-72 rounded-full bg-brand-blue/30 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-white">Ready to build something great?</h2>
              <p className="mt-4 text-white/70">
                Tell us about your project. We&apos;ll get back within one business
                day with a plan to move forward.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-blue-light"
                >
                  Book a call
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="size-4" />
                  Send a message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-border bg-background">
        <div className="container-main py-12">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Link href="/" className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg bg-brand-blue text-white">
                  <Sparkles className="size-5" />
                </span>
                <span className="text-lg font-bold text-brand-navy">
                  Hawk<span className="text-brand-blue">Tech</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm text-brand-text-secondary">
                Engineering partner for teams building what&apos;s next.
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold text-brand-navy">Company</p>
              <ul className="mt-4 space-y-2 text-sm text-brand-text-secondary">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-brand-blue">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-brand-navy">Services</p>
              <ul className="mt-4 space-y-2 text-sm text-brand-text-secondary">
                {services.slice(0, 4).map((service) => (
                  <li key={service.title}>
                    <Link href="/service" className="transition-colors hover:text-brand-blue">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm font-semibold text-brand-navy">Contact</p>
              <ul className="mt-4 space-y-3 text-sm text-brand-text-secondary">
                <li className="flex items-center gap-2">
                  <Mail className="size-4 text-brand-blue" />
                  hello@hawktech.io
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="size-4 text-brand-blue" />
                  +1 (555) 019-2834
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="size-4 text-brand-blue" />
                  Remote-first · Worldwide
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-brand-text-muted md:flex-row">
            <p>© {currentYear} HawkTech. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/about" className="transition-colors hover:text-brand-blue">
                Privacy
              </Link>
              <Link href="/about" className="transition-colors hover:text-brand-blue">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
