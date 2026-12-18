import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import {
  VERIFIED_CERTIFICATES,
  type VerifiedCertificate,
} from '../data/portfolioData';

function isSafeHttpUrl(raw?: string): boolean {
  if (!raw) return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function CertificatesSection() {
  const [viewingCert, setViewingCert] = useState<VerifiedCertificate | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setViewingCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="certificates"
      className="relative z-10 mx-auto max-w-6xl border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
            05. CREDENTIAL VAULT
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Verified Credentials
          </h2>
        </div>
        <p className="font-mono text-xs tabular-nums" style={{ color: 'var(--text-secondary)' }}>
          {VERIFIED_CERTIFICATES.length === 0
            ? 'CREDENTIAL ARCHIVE PENDING UPDATE'
            : `${VERIFIED_CERTIFICATES.length} VERIFIED CERTIFICATES`}
        </p>
      </div>

      {VERIFIED_CERTIFICATES.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center border p-10 text-center sm:p-14"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div
            className="mb-4 flex h-12 w-12 items-center justify-center border"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-accent)',
            }}
          >
            <Award className="h-5 w-5" style={{ color: 'var(--accent-bright)' }} />
          </div>
          <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
            Credentials Archive Updating Soon
          </h3>
          <p className="mt-2 max-w-md text-sm" style={{ color: 'var(--text-secondary)' }}>
            Verified training certificates and internship credentials will be published in this section shortly.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {VERIFIED_CERTIFICATES.map((cert, idx) => {
          const hasValidLink = isSafeHttpUrl(cert.credentialLink);
          const previewSrc = cert.previewHash
            ? `${cert.fileUrl}${cert.previewHash}`
            : cert.fileUrl;

          return (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="flex flex-col justify-between border p-5 backdrop-blur-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
              }}
            >
              <div>
                <div className="flex items-start justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold" style={{ color: 'var(--accent-bright)' }}>
                    {cert.title}
                  </span>
                  <span className="shrink-0 tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                    {cert.year}
                  </span>
                </div>

                {/* Certificate Preview with Hover Magnification */}
                <div
                  className="group relative mt-4 aspect-[4/3] overflow-hidden border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  {cert.fileType === 'image' ? (
                    <img
                      src={cert.fileUrl}
                      alt={`${cert.title} — ${cert.organization}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full bg-white/95 object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative h-full w-full overflow-hidden">
                      <iframe
                        src={`${previewSrc}${previewSrc.includes('#') ? '&' : '#'}toolbar=0&navpanes=0&scrollbar=0`}
                        title={`${cert.title} preview`}
                        className="pointer-events-none h-full w-full border-0 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute right-2 bottom-2 flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px]"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-accent)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        <FileText className="h-3 w-3" style={{ color: 'var(--accent-bright)' }} />
                        <span>PDF</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Certificate Metadata */}
                <dl
                  className="mt-4 space-y-2 border-t pt-4 font-mono text-xs"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex justify-between gap-3">
                    <dt style={{ color: 'var(--text-secondary)' }}>ORGANIZATION:</dt>
                    <dd className="truncate text-right font-medium" style={{ color: 'var(--text-primary)' }}>
                      {cert.organization}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt style={{ color: 'var(--text-secondary)' }}>YEAR:</dt>
                    <dd className="tabular-nums font-medium" style={{ color: 'var(--text-primary)' }}>
                      {cert.year}
                    </dd>
                  </div>
                  {cert.credentialId && (
                    <div className="flex justify-between gap-3">
                      <dt style={{ color: 'var(--text-secondary)' }}>CREDENTIAL ID:</dt>
                      <dd className="truncate text-right font-medium tabular-nums" style={{ color: 'var(--text-primary)' }}>
                        {cert.credentialId}
                      </dd>
                    </div>
                  )}
                  {hasValidLink && cert.credentialLink && (
                    <div className="flex justify-between gap-3">
                      <dt style={{ color: 'var(--text-secondary)' }}>VERIFY:</dt>
                      <dd className="truncate text-right font-medium">
                        <a
                          href={cert.credentialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                          style={{ color: 'var(--accent-bright)' }}
                        >
                          <span>Official Record</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Card Actions */}
              <div
                className="mt-5 flex items-center gap-2 border-t pt-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <button
                  type="button"
                  onClick={() => setViewingCert(cert)}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 border px-3 py-2 font-mono text-xs font-medium whitespace-nowrap transition-colors"
                  style={{
                    borderColor: 'var(--border-accent)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <Eye className="h-3.5 w-3.5" style={{ color: 'var(--accent-bright)' }} />
                  <span>View Certificate</span>
                </button>

                <a
                  href={cert.fileUrl}
                  download={cert.downloadName}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border px-3 py-2 font-mono text-xs whitespace-nowrap transition-colors"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--text-primary)',
                  }}
                  title="Download Certificate"
                  aria-label={`Download ${cert.title}`}
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          );
        })}
        </div>
      )}

      {/* Lightbox Certificate Viewer */}
      <AnimatePresence>
        {viewingCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={viewingCert.title}
          >
            <div
              className="flex max-h-[92vh] w-full max-w-4xl flex-col border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
              }}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                    {viewingCert.organization} · {viewingCert.year}
                  </p>
                  <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {viewingCert.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={viewingCert.fileUrl}
                    download={viewingCert.downloadName}
                    className="inline-flex h-9 items-center gap-1.5 border px-3 font-mono text-xs"
                    style={{
                      borderColor: 'var(--border-accent)',
                      backgroundColor: 'var(--bg-elevated)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewingCert(null)}
                    className="inline-flex h-9 w-9 items-center justify-center border"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                    aria-label="Close certificate viewer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {viewingCert.fileType === 'image' ? (
                <img
                  src={viewingCert.fileUrl}
                  alt={viewingCert.title}
                  className="max-h-[72vh] w-full border object-contain"
                  style={{ borderColor: 'var(--border-hairline)' }}
                />
              ) : (
                <iframe
                  src={
                    viewingCert.previewHash
                      ? `${viewingCert.fileUrl}${viewingCert.previewHash}`
                      : viewingCert.fileUrl
                  }
                  title={viewingCert.title}
                  className="h-[72vh] w-full border"
                  style={{ borderColor: 'var(--border-hairline)' }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
