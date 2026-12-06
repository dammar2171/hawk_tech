import React from 'react'
import { Check } from 'lucide-react'

interface TechnologiesProps {
  technologies: string[]
}

const Technologies = ({ technologies }: TechnologiesProps) => {
  return (
    <section className="section-padding bg-[var(--brand-white)]">
      <div className="container-main">
        <h2 className="text-3xl font-bold text-[var(--brand-navy)]">
          Tools and Technologies
        </h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <li
              key={tech}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-border)] px-4 py-2 text-sm font-semibold text-[var(--brand-navy)]"
            >
              <Check
                size={16}
                className="text-[var(--brand-blue)]"
                aria-hidden="true"
              />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Technologies