import { useState, useEffect, useRef, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send,
} from 'lucide-react';
import type { SubmittedInquiry } from '../data/umrahData';
import { EightPointStar, GeometricDivider } from './GeometricMotif';

const STORAGE_KEY = 'al_meeqat_inquiries_v1';

interface FormErrors {
  email?: string;
  phone?: string;
  message?: string;
}

interface InquiryApiResponse {
  ok?: boolean;
  reference?: string;
  submittedAt?: string;
  reply?: string | null;
  asyncAccepted?: boolean;
  error?: string;
}

interface InquirySectionProps {
  prefilledMessage: string;
  prefillVersion: number;
}

export function InquirySection({ prefilledMessage, prefillVersion }: InquirySectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<SubmittedInquiry[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setRecentInquiries(parsed.slice(0, 5));
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  useEffect(() => {
    if (prefillVersion > 0 && prefilledMessage) {
      setSubmitted(null);
      setSubmitError(null);
      setMessage(prefilledMessage);
      setErrors((prev) => ({ ...prev, message: undefined }));
      setTimeout(() => {
        messageRef.current?.focus();
      }, 450);
    }
  }, [prefilledMessage, prefillVersion]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    const trimmedEmail = email.trim();
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone) {
      const digitsOnly = trimmedPhone.replace(/\D/g, '');
      if (digitsOnly.length < 7 || !/^[+()\-\s\d]+$/.test(trimmedPhone)) {
        nextErrors.phone = 'Please enter a valid phone number with at least 7 digits.';
      }
    }

    if (!message.trim()) {
      nextErrors.message = 'Please enter your message before submitting your inquiry.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/umrah-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
        }),
      });

      let data: InquiryApiResponse = {};
      try {
        data = (await response.json()) as InquiryApiResponse;
      } catch {
        data = {};
      }

      if (!response.ok) {
        setSubmitError(
          data.error ||
            'We could not deliver your inquiry to the Umrah agent right now. Please try again.'
        );
        return;
      }

      const formattedDate = data.submittedAt
        ? new Date(data.submittedAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })
        : new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          });

      const record: SubmittedInquiry = {
        reference: data.reference || `MQ-${new Date().getFullYear()}`,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        submittedAt: formattedDate,
        agentReply: data.reply ?? null,
        asyncAccepted: Boolean(data.asyncAccepted),
      };

      const updated = [record, ...recentInquiries].slice(0, 5);
      setRecentInquiries(updated);
      setSubmitted(record);

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }

      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setErrors({});
    } catch {
      setSubmitError(
        'A network error prevented contacting the Umrah agent. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSubmitError(null);
    setErrors({});
    setTimeout(() => {
      messageRef.current?.focus();
    }, 50);
  };

  return (
    <section
      id="inquiry"
      className="py-20 md:py-28 bg-[#F0F3F0] border-t border-[#E1E5E2]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#E1E5E2] rounded-sm overflow-hidden bg-white">
          {/* Left architectural emerald contact panel */}
          <aside className="lg:col-span-5 bg-[#0F3D34] islamic-lattice-surface text-[#F8F9F7] p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <div className="flex flex-col items-start gap-3 mb-6">
                <p
                  lang="ar"
                  dir="rtl"
                  className="text-lg text-[#E3C884]"
                >
                  تَقَبَّلَ اللَّهُ طَاعَتَكُمْ
                </p>
                <GeometricDivider light />
              </div>

              <h2
                className="font-display text-3xl sm:text-4xl font-semibold text-[#F8F9F7] leading-[1.12] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Begin your Umrah inquiry
              </h2>

              <p className="text-sm sm:text-base text-[#DCE5E1] leading-relaxed">
                Tell us when you hope to travel, who is accompanying you, or any question about
                visas and proximity to the Haram. Our Umrah agent receives your message
                directly and sends an instant automated reply.
              </p>
            </div>

            <div className="space-y-5 pt-8 border-t border-[#C8A255]/25 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#C8A255] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C7D3CE] mb-0.5">Email desk</span>
                  <a
                    href="mailto:care@almeeqat.travel"
                    className="text-[#F8F9F7] hover:text-[#E3C884] transition-colors"
                  >
                    care@almeeqat.travel
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#C8A255] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C7D3CE] mb-0.5">Direct line & WhatsApp</span>
                  <a
                    href="tel:+966125550194"
                    className="text-[#F8F9F7] tabular-nums hover:text-[#E3C884] transition-colors"
                  >
                    +966 12 555 0194
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#C8A255] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C7D3CE] mb-0.5">Offices</span>
                  <span className="text-[#F8F9F7]">
                    Al-Aziziyah, Makkah · Whitechapel, London
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#C8A255] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#C7D3CE] mb-0.5">Desk hours</span>
                  <span className="text-[#F8F9F7] tabular-nums">
                    Sat – Thu · 09:00 – 20:00 (AST)
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right inquiry form panel */}
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            {submitted ? (
              <div className="py-2" role="status" aria-live="polite">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2.5 text-[#0F3D34]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-semibold">Delivered to Umrah Agent</span>
                  </div>
                  <span className="text-xs text-[#55615C] tabular-nums">
                    Ref {submitted.reference}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-semibold text-[#141E1B] mb-5">
                  JazakAllahu Khayran for reaching out
                </h3>

                {/* Auto-reply box from n8n Umrah Agent */}
                {submitted.agentReply ? (
                  <div className="border border-[#0F3D34]/20 bg-[#F4F7F5] rounded-sm p-5 sm:p-6 mb-6">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#0F3D34] mb-2.5">
                      <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Umrah Agent Auto-Reply</span>
                    </div>
                    <p className="text-sm sm:text-base text-[#141E1B] leading-relaxed whitespace-pre-line">
                      {submitted.agentReply}
                    </p>
                  </div>
                ) : (
                  <div className="border border-[#E1E5E2] bg-[#F8F9F7] rounded-sm p-5 mb-6">
                    <p className="text-sm text-[#394440] leading-relaxed">
                      {submitted.asyncAccepted
                        ? 'Your inquiry was received by our n8n workflow and is being processed. To display the automated reply right here, configure your n8n Webhook node to respond when the last node finishes or use a Respond to Webhook node.'
                        : 'Your inquiry has been delivered to our Umrah agent workflow. Our coordinator will follow up with guidance tailored to your request.'}
                    </p>
                  </div>
                )}

                <dl className="border-y border-[#E1E5E2] divide-y divide-[#E1E5E2] text-sm mb-8">
                  {submitted.fullName && (
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1">
                      <dt className="text-[#55615C]">Full Name</dt>
                      <dd className="font-medium text-[#141E1B]">{submitted.fullName}</dd>
                    </div>
                  )}
                  {submitted.email && (
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1">
                      <dt className="text-[#55615C]">Email</dt>
                      <dd className="font-medium text-[#141E1B]">{submitted.email}</dd>
                    </div>
                  )}
                  {submitted.phone && (
                    <div className="py-3 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1">
                      <dt className="text-[#55615C]">Phone Number</dt>
                      <dd className="font-medium text-[#141E1B] tabular-nums">
                        {submitted.phone}
                      </dd>
                    </div>
                  )}
                  <div className="py-3 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1">
                    <dt className="text-[#55615C]">Your Message</dt>
                    <dd className="text-[#141E1B] whitespace-pre-line">{submitted.message}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-medium bg-[#0F3D34] text-[#F8F9F7] rounded-sm hover:bg-[#1A5448] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D34] focus-visible:ring-offset-2"
                  >
                    Send another message
                  </button>
                  <a
                    href="#packages"
                    className="inline-flex items-center min-h-[44px] px-2 text-sm font-medium text-[#0F3D34] hover:underline"
                  >
                    Back to packages
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E1E5E2]">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141E1B]">
                      Send us a message
                    </h3>
                    <p className="text-sm text-[#55615C] mt-1">
                      Only the message field is required to receive an instant reply from our
                      Umrah agent.
                    </p>
                  </div>
                  <EightPointStar className="w-5 h-5 text-[#946D24] shrink-0 hidden sm:block" />
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-4 border border-[#A63A2B]/35 bg-[#FDF4F2] rounded-sm text-sm text-[#7D261B]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#A63A2B]" aria-hidden="true" />
                    <span className="leading-relaxed">{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-[#141E1B] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      disabled={isSubmitting}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tariq Al-Mansoor"
                      className="w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#141E1B] placeholder:text-[#84908B] bg-[#F8F9F7] border border-[#CFD6D2] rounded-sm transition-colors focus:outline-none focus:bg-white focus:border-[#0F3D34] focus:ring-1 focus:ring-[#0F3D34] disabled:opacity-60"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-medium text-[#141E1B] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="inquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      disabled={isSubmitting}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="e.g. +44 7700 900077"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
                      className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#141E1B] placeholder:text-[#84908B] bg-[#F8F9F7] border rounded-sm tabular-nums transition-colors focus:outline-none focus:bg-white focus:ring-1 disabled:opacity-60 ${
                        errors.phone
                          ? 'border-[#A63A2B] focus:border-[#A63A2B] focus:ring-[#A63A2B]'
                          : 'border-[#CFD6D2] focus:border-[#0F3D34] focus:ring-[#0F3D34]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="inquiry-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A2B]"
                        role="alert"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-sm font-medium text-[#141E1B] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    disabled={isSubmitting}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="e.g. you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                    className={`w-full min-h-[46px] px-3.5 py-2.5 text-sm text-[#141E1B] placeholder:text-[#84908B] bg-[#F8F9F7] border rounded-sm transition-colors focus:outline-none focus:bg-white focus:ring-1 disabled:opacity-60 ${
                      errors.email
                        ? 'border-[#A63A2B] focus:border-[#A63A2B] focus:ring-[#A63A2B]'
                        : 'border-[#CFD6D2] focus:border-[#0F3D34] focus:ring-[#0F3D34]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="inquiry-email-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A2B]"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Required Message Field */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-[#141E1B]"
                    >
                      Message{' '}
                      <span className="text-[#A63A2B] font-semibold" aria-hidden="true">
                        *
                      </span>
                      <span className="ml-1.5 text-xs font-normal text-[#55615C]">
                        (Required)
                      </span>
                    </label>
                    <span className="text-xs text-[#55615C] tabular-nums">
                      {message.length} characters
                    </span>
                  </div>
                  <textarea
                    ref={messageRef}
                    id="inquiry-message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    disabled={isSubmitting}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share your preferred travel month, number of pilgrims, hotel preference, or any questions..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                    className={`w-full px-3.5 py-3 text-sm text-[#141E1B] placeholder:text-[#84908B] bg-[#F8F9F7] border rounded-sm resize-y min-h-[128px] transition-colors focus:outline-none focus:bg-white focus:ring-1 disabled:opacity-60 ${
                      errors.message
                        ? 'border-[#A63A2B] focus:border-[#A63A2B] focus:ring-[#A63A2B]'
                        : 'border-[#CFD6D2] focus:border-[#0F3D34] focus:ring-[#0F3D34]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="inquiry-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#A63A2B]"
                      role="alert"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm font-semibold bg-[#0F3D34] text-[#F8F9F7] rounded-sm hover:bg-[#1A5448] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3D34] focus-visible:ring-offset-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Waiting for Umrah Agent...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>

                  {recentInquiries.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowHistory((prev) => !prev)}
                      className="text-xs font-medium text-[#55615C] hover:text-[#0F3D34] underline underline-offset-4 text-left sm:text-right cursor-pointer"
                    >
                      {showHistory
                        ? 'Hide saved inquiries'
                        : `View saved inquiries (${recentInquiries.length})`}
                    </button>
                  )}
                </div>

                {showHistory && recentInquiries.length > 0 && (
                  <div className="pt-4 border-t border-[#E1E5E2]">
                    <p className="text-xs font-semibold text-[#141E1B] mb-3">
                      Recent inquiries saved on this device
                    </p>
                    <ul className="divide-y divide-[#E1E5E2] border border-[#E1E5E2] rounded-sm bg-[#F8F9F7]">
                      {recentInquiries.map((item) => (
                        <li key={item.reference} className="p-3.5 text-xs space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[#55615C] tabular-nums">
                            <span className="font-semibold text-[#0F3D34]">
                              {item.reference}
                            </span>
                            <span>{item.submittedAt}</span>
                          </div>
                          <p className="text-[#141E1B] line-clamp-2">{item.message}</p>
                          {item.agentReply && (
                            <p className="text-[#0F3D34] bg-[#EEF3F0] px-2.5 py-1.5 rounded-sm line-clamp-3 whitespace-pre-line">
                              <span className="font-semibold">Agent reply: </span>
                              {item.agentReply}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
