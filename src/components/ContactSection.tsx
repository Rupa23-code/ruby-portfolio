import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Terminal,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface TransmissionReceipt {
  transmissionId: string;
  receivedAt: string;
  recipient: string;
  emailDelivered: boolean;
  mailtoHref: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<TransmissionReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Failed to transmit message. Please try again.');
        return;
      }

      const submittedSubject = subject.trim();
      const submittedBody = `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`;
      const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        submittedSubject
      )}&body=${encodeURIComponent(submittedBody)}`;

      setReceipt({
        transmissionId: data.transmissionId,
        receivedAt: data.receivedAt,
        recipient: data.recipient,
        emailDelivered: Boolean(data.emailDelivered),
        mailtoHref,
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg('Network error while reaching transmission server. Please email rupx.21@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl border-t px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mb-12">
        <p className="font-mono text-xs tracking-widest" style={{ color: 'var(--accent-bright)' }}>
          06. DIRECT CHANNEL
        </p>
        <h2
          className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Establish a Secure Connection
        </h2>
        <p className="mt-3 max-w-2xl text-base" style={{ color: 'var(--text-secondary)' }}>
          Have a cybersecurity opportunity, collaboration or research discussion? Let&apos;s connect.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <aside
          className="flex flex-col justify-between border p-6 sm:p-8 lg:col-span-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div>
            <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
              Communication Endpoints
            </h3>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Direct channels for VAPT internships, security research discussions, and engineering collaborations.
            </p>

            <div className="mt-8 space-y-5">
              <div
                className="flex items-start justify-between gap-3 border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
                  <div>
                    <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-0.5 block text-sm font-medium underline-offset-4 hover:underline"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-8 items-center gap-1 border px-2.5 font-mono text-xs transition-colors"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                  aria-label="Copy email address"
                >
                  {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div
                className="flex items-start gap-3 border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    LINKEDIN
                  </p>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-sm font-medium underline-offset-4 hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {CONTACT_INFO.linkedinHandle}
                  </a>
                </div>
              </div>

              <div
                className="flex items-start gap-3 border-b pb-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <Github className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    GITHUB
                  </p>
                  <a
                    href={CONTACT_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 block text-sm font-medium underline-offset-4 hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {CONTACT_INFO.githubHandle}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-bright)' }} />
                <div>
                  <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                    LOCATION
                  </p>
                  <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Working Backend Contact Form */}
        <div
          className="border p-6 sm:p-8 lg:col-span-7"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-accent)',
          }}
        >
          {receipt ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex h-full flex-col justify-between space-y-6"
            >
              <div>
                <div className="flex items-center gap-2.5 font-mono text-xs" style={{ color: 'var(--accent-bright)' }}>
                  <Terminal className="h-4 w-4" />
                  <span>TRANSMISSION ACKNOWLEDGED</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {receipt.emailDelivered
                    ? 'Email Delivered to rupx.21@gmail.com'
                    : 'Inquiry Recorded — Send Directly via Email'}
                </h3>

                <div
                  className="mt-6 space-y-2 border p-5 font-mono text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-accent)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <p>&gt; Payload validated by server endpoint...</p>
                  <p>&gt; Transmission ID: {receipt.transmissionId}</p>
                  <p>&gt; Timestamp: {new Date(receipt.receivedAt).toLocaleString()}</p>
                  <p>&gt; Recipient: {receipt.recipient}</p>
                  <p style={{ color: 'var(--accent-bright)' }}>
                    &gt; Status:{' '}
                    {receipt.emailDelivered
                      ? 'EMAIL_DELIVERED'
                      : 'LOGGED_ON_SERVER (SMTP secret not configured — use Send via Email App below)'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={receipt.mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email App</span>
                </a>

                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="min-h-[44px] border px-5 py-2.5 font-mono text-xs font-medium tracking-wider"
                  style={{
                    borderColor: 'var(--border-accent)',
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Send Another Message
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs tracking-wider"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 min-h-[44px] w-full border px-3.5 py-2.5 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs tracking-wider"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-2 min-h-[44px] w-full border px-3.5 py-2.5 text-sm"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs tracking-wider"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship inquiry, VAPT collaboration, or security research"
                  className="mt-2 min-h-[44px] w-full border px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs tracking-wider"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={4000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding the opportunity or security discussion..."
                  className="mt-2 w-full border px-3.5 py-2.5 text-sm"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 font-mono text-xs text-rose-400"
                >
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                  SERVER-VALIDATED TRANSMISSION
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] items-center gap-2 px-6 py-3 font-mono text-xs font-semibold tracking-wider text-white whitespace-nowrap shrink-0 transition-opacity disabled:opacity-60"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'TRANSMITTING...' : '[ TRANSMIT MESSAGE ]'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
