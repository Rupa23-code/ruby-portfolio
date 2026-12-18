import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Eye,
  Pencil,
  Upload,
  X,
} from 'lucide-react';
import {
  INITIAL_CERTIFICATE_SLOTS,
  type CertificateSlot,
} from '../data/portfolioData';

function isSafeHttpUrl(raw: string): boolean {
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
  const [slots, setSlots] = useState<CertificateSlot[]>(() => {
    try {
      const saved = localStorage.getItem('rupasri_certificate_slots');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 6) {
          return parsed;
        }
      }
    } catch {}
    return INITIAL_CERTIFICATE_SLOTS;
  });

  const [editingSlot, setEditingSlot] = useState<CertificateSlot | null>(null);
  const [viewingSlot, setViewingSlot] = useState<CertificateSlot | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEditingSlot(null);
        setViewingSlot(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const persistSlots = (next: CertificateSlot[]) => {
    setSlots(next);
    try {
      localStorage.setItem('rupasri_certificate_slots', JSON.stringify(next));
    } catch {
      // ignore storage quota errors if large images uploaded
    }
  };

  const handleImageUpload = (slotId: string, file: File | undefined) => {
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/avif'];
    if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setFormError('Please upload a PNG, JPG, WEBP, or AVIF image under 5MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string' || !reader.result.startsWith('data:image/')) return;
      setFormError('');
      const next = slots.map((slot) =>
        slot.id === slotId
          ? { ...slot, imageDataUrl: reader.result as string, fileName: file.name }
          : slot
      );
      persistSlots(next);
      if (editingSlot?.id === slotId) {
        setEditingSlot({ ...editingSlot, imageDataUrl: reader.result, fileName: file.name });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;
    const trimmedLink = editingSlot.credentialLink.trim();
    if (trimmedLink && !isSafeHttpUrl(trimmedLink)) {
      setFormError('Credential link must start with https:// or http://');
      return;
    }
    const updated = slots.map((s) =>
      s.id === editingSlot.id ? { ...editingSlot, credentialLink: trimmedLink } : s
    );
    persistSlots(updated);
    setEditingSlot(null);
    setFormError('');
  };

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
        <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
          CLICK ANY SLOT TO UPLOAD OR UPDATE CREDENTIAL
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {slots.map((slot, idx) => {
          const hasImage = Boolean(slot.imageDataUrl);
          const hasValidLink = isSafeHttpUrl(slot.credentialLink);

          return (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="flex flex-col justify-between border p-5 backdrop-blur-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: hasImage ? 'var(--border-accent)' : 'var(--border-hairline)',
              }}
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span style={{ color: 'var(--accent-bright)' }}>
                    {slot.title ? slot.title : slot.slotNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFormError('');
                      setEditingSlot(slot);
                    }}
                    className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
                    style={{ color: 'var(--text-secondary)' }}
                    aria-label={`Edit ${slot.slotNumber}`}
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit</span>
                  </button>
                </div>

                {/* Certificate Image Slot with Hover Magnification */}
                <div
                  className="group relative mt-4 aspect-[4/3] overflow-hidden border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  {hasImage && slot.imageDataUrl ? (
                    <img
                      src={slot.imageDataUrl}
                      alt={slot.title || slot.slotNumber}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center p-4 text-center transition-colors hover:opacity-90">
                      <Award className="mb-2 h-7 w-7" style={{ color: 'var(--accent-bright)' }} />
                      <span
                        className="font-mono text-xs font-medium tracking-wider"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        CERTIFICATE IMAGE: UPLOAD HERE
                      </span>
                      <span className="mt-1 font-mono text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                        PNG, JPG, WEBP
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => {
                          handleImageUpload(slot.id, e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  )}
                </div>

                {/* Structured Placeholder Metadata */}
                <dl
                  className="mt-4 space-y-2 border-t pt-4 font-mono text-xs"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex justify-between gap-3">
                    <dt style={{ color: 'var(--text-secondary)' }}>ISSUING ORGANIZATION:</dt>
                    <dd className="truncate text-right font-medium" style={{ color: 'var(--text-primary)' }}>
                      {slot.organization || '##'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt style={{ color: 'var(--text-secondary)' }}>YEAR:</dt>
                    <dd className="tabular-nums font-medium" style={{ color: 'var(--text-primary)' }}>
                      {slot.year || '##'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt style={{ color: 'var(--text-secondary)' }}>CREDENTIAL LINK:</dt>
                    <dd className="truncate text-right font-medium" style={{ color: 'var(--text-primary)' }}>
                      {hasValidLink ? (
                        <a
                          href={slot.credentialLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                          style={{ color: 'var(--accent-bright)' }}
                        >
                          <span>Verify</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        '##'
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Card Action Row */}
              <div className="mt-5 flex items-center gap-2 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={() => (hasImage ? setViewingSlot(slot) : setEditingSlot(slot))}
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

                {hasImage && slot.imageDataUrl && (
                  <a
                    href={slot.imageDataUrl}
                    download={slot.fileName || `${slot.id}.png`}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 border px-3 py-2 font-mono text-xs whitespace-nowrap transition-colors"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-canvas)',
                      color: 'var(--text-primary)',
                    }}
                    title="Download Certificate"
                    aria-label={`Download ${slot.title || slot.slotNumber}`}
                  >
                    <Download className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Edit / Upload Certificate Modal */}
      <AnimatePresence>
        {editingSlot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Edit ${editingSlot.slotNumber}`}
          >
            <form
              onSubmit={handleSaveSlot}
              className="w-full max-w-lg border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
              }}
            >
              <div
                className="flex items-center justify-between border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  Update {editingSlot.slotNumber}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingSlot(null)}
                  className="inline-flex h-8 w-8 items-center justify-center border"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                  aria-label="Close certificate editor"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    CERTIFICATE NAME
                  </label>
                  <input
                    type="text"
                    value={editingSlot.title}
                    onChange={(e) => setEditingSlot({ ...editingSlot, title: e.target.value })}
                    placeholder="e.g., Certified AppSec Practitioner"
                    className="mt-1.5 w-full border px-3 py-2 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                      ISSUING ORGANIZATION
                    </label>
                    <input
                      type="text"
                      value={editingSlot.organization}
                      onChange={(e) => setEditingSlot({ ...editingSlot, organization: e.target.value })}
                      placeholder="Organization"
                      className="mt-1.5 w-full border px-3 py-2 text-sm"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                      YEAR
                    </label>
                    <input
                      type="text"
                      value={editingSlot.year}
                      onChange={(e) => setEditingSlot({ ...editingSlot, year: e.target.value })}
                      placeholder="2026"
                      className="mt-1.5 w-full border px-3 py-2 text-sm tabular-nums"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    CREDENTIAL LINK
                  </label>
                  <input
                    type="url"
                    value={editingSlot.credentialLink}
                    onChange={(e) => setEditingSlot({ ...editingSlot, credentialLink: e.target.value })}
                    placeholder="https://..."
                    className="mt-1.5 w-full border px-3 py-2 font-mono text-xs"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    CERTIFICATE IMAGE
                  </label>
                  <label
                    className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 border border-dashed px-4 py-3 font-mono text-xs"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <Upload className="h-4 w-4" style={{ color: 'var(--accent-bright)' }} />
                    <span>{editingSlot.fileName || 'Select image file'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        handleImageUpload(editingSlot.id, e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                  </label>
                </div>

                {formError && <p className="font-mono text-xs text-rose-500">{formError}</p>}

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingSlot(null)}
                    className="min-h-[40px] border px-4 py-2 font-mono text-xs"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] px-5 py-2 font-mono text-xs font-semibold text-white"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    Save Credential
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Certificate Viewer */}
      <AnimatePresence>
        {viewingSlot && viewingSlot.imageDataUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={viewingSlot.title || viewingSlot.slotNumber}
          >
            <div
              className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border p-5 sm:p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-accent)',
              }}
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                    {viewingSlot.organization || viewingSlot.slotNumber} · {viewingSlot.year || '##'}
                  </p>
                  <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {viewingSlot.title || viewingSlot.slotNumber}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setViewingSlot(null)}
                  className="inline-flex h-9 w-9 items-center justify-center border"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                  aria-label="Close certificate viewer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <img
                src={viewingSlot.imageDataUrl}
                alt={viewingSlot.title || viewingSlot.slotNumber}
                className="max-h-[68vh] w-full border object-contain"
                style={{ borderColor: 'var(--border-hairline)' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
