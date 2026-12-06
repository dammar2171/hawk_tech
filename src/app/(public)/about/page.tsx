import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  Megaphone,
  PenTool,
  Smartphone,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | HawkTech",
  description:
    "HawkTech is an IT solutions and digital services company offering web development, mobile apps, graphic design, video editing and digital marketing.",
};

interface Offering {
  title: string;
  description: string;
  icon: LucideIcon;
}

const offerings: Offering[] = [
  {
    title: "Web Development",
    description: "Fast, responsive websites and web applications built around your business.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description: "Mobile apps that are simple to use and ready to grow with your audience.",
    icon: Smartphone,
  },
  {
    title: "Graphic Design",
    description: "Logos, branding and visuals that make your business look as good as it is.",
    icon: PenTool,
  },
  {
    title: "Video Editing",
    description: "Clean, engaging edits for promotions, social media and brand stories.",
    icon: Video,
  },
  {
    title: "Digital Marketing",
    description: "Practical online marketing that helps the right people find you.",
    icon: Megaphone,
  },
];

const principles = [
  {
    title: "Clear communication",
    text: "No jargon and no guesswork. You know what we are building, why, and when it will be ready.",
  },
  {
    title: "Built with care",
    text: "We pay attention to the details that people notice, and the ones they only feel: speed, clarity and ease of use.",
  },
  {
    title: "Your goals first",
    text: "Every decision, from design to code, starts with what your business needs to achieve.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="section-padding">
        <div className="container-main grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h1 className="max-w-[850px] text-[clamp(2.8rem,5.5vw,5.5rem)] font-medium leading-[1.08] tracking-[-0.055em] text-[#07133F]">
              Technology and creativity, working for your business.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-body-lg font-black">
              HawkTech is a new IT solutions and digital services company. We help
              businesses build their online presence with websites, mobile apps,
              design, video and marketing, all under one roof.
            </p>
            {/* <div className="mt-8 flex flex-wrap gap-3 font-black">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1945E8] px-6 py-3 text-body-sm font-medium text-white transition-colors duration-200 hover:bg-brand-blue-hover"
              >
                Contact us
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-[--brand-navy] px-6 py-3 text-body-sm font-medium text-[#1945E8] transition-colors duration-200 hover:border-[#1945E8] hover:text-[#1945E8]"
              >
                Our services
              </Link>
            </div> */}
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                src="/aboutUs.png"
                alt="The HawkTech team at work"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding bg-brand-navy" aria-labelledby="mission-heading">
        <div className="container-main grid gap-8 lg:grid-cols-12 lg:gap-16">
          <h2
            id="mission-heading"
            className="lg:col-span-4"
            style={{ color: "var(--brand-white)", fontWeight: "var(--weight-medium)" }}
          >
            Why we started
          </h2>
          <div
            className="space-y-6 text-body-lg lg:col-span-8"
            style={{ color: "rgba(255,255,255,0.78)" }}
          >
            <p style={{ color: "inherit" }}>
              Many businesses need a website, an app, a brand and a marketing plan,
              and end up coordinating several different providers to get them.
            </p>
            <p style={{ color: "inherit" }}>
              HawkTech brings these services together. One team understands your
              goals and delivers work that looks consistent and works well,
              from the first sketch to launch and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="section-padding" aria-labelledby="what-we-do-heading">
        <div className="container-main grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--navbar-height)+2rem)]">
              <h2
                id="what-we-do-heading"
                className="text-balance text-[#1945E8]"
                style={{ fontWeight: "var(--weight-medium)" }}
              >
                What we do
              </h2>
              <p className="mt-5 max-w-sm text-pretty font-normal text-body-lg" style={{ color: "var(--brand-text-secondary)" }}>
                HawkTech offers a range of services designed to help your business thrive in the digital landscape.
              </p>
            </div>
          </div>

          <ul className="border-t border-[var(--brand-border)] lg:col-span-8">
            {offerings.map(({ title, description, icon: Icon }) => (
              <li key={title} className="border-b border-[var(--brand-border)]">
                <Link
                  href="/services"
                  className="group flex items-start gap-5 py-6 sm:items-center sm:py-7"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-ice text-brand-navy transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className="block text-brand-navy"
                      style={{ fontSize: "var(--font-h5)", fontWeight: "var(--weight-semibold)" }}
                    >
                      {title}
                    </span>
                    <span
                      className="mt-1 block text-body-lg text-[var(--brand-text-secondary)] font-medium"
                      style={{ color: "var(--brand-text-secondary)" }}
                    >
                      {description}
                    </span>
                  </span>

                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section className="section-padding bg-brand-ice" aria-labelledby="principles-heading">
        <div className="container-main">
          <h2
            id="principles-heading"
            className="section-heading text-balance"
            style={{ fontWeight: "var(--weight-medium)" }}
          >
            How we approach every project
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {principles.map((item, index) => (
              <div key={item.title} className="pt-6">
                <p className="text-6xl font-bold tabular-nums text-[#1945E8]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3
                  className="mt-2 font-bold text-2xl mt-4"
                // style={{ fontSize: "var(--font-h4)", fontWeight: "var(--weight-medium)" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" aria-labelledby="about-cta-heading">
        <div className="container-main">
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl bg-brand-navy p-8 sm:p-12 md:flex-row md:items-center lg:p-16">
            <div className="max-w-xl">
              <h2
                id="about-cta-heading"
                className="text-balance"
                style={{ color: "var(--brand-white)", fontWeight: "var(--weight-medium)" }}
              >
                Have a project in mind?
              </h2>
              <p className="mt-4" style={{ color: "rgba(255,255,255,0.78)" }}>
                Tell us what you want to build. We will get back to you and talk
                through the best way to make it happen.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-body-sm font-medium text-brand-navy transition-colors duration-200 hover:bg-brand-ice"
            >
              Get in touch
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}