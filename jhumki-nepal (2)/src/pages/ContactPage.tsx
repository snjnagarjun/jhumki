import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import type { ContactFormValues } from '../types/store';
import {
  STORE_ADDRESS,
  STORE_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '../data/catalog';
import { buildWhatsAppUrl, validateContactForm } from '../utils/storeLogic';
import { usePageSEO } from '../utils/seo';

const INITIAL_CONTACT: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  usePageSEO({
    title: 'Contact Jhumki Nepal — Kathmandu Showroom & WhatsApp Support',
    description:
      'Visit Jhumki Nepal in Jhamsikhel, Lalitpur, chat with our stylists on WhatsApp for sizing and order questions, or send us a message.',
    path: '/contact',
    ogType: 'website',
  });

  const whatsappDirectUrl = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    'Namaste Jhumki Nepal! I have a question about an outfit or order.'
  );

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedName(form.name.trim());
    setForm(INITIAL_CONTACT);
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#E6DDD0] pb-8">
        <p className="text-xs font-medium tracking-[0.12em] text-[#9E4455]">
          We Are Here to Help
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#261F1E] sm:text-5xl">
          Contact Jhumki Nepal
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#645855] sm:text-base">
          Have a sizing question, bridal styling request, or delivery update?
          Message us directly on WhatsApp for the fastest reply or visit our
          Jhamsikhel boutique.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct WhatsApp & Showroom Information */}
        <div className="space-y-6 lg:col-span-5">
          {/* WhatsApp Primary Card */}
          <div className="rounded-2xl border border-[#E6DDD0] bg-[#F6E5E7]/55 p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
              Quick Questions on WhatsApp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#645855]">
              Our Kathmandu stylists reply within minutes during boutique hours
              with real fabric photos, size guidance, and same-day Valley
              delivery confirmation.
            </p>
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1E6E46] px-6 text-sm font-medium text-white transition-colors hover:bg-[#175737]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp ({WHATSAPP_DISPLAY})
            </a>
          </div>

          {/* Showroom Details */}
          <div className="rounded-2xl border border-[#E6DDD0] bg-white p-6 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#261F1E]">
              Jhamsikhel Boutique
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4455]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-[#261F1E]">Address</dt>
                  <dd className="text-[#645855]">{STORE_ADDRESS}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4455]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-[#261F1E]">Boutique Hours</dt>
                  <dd className="text-[#645855]">
                    Sunday – Friday: 10:00 AM – 7:30 PM
                    <br />
                    Saturday: 11:00 AM – 6:00 PM
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4455]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-[#261F1E]">Phone</dt>
                  <dd className="text-[#645855]">{WHATSAPP_DISPLAY}</dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E4455]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-medium text-[#261F1E]">Email</dt>
                  <dd>
                    <a
                      href={`mailto:${STORE_EMAIL}`}
                      className="text-[#645855] underline decoration-[#D99BA5] underline-offset-4 hover:text-[#9E4455]"
                    >
                      {STORE_EMAIL}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="rounded-2xl border border-[#E6DDD0] bg-white p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold text-[#261F1E]">
            Send Us a Message
          </h2>
          <p className="mt-2 text-sm text-[#645855]">
            For custom blouse/kurta tailoring, bridal group orders, or
            nationwide shipping inquiries, leave us a note below.
          </p>

          {submittedName && (
            <div
              role="status"
              className="mt-6 flex items-start gap-3 rounded-xl border border-[#1E6E46]/30 bg-[#1E6E46]/8 p-4 text-sm text-[#1E6E46]"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold">Message received, {submittedName}!</p>
                <p className="mt-0.5 text-xs text-[#261F1E]">
                  Thank you for writing to Jhumki Nepal. Our team will get back
                  to you within one business day.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder="Full name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#261F1E]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  placeholder="e.g., Sizing help for Patan Kurta Set"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                    {errors.subject}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-[#261F1E]"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                placeholder="Tell us which piece you are looking at, your preferred size, or delivery date..."
                aria-invalid={Boolean(errors.message)}
                className="mt-1.5 w-full rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/40 px-3.5 py-2.5 text-sm text-[#261F1E] focus:border-[#9E4455] focus:bg-white focus:outline-none"
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-[#9E4455]">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#9E4455] px-8 text-sm font-medium text-white transition-colors hover:bg-[#833544]"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
