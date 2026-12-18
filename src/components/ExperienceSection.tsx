import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 mx-auto max-w-6xl border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
            03. SECURITY ASSIGNMENTS
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Field Experience / Operations Log
          </h2>
        </div>
        <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          INTERNSHIPS &amp; RESEARCH ENGAGEMENTS
        </p>
      </div>

      <div className="relative pl-8 sm:pl-12">
        <motion.div
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-3 bottom-3 left-3 w-[1px] origin-top sm:left-5"
          style={{ backgroundColor: 'var(--border-accent)' }}
        />

        <div className="space-y-6">
          {EXPERIENCE_LIST.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[25px] h-3.5 w-3.5 rounded-full border sm:-left-[35px]"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  borderColor: 'var(--bg-canvas)',
                  boxShadow: '0 0 14px 2px var(--glow-accent)',
                }}
              />

              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-start gap-4">
                  {/* Subtle Typographic Organization Identity Placeholder */}
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center border font-mono text-sm font-semibold tracking-wider"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent-bright)',
                    }}
                    aria-hidden="true"
                  >
                    {exp.monogram}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span style={{ color: 'var(--accent-bright)' }}>{exp.index}</span>
                      <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>
                        ·
                      </span>
                      <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                        {exp.period}
                      </span>
                    </div>

                    <h3
                      className="mt-1.5 font-display text-xl font-bold sm:text-2xl"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {exp.company}
                    </h3>

                    <div
                      className="mt-1 flex items-center gap-2 text-sm font-medium"
                      style={{ color: 'var(--accent-bright)' }}
                    >
                      <Briefcase className="h-3.5 w-3.5 shrink-0" />
                      <span>{exp.role}</span>
                    </div>
                  </div>
                </div>

                <span
                  className="font-mono text-xs md:text-right"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {exp.scopeNote}
                </span>
              </div>

              <p
                className="mt-5 border-t pt-4 text-sm leading-relaxed sm:text-base"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                {exp.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
