import { useEffect, useState, type FormEvent } from 'react';
import { Send, X } from 'lucide-react';
import { BRAND_IDENTITY, SERVICES_LIST } from '../data/portfolioData';
import { ContactButton } from './ContactButton';

interface ContactModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialService = '',
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(initialService || SERVICES_LIST[0].name);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] text-[#D7E2EA] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-1">
              {BRAND_IDENTITY.location}
            </p>
            <h3
              id="contact-modal-title"
              className="hero-heading text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight"
            >
              Let&rsquo;s Connect &amp; Grow Together
            </h3>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 shrink-0 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed space-y-2 mb-5">
          <p>
            Have a question, a business idea, or an interest in personal growth and digital
            opportunities?
          </p>
          <p>
            I&rsquo;m always open to meaningful conversations, new connections, and opportunities to
            learn and grow together.
          </p>
          <p>Feel free to reach out. Let&rsquo;s connect!</p>
        </div>

        <div className="py-3 px-4 mb-6 rounded-2xl border border-[#D7E2EA]/15 bg-[#141518] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#D7E2EA]/80">
          {BRAND_IDENTITY.socials.map((item) => (
            <div key={item.platform}>
              <span className="text-[#D7E2EA]/50 uppercase tracking-wider">{item.platform}: </span>
              <span>{item.value}</span>
            </div>
          ))}
        </div>

        {submitted ? (
          <div className="py-10 text-center flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-[#D7E2EA] flex items-center justify-center">
              <Send className="w-5 h-5 text-[#D7E2EA]" />
            </div>
            <h4 className="text-2xl font-bold uppercase tracking-tight text-[#D7E2EA]">
              Message Received
            </h4>
            <p className="text-sm text-[#D7E2EA]/70 max-w-sm leading-relaxed">
              Thanks, {name}. Your message regarding{' '}
              <span className="text-[#D7E2EA]">{service}</span> has been noted. Pravjot Singh Deol
              appreciates connecting with you!
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 rounded-full border-2 border-[#D7E2EA] px-8 py-2.5 text-xs uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                Your Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="rounded-xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
                Email Address
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="rounded-xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
              Topic of Interest
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="rounded-xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#D7E2EA]"
              >
                {SERVICES_LIST.map((item) => (
                  <option key={item.number} value={item.name} className="bg-[#0C0C0C]">
                    {item.number} - {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70">
              Message
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your question, business idea, or interest in personal growth and digital opportunities..."
                className="rounded-xl border border-[#D7E2EA]/25 bg-[#141518] px-4 py-3 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/35 focus:outline-none focus:border-[#D7E2EA] resize-none"
              />
            </label>

            <div className="pt-2 flex justify-end">
              <ContactButton type="submit" label="Send Message" />
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
