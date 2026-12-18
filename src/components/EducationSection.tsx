import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative z-10 mx-auto max-w-6xl border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
            02. SCHOLASTIC TRACK
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Academic Foundation
          </h2>
        </div>
        <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          VERIFIED ACADEMIC RECORD
        </p>
      </div>

      {/* Vertical Timeline with Glowing Nodes */}
      <div className="relative pl-8 sm:pl-12">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-3 left-3 w-[1px] sm:left-5"
          style={{ backgroundColor: 'var(--border-accent)' }}
        />

        <div className="space-y-8">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: idx === 0 ? 'var(--border-accent)' : 'var(--border-hairline)',
              }}
            >
              {/* Glowing Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[35px]"
                style={{
                  backgroundColor: 'var(--accent-bright)',
                  borderColor: 'var(--bg-canvas)',
                  boxShadow: '0 0 18px 3px var(--glow-accent)',
                }}
              />

              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span style={{ color: 'var(--accent-bright)' }}>{edu.index}</span>
                    <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>
                      ·
                    </span>
                    <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                      {edu.period}
                    </span>
                  </div>

                  <h3
                    className="mt-2 font-display text-xl font-bold sm:text-2xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {edu.degree}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    <GraduationCap className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
                    <span>
                      {edu.institution}
                      {edu.university ? ` · ${edu.university}` : ''}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {edu.focusNote}
                  </p>
                </div>

                {/* Prominent Academic Metric */}
                <div
                  className="shrink-0 border px-6 py-5 text-left lg:min-w-[180px] lg:text-right"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: idx === 0 ? 'var(--border-accent)' : 'var(--border-hairline)',
                  }}
                >
                  <p
                    className="font-mono text-xs tracking-widest uppercase"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {edu.metricLabel}
                  </p>
                  <p
                    className="mt-1 font-display text-4xl font-bold tracking-tight tabular-nums sm:text-5xl"
                    style={{ color: idx === 0 ? 'var(--accent-bright)' : 'var(--text-primary)' }}
                  >
                    {edu.metricValue}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
