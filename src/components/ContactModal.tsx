import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Check, Copy, Loader2, Mail, Send, X } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

const STUDIO_EMAIL = 'johnreyllim@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${STUDIO_EMAIL}`;

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Book Interior and Layout Design');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    `[${service}] Project Inquiry from ${name || 'Portfolio Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`,
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || sending) return;

    setSending(true);
    setErrorMessage(null);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
          _subject: `New ${service} Inquiry from ${name.trim()}`,
          _replyto: email.trim(),
          _template: 'table',
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isSuccess =
        response.ok && result.success !== false && result.success !== 'false';

      if (isSuccess) {
        setSubmitted(true);
      } else {
        setErrorMessage(
          result.message ||
            'Could not send automatically right now. Please try again or email directly below.',
        );
      }
    } catch {
      setErrorMessage(
        'Network error while sending message. Please try again or send directly via email.',
      );
    } finally {
      setSending(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSending(false);
    setErrorMessage(null);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={handleResetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 text-[#D7E2EA] shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close contact dialog"
              className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/25 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
            >
              <X className="h-5 w-5" />
            </button>

            <h2
              id="contact-modal-title"
              className="hero-heading pr-10 text-3xl font-black uppercase leading-none tracking-tight sm:text-4xl"
            >
              Start a Project
            </h2>
            <p className="mt-2 text-sm font-light text-[#D7E2EA]/75">
              Share your timeline and vision, or reach out directly by email.
            </p>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#D7E2EA]/15 bg-[#141414] px-4 py-3">
              <div className="flex items-center gap-2.5 text-sm">
                <Mail className="h-4 w-4 text-[#D7E2EA]/70" />
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="font-normal text-[#D7E2EA] underline-offset-4 hover:underline"
                >
                  {STUDIO_EMAIL}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D7E2EA]/25 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#D7E2EA]/20 bg-[#141414] p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0C0C0C]">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-bold uppercase tracking-wide text-white">
                  Inquiry Sent
                </h3>
                <p className="mt-2 text-sm font-light text-[#D7E2EA]/75">
                  Thanks, {name}. Your {service.toLowerCase()} inquiry has been sent to John and
                  he will reply to {email} shortly.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 cursor-pointer rounded-full border-2 border-[#D7E2EA] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/75">
                    Name
                    <input
                      type="text"
                      name="name"
                      required
                      disabled={sending}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Kim"
                      className="rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition-colors focus:border-[#D7E2EA] disabled:opacity-60"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/75">
                    Email
                    <input
                      type="email"
                      name="email"
                      required
                      disabled={sending}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition-colors focus:border-[#D7E2EA] disabled:opacity-60"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/75">
                  Service
                  <select
                    name="service"
                    disabled={sending}
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition-colors focus:border-[#D7E2EA] disabled:opacity-60"
                  >
                    <option value="Book Interior and Layout Design">
                      Book Interior and Layout Design
                    </option>
                    <option value="Video Editing">Video Editing</option>
                    <option value="Thumbnail">Thumbnail</option>
                    <option value="YouTube SEO">YouTube SEO</option>
                    <option value="Data Entry">Data Entry</option>
                    <option value="Data Analyst VA">Data Analyst VA</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/75">
                  Project Details
                  <textarea
                    name="message"
                    required
                    rows={3}
                    disabled={sending}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project goals, deliverables, and timeline..."
                    className="resize-none rounded-xl border border-[#D7E2EA]/20 bg-[#141414] px-3.5 py-2.5 text-sm font-normal text-white outline-none transition-colors focus:border-[#D7E2EA] disabled:opacity-60"
                  />
                </label>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3 text-xs text-amber-200"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <span>{errorMessage}</span>
                    </div>
                    <a
                      href={mailtoHref}
                      className="self-start font-medium uppercase tracking-wider text-white underline underline-offset-4 hover:text-[#D7E2EA]"
                    >
                      Open in Email App Instead
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="contact-btn mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3.5 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 sm:text-sm"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
