import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Check,
  Eye,
  FileLock2,
  FolderLock,
  Lock,
  Pencil,
  X,
} from 'lucide-react';
import {
  DEFAULT_REPORT_COUNT,
  PROJECTS_LIST,
  type ProjectItem,
} from '../data/portfolioData';

const REPORT_PRIVACY_NOTICES: Record<string, { headline: string; detail: string }> = {
  'vips-vapt': {
    headline:
      "Hey, reports are meant to be secret. Interested in someone else's report? Why don't we try finding yours instead?",
    detail:
      'Every assessment stays strictly between the researcher and the target team. Reach out if you would like a security review for your own application.',
  },
  'mustek-assessment': {
    headline:
      "Privacy matters here, so I can't share the reports YET! Client findings stay locked behind responsible disclosure.",
    detail:
      'Only sanitized scope metadata is displayed publicly to protect infrastructure details and remediation timelines.',
  },
  'rugtek-research': {
    headline:
      "I can't share someone else's weaknesses or internal findings—security research runs on trust and confidentiality.",
    detail:
      'Curious about my VAPT methodology or want to collaborate on securing your web surface? Let’s connect directly.',
  },
};

export function ProjectsSection() {
  const [reportCount, setReportCount] = useState<string>(() => {
    try {
      return localStorage.getItem('rupasri_report_count') || DEFAULT_REPORT_COUNT;
    } catch {
      return DEFAULT_REPORT_COUNT;
    }
  });
  const [editingCount, setEditingCount] = useState(false);
  const [draftCount, setDraftCount] = useState(reportCount);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setArchiveOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openReportModal = (project: ProjectItem) => {
    setSelectedProject(project);
  };

  const saveReportCount = () => {
    const clean = draftCount.trim() || DEFAULT_REPORT_COUNT;
    setReportCount(clean);
    setEditingCount(false);
    try {
      localStorage.setItem('rupasri_report_count', clean);
    } catch {}
  };

  const scrollToContact = () => {
    setSelectedProject(null);
    setArchiveOpen(false);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
            04. VULNERABILITY ASSESSMENTS
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Research Archive
          </h2>
          <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
            Exploring vulnerabilities. Documenting findings. Improving security.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setArchiveOpen(true)}
          className="inline-flex min-h-[44px] items-center gap-2 border px-5 py-2.5 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors"
          style={{
            borderColor: 'var(--border-accent)',
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
          }}
        >
          <FolderLock className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
          <span>[ ENTER RESEARCH ARCHIVE ]</span>
        </button>
      </div>

      {/* Dashboard Hero Banner: Editable Report Count + Blurred Redacted Technical Document Preview */}
      <div
        className="relative mb-12 overflow-hidden border p-6 sm:p-10"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-accent)',
        }}
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Statistic Block */}
          <div className="relative z-10 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
                VERIFIED ARCHIVE METRIC
              </span>
              {!editingCount ? (
                <button
                  type="button"
                  onClick={() => {
                    setDraftCount(reportCount);
                    setEditingCount(true);
                  }}
                  aria-label="Edit report count"
                  className="inline-flex items-center gap-1 font-mono text-xs transition-opacity hover:opacity-80"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Pencil className="h-3 w-3" />
                  <span>Edit</span>
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={draftCount}
                    onChange={(e) => setDraftCount(e.target.value.slice(0, 12))}
                    aria-label="Report count value"
                    className="w-20 border px-2 py-0.5 font-mono text-xs"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <button
                    type="button"
                    onClick={saveReportCount}
                    aria-label="Save report count"
                    className="inline-flex h-6 w-6 items-center justify-center text-white"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span
                className="font-display text-5xl font-bold tracking-tight tabular-nums sm:text-6xl"
                style={{ color: 'var(--text-primary)' }}
              >
                {reportCount}
              </span>
              <span
                className="font-mono text-sm font-semibold tracking-wider uppercase"
                style={{ color: 'var(--accent-bright)' }}
              >
                SECURITY REPORTS
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Client-facing vulnerability reports remain strictly confidential. Summaries below use
              sanitized classifications and redacted technical layouts to protect assessment targets.
            </p>
          </div>

          {/* Blurred & Partially Concealed Overlapping Report Sheets */}
          <div className="group relative min-h-[240px] lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Back Sheet */}
              <div
                className="border p-5 transition-all duration-300 group-hover:translate-y-[-3px]"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span style={{ color: 'var(--accent-bright)' }}>DOC // VAPT-014</span>
                  <span style={{ color: 'var(--text-secondary)' }}>CONFIDENTIAL</span>
                </div>
                <p className="mt-3 font-mono text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  HTTP Request &amp; Session Audit
                </p>
                <div className="mt-3 space-y-2 select-none">
                  <div className="h-2.5 w-5/6 bg-current opacity-15 blur-[2px] transition-all duration-300 group-hover:blur-[0.5px]" />
                  <div className="h-2.5 w-full bg-current opacity-20" />
                  <div className="h-2.5 w-3/4 bg-current opacity-15 blur-[2px] transition-all duration-300 group-hover:blur-[0.5px]" />
                  <div
                    className="mt-3 inline-block px-2 py-0.5 font-mono text-[10px]"
                    style={{ backgroundColor: 'var(--accent-primary)', color: '#FFFFFF' }}
                  >
                    REDACTED // CLIENT SCOPE
                  </div>
                </div>
              </div>

              {/* Front Sheet */}
              <div
                className="border p-5 transition-all duration-300 group-hover:translate-y-[-3px]"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-accent)',
                }}
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span style={{ color: 'var(--accent-bright)' }}>DOC // SEC-015</span>
                  <span style={{ color: 'var(--text-secondary)' }}>RESTRICTED</span>
                </div>
                <p className="mt-3 font-mono text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Attack Surface &amp; Remediation Matrix
                </p>
                <div className="mt-3 space-y-2 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  <p className="blur-[2.5px] transition-all duration-300 group-hover:blur-none">
                    Endpoint: /api/v1/[redacted] · Vector: Auth Boundary
                  </p>
                  <p className="blur-[2.5px] transition-all duration-300 group-hover:blur-none">
                    Evidence: Request replay verified in Burp Suite
                  </p>
                  <p style={{ color: 'var(--accent-bright)' }}>
                    Hover preview · Sensitive identifiers masked
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Projects Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PROJECTS_LIST.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="flex flex-col justify-between border p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs">
                <span style={{ color: 'var(--accent-bright)' }}>{project.index}</span>
                <span style={{ color: 'var(--text-secondary)' }}>{project.classification}</span>
              </div>

              <h3
                className="mt-3 font-display text-xl font-bold leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.title}
              </h3>

              <p className="mt-1 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                {project.category}
              </p>

              {/* Redacted Evidence Miniature Frame */}
              <div
                className="mt-4 border p-3.5 font-mono text-[11px] leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-secondary)',
                }}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span style={{ color: 'var(--text-primary)' }}>REDACTED DOSSIER</span>
                  <FileLock2 className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
                </div>
                <p className="truncate blur-[1.5px] transition-all duration-200 hover:blur-none">
                  {project.redactedPreviewLines[0]}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {project.summary}
              </p>
            </div>

            <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                {project.tools.join(' · ')}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => openReportModal(project)}
                  className="inline-flex min-h-[40px] items-center gap-2 border px-4 py-2 font-mono text-xs font-medium tracking-wider whitespace-nowrap shrink-0 transition-colors"
                  style={{
                    borderColor: 'var(--border-accent)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Eye className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
                  <span>View Report</span>
                </button>

                <span className="font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Confidential
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Single Report Redacted Preview + Editable Link Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
              }}
            >
              <div
                className="flex items-start justify-between gap-4 border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                    {selectedProject.index} · {selectedProject.classification}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center border"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                  aria-label="Close report preview"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                {/* Confidentiality Notice */}
                <div
                  className="border p-5"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-accent)',
                  }}
                >
                  <div className="flex items-center gap-2 font-mono text-xs tracking-wider" style={{ color: 'var(--accent-bright)' }}>
                    <Lock className="h-3.5 w-3.5" />
                    <span>CONFIDENTIALITY NOTICE</span>
                  </div>
                  <p
                    className="mt-2.5 font-display text-lg font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {(REPORT_PRIVACY_NOTICES[selectedProject.id] || REPORT_PRIVACY_NOTICES['vips-vapt']).headline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {(REPORT_PRIVACY_NOTICES[selectedProject.id] || REPORT_PRIVACY_NOTICES['vips-vapt']).detail}
                  </p>
                </div>

                <div
                  className="space-y-2 border p-4 font-mono text-xs"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {selectedProject.redactedPreviewLines.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
                  <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    RESPONSIBLE DISCLOSURE POLICY
                  </span>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex min-h-[42px] items-center gap-2 px-5 py-2 font-mono text-xs font-semibold tracking-wider text-white whitespace-nowrap shrink-0"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <span>Find Vulnerabilities in Yours</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Research Archive Drawer Modal */}
      <AnimatePresence>
        {archiveOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Research Archive Index"
          >
            <div
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
              }}
            >
              <div
                className="flex items-center justify-between border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                    CLASSIFIED INDEX · {reportCount} SECURITY REPORTS
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    Research Archive Index
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setArchiveOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center border"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                  aria-label="Close research archive"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {PROJECTS_LIST.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between gap-4 border p-4 sm:flex-row sm:items-center"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div>
                      <p className="font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                        {p.index} · {p.category}
                      </p>
                      <h4 className="mt-1 font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {p.title}
                      </h4>
                      <p className="mt-1 font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {p.classification}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setArchiveOpen(false);
                        openReportModal(p);
                      }}
                      className="min-h-[40px] border px-4 py-2 font-mono text-xs whitespace-nowrap shrink-0"
                      style={{
                        borderColor: 'var(--border-accent)',
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      Inspect Summary
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
