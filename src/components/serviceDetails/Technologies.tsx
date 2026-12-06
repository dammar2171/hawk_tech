import { Code2, Layers3 } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiDavinciresolve,
  SiExpo,
  SiFirebase,
  SiFigma,
  SiGoogleads,
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiMeta,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  TbBrandAdobeAfterEffect,
  TbBrandAdobeIllustrator,
  TbBrandAdobePhotoshop,
  TbBrandAdobePremiere,
} from "react-icons/tb";

interface TechnologiesProps {
  technologies: string[];
}

const technologyIcons: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  React: SiReact,
  "React Native": SiReact,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  PostgreSQL: SiPostgresql,
  Expo: SiExpo,
  Firebase: SiFirebase,
  Figma: SiFigma,
  "Adobe Illustrator": TbBrandAdobeIllustrator,
  "Adobe Photoshop": TbBrandAdobePhotoshop,
  "Adobe Premiere Pro": TbBrandAdobePremiere,
  "After Effects": TbBrandAdobeAfterEffect,
  "DaVinci Resolve": SiDavinciresolve,
  "Meta Ads": SiMeta,
  "Google Ads": SiGoogleads,
  "Google Analytics": SiGoogleanalytics,
  "Search Console": SiGooglesearchconsole,
};

export default function Technologies({ technologies }: TechnologiesProps) {
  return (
    <section className="section-padding bg-[var(--brand-off-white)]">
      <div className="container-main">
        <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[var(--brand-ice)] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-blue)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-blue)]" />
              Our Tech Stack
            </span>
            <h2 className="text-balance text-3xl font-bold leading-tight text-[var(--brand-navy)] sm:text-4xl">
              The tools behind{" "}
              <span className="text-[var(--brand-blue)]">
                better digital experiences
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-[var(--brand-text-secondary)]">
              A dependable toolkit tailored to the needs of each project.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--brand-border)] bg-white px-4 py-2 text-sm font-semibold text-[var(--brand-navy)] shadow-sm">
            <Layers3
              size={17}
              className="text-[var(--brand-blue)]"
              aria-hidden="true"
            />
            {technologies.length} tools
          </span>
        </div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
          {technologies.map((tech) => {
            const Icon = technologyIcons[tech] ?? Code2;

            return (
              <li
                key={tech}
                className="group relative isolate flex min-h-36 flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-[var(--brand-border)] bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand-blue)]/40 hover:shadow-[var(--shadow-blue)] sm:min-h-40 sm:p-5"
              >
                <span className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-[var(--brand-blue)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand-ice)] text-[var(--brand-blue)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--brand-blue)] group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug text-[var(--brand-navy)] sm:text-base">
                  {tech}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
