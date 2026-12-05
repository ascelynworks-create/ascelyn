import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Send,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  Clock,
  ExternalLink,
  MessageCircle,
  Info,
  Instagram,
  MapPin,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ContactMap } from '../components/ContactMap';
import { ScrollOrbitalSeal } from '../components/ScrollOrbitalSeal';
import { usePageScrollAnimations } from '../hooks/usePageScrollAnimations';
import {
  agencyConfig,
  getSocialLink,
  getWhatsAppUrl,
  isGoogleSheetsConfigured,
} from '../config/agencyConfig';
import { SERVICES_DATA } from '../data/servicesData';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceRequired: string;
  budget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface SubmissionFeedback {
  type: 'success' | 'error' | 'config-warning';
  title: string;
  detail: string;
}

const BUDGET_OPTIONS = [
  'Not specified',
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹2,50,000',
  '₹2,50,000+',
];

const SERVICE_OPTIONS = [
  ...SERVICES_DATA.map((s) => s.title),
  'Full-Service Retainer / Multiple Services',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactPage: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';

  usePageScrollAnimations(containerRef);

  const matchedService =
    SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === initialServiceParam.toLowerCase()
    ) || '';

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceRequired: matchedService,
    budget: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);

  // Duplicate submission prevention: store signature & timestamp of last successful submit
  const lastSubmittedSignatureRef = useRef<string>('');
  const lastSubmitTimeRef = useRef<number>(0);

  useEffect(() => {
    if (matchedService) {
      setValues((prev) => ({ ...prev, serviceRequired: matchedService }));
    }
  }, [matchedService]);

  const validateField = (name: keyof FormValues, form: FormValues = values): string | undefined => {
    switch (name) {
      case 'fullName': {
        const val = form.fullName.trim();
        if (!val) return 'Full Name is required.';
        if (val.length < 2) return 'Full Name must be at least 2 characters.';
        if (/\d/.test(val)) return 'Full Name should not contain numbers.';
        return undefined;
      }
      case 'email': {
        const val = form.email.trim();
        if (!val) return 'Email Address is required.';
        if (!EMAIL_REGEX.test(val)) return 'Please enter a valid email format (e.g. name@company.com).';
        return undefined;
      }
      case 'phone': {
        const val = form.phone.trim();
        if (!val) return 'Phone number is required.';
        if (!/^[+\d\s().-]+$/.test(val)) {
          return 'Phone number should only contain numbers, spaces, and optional +91 prefix.';
        }
        const digits = val.replace(/\D/g, '');
        let core = digits;
        if (digits.startsWith('91') && digits.length === 12) {
          core = digits.slice(2);
        } else if (digits.startsWith('0') && digits.length === 11) {
          core = digits.slice(1);
        }
        if (core.length !== 10) {
          return `Phone number must be exactly 10 digits (currently ${core.length} digit${core.length === 1 ? '' : 's'}). Example: 80008 24148 or +91 80008 24148`;
        }
        if (!/^[6-9]/.test(core)) {
          return 'Indian mobile numbers must start with 6, 7, 8, or 9.';
        }
        return undefined;
      }
      case 'company': {
        const val = form.company.trim();
        if (!val) return 'Company or brand name is required.';
        return undefined;
      }
      case 'serviceRequired': {
        const val = form.serviceRequired.trim();
        if (!val) return 'Please select the service required for your project.';
        return undefined;
      }
      case 'message': {
        const val = form.message.trim();
        if (!val) return 'Please share a brief overview of your project.';
        if (val.length < 10) {
          return `Message must be at least 10 characters (currently ${val.length}/10).`;
        }
        return undefined;
      }
      default:
        return undefined;
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const fields: (keyof FormValues)[] = [
      'fullName',
      'email',
      'phone',
      'company',
      'serviceRequired',
      'message',
    ];
    fields.forEach((field) => {
      const err = validateField(field, form);
      if (err) nextErrors[field] = err;
    });
    return nextErrors;
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name as keyof FormValues;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, values);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    if (touched[name as keyof FormValues] || errors[name as keyof FormValues]) {
      const error = validateField(name as keyof FormValues, nextValues);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFeedback(null);
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({
        fullName: true,
        email: true,
        phone: true,
        company: true,
        serviceRequired: true,
        message: true,
      });

      // Scroll and focus first invalid element
      const firstInvalidField = Object.keys(validationErrors)[0];
      const targetElement = document.getElementById(firstInvalidField);
      if (targetElement) {
        targetElement.focus();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      setFeedback({
        type: 'error',
        title: 'Please correct the highlighted errors in the form',
        detail:
          validationErrors.phone ||
          validationErrors.fullName ||
          validationErrors.email ||
          validationErrors.company ||
          validationErrors.serviceRequired ||
          validationErrors.message ||
          'Please ensure all fields are filled out correctly.',
      });
      return;
    }

    const payloadSignature = JSON.stringify({
      email: values.email.trim().toLowerCase(),
      service: values.serviceRequired,
      message: values.message.trim(),
    });

    const now = Date.now();
    if (
      lastSubmittedSignatureRef.current === payloadSignature &&
      now - lastSubmitTimeRef.current < 120000
    ) {
      setFeedback({
        type: 'error',
        title: 'Duplicate submission prevented',
        detail:
          'We already received this exact inquiry moments ago. Please modify your message if you need to send an update.',
      });
      return;
    }

    if (!isGoogleSheetsConfigured()) {
      setFeedback({
        type: 'config-warning',
        title: 'Google Apps Script endpoint not configured yet',
        detail:
          'Your form passed validation, but the Google Sheets Web App URL in src/config/agencyConfig.ts is still set to its placeholder. Deploy google-apps-script/Code.gs per docs/GOOGLE_SHEETS_SETUP.md to save live submissions.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // mode: 'no-cors' sends the payload to Google Apps Script while avoiding browser CORS redirect blocks
      await fetch(agencyConfig.googleSheetsScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          company: values.company.trim(),
          serviceRequired: values.serviceRequired,
          budget: values.budget || 'Not specified',
          message: values.message.trim(),
        }),
      });

      lastSubmittedSignatureRef.current = payloadSignature;
      lastSubmitTimeRef.current = Date.now();

      setFeedback({
        type: 'success',
        title: 'Inquiry saved to ASCELYN Google Sheet',
        detail:
          'Thank you for reaching out! Your project brief has been recorded and our strategy team will respond shortly.',
      });

      setValues({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        serviceRequired: '',
        budget: '',
        message: '',
      });
      setErrors({});
      setTouched({});
    } catch (err) {
      const errorMsg =
        err instanceof Error
          ? err.message
          : 'Network error while connecting to the Google Sheets endpoint.';
      setFeedback({
        type: 'error',
        title: 'Submission could not be completed',
        detail: `${errorMsg} Please check your connection or reach us directly via WhatsApp.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const sheetsConfigured = isGoogleSheetsConfigured();

  return (
    <div ref={containerRef} className="overflow-x-hidden bg-[#F2F5F8] text-[#080B12] min-h-screen">
      <PageMeta
        title="Contact Us — ASCELYN Digital Marketing Agency"
        description="Start a project with ASCELYN. Submit your project brief, connect via WhatsApp or social channels, and view our studio location."
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#080B12] pt-32 pb-20 lg:pt-40 lg:pb-24 text-white bg-arch-grid-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-12 h-[340px] w-[420px] rounded-full bg-[#7C3AED]/22 blur-[130px]"
        />
        <ScrollOrbitalSeal
          className="absolute right-10 top-24 h-60 w-60 opacity-45"
          rotateDeg={240}
          variant="dual"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#A78BFA]">Contact Us</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white text-balance">
              LET'S CREATE SOMETHING{' '}
              <span className="text-ascelyn-gradient">REMARKABLE.</span>
            </h1>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300">
              Share your brand goals, timeline, and scope below. Inquiries are routed
              directly to our Google Sheets intake pipeline via Google Apps Script.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Direct Channels */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* A. Contact Form */}
            <div className="gsap-reveal lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-6 mb-7">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#080B12]">
                    Project Inquiry Brief
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Fields marked with * are required.
                  </p>
                </div>
                {!sheetsConfigured && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-1.5">
                    <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Sheets Endpoint Pending Setup</span>
                  </span>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-[#080B12]"
                      >
                        Full Name *
                      </label>
                      {touched.fullName && !errors.fullName && values.fullName.trim() && (
                        <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Looks good</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="e.g. Rahul Sharma"
                      className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30 ${
                        errors.fullName
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500'
                          : touched.fullName && values.fullName.trim()
                          ? 'border-emerald-500 focus:border-emerald-500'
                          : 'border-slate-300 focus:border-[#008CFF]'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-[#080B12]"
                      >
                        Email Address *
                      </label>
                      {touched.email && !errors.email && values.email.trim() && (
                        <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Valid email</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="e.g. rahul@company.com"
                      className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30 ${
                        errors.email
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500'
                          : touched.email && values.email.trim()
                          ? 'border-emerald-500 focus:border-emerald-500'
                          : 'border-slate-300 focus:border-[#008CFF]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-[#080B12]"
                      >
                        Mobile Number (10 Digits) *
                      </label>
                      {(() => {
                        const raw = values.phone.replace(/\D/g, '');
                        const core =
                          raw.startsWith('91') && raw.length === 12
                            ? raw.slice(2)
                            : raw.startsWith('0') && raw.length === 11
                            ? raw.slice(1)
                            : raw;
                        if (core.length === 10 && /^[6-9]/.test(core) && !errors.phone) {
                          return (
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              <span>10/10 digits ✓</span>
                            </span>
                          );
                        }
                        if (core.length > 0) {
                          return (
                            <span
                              className={`text-[11px] font-mono font-medium ${
                                core.length === 10 ? 'text-amber-600' : 'text-slate-400'
                              }`}
                            >
                              {core.length}/10 digits
                            </span>
                          );
                        }
                        return null;
                      })()}
                    </div>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 80008 24148 or 9876543210"
                      className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30 ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500'
                          : touched.phone && values.phone.trim() && !errors.phone
                          ? 'border-emerald-500 focus:border-emerald-500'
                          : 'border-slate-300 focus:border-[#008CFF]'
                      }`}
                    />
                    {errors.phone ? (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    ) : (
                      <p className="mt-1 text-[11px] text-slate-500">
                        Enter a 10-digit Indian number (e.g. 80008 24148 or +91 80008 24148).
                      </p>
                    )}
                  </div>

                  {/* Company / Brand Name */}
                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="company"
                        className="block text-sm font-semibold text-[#080B12]"
                      >
                        Company / Brand Name *
                      </label>
                      {touched.company && !errors.company && values.company.trim() && (
                        <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          <span>Valid</span>
                        </span>
                      )}
                    </div>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.company)}
                      placeholder="e.g. Northstar Ventures"
                      className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30 ${
                        errors.company
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500'
                          : touched.company && values.company.trim()
                          ? 'border-emerald-500 focus:border-emerald-500'
                          : 'border-slate-300 focus:border-[#008CFF]'
                      }`}
                    />
                    {errors.company && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                        <span>{errors.company}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-sm font-semibold text-[#080B12]"
                    >
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={values.serviceRequired}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.serviceRequired)}
                      className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30 ${
                        errors.serviceRequired
                          ? 'border-red-500 bg-red-50/20 focus:border-red-500'
                          : touched.serviceRequired && values.serviceRequired
                          ? 'border-emerald-500 focus:border-emerald-500'
                          : 'border-slate-300 focus:border-[#008CFF]'
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_OPTIONS.map((serviceName) => (
                        <option key={serviceName} value={serviceName}>
                          {serviceName}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                        <span>{errors.serviceRequired}</span>
                      </p>
                    )}
                  </div>

                  {/* Project Budget (Optional) */}
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-sm font-semibold text-[#080B12]"
                    >
                      Project Budget{' '}
                      <span className="font-normal text-slate-400">(Optional)</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={values.budget}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:border-[#008CFF] focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30"
                    >
                      <option value="">Select estimated range (INR)...</option>
                      {BUDGET_OPTIONS.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-[#080B12]"
                    >
                      Message *
                    </label>
                    <span
                      className={`text-[11px] font-mono font-medium ${
                        values.message.trim().length >= 10
                          ? 'text-emerald-600'
                          : 'text-slate-400'
                      }`}
                    >
                      {values.message.trim().length}/10 min chars
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Tell us about your brand, objectives, and desired launch timeline (minimum 10 characters)..."
                    className={`mt-2 w-full rounded-lg border px-4 py-3 text-sm text-[#080B12] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#008CFF]/30 ${
                      errors.message
                        ? 'border-red-500 bg-red-50/20 focus:border-red-500'
                        : touched.message && values.message.trim().length >= 10
                        ? 'border-emerald-500 focus:border-emerald-500'
                        : 'border-slate-300 focus:border-[#008CFF]'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-red-500" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submission Feedback Banner (Accessible, icon + text) */}
                {feedback && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border p-4 flex items-start gap-3 ${
                      feedback.type === 'success'
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                        : feedback.type === 'config-warning'
                          ? 'border-amber-300 bg-amber-50 text-amber-950'
                          : 'border-red-300 bg-red-50 text-red-950'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertTriangle
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          feedback.type === 'config-warning'
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <div className="text-sm">
                      <p className="font-semibold">{feedback.title}</p>
                      <p className="mt-1 leading-relaxed opacity-90">
                        {feedback.detail}
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-ascelyn-gradient px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_24px_rgba(124,58,237,0.3)] transition-all disabled:cursor-not-allowed disabled:opacity-65 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Submitting to Google Sheets...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Direct Channels & Social Media Integration */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Direct Contact Card */}
              <div className="gsap-reveal rounded-2xl border border-[#8B5CF6]/30 bg-[#0F1326] p-7 sm:p-8 text-white">
                <p className="text-xs font-semibold text-[#A78BFA] uppercase tracking-wider">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  Connect Directly With ASCELYN
                </h2>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Prefer a direct conversation? Reach out via email or launch an instant
                  WhatsApp thread with a pre-filled project greeting.
                </p>

                <ul className="mt-6 space-y-4 text-sm text-slate-300 border-t border-white/10 pt-6">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#008CFF]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <a
                        href={`mailto:${agencyConfig.contact.email}`}
                        className="font-medium text-white hover:text-[#7CC4FF] transition-colors break-all"
                      >
                        {agencyConfig.contact.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Phone</p>
                      <a
                        href={`tel:${agencyConfig.contact.phoneRaw}`}
                        className="font-medium text-white hover:text-[#C4B5FD] transition-colors"
                      >
                        {agencyConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#008CFF]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Studio Hours</p>
                      <p className="font-medium text-white">
                        {agencyConfig.contact.businessHours}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Instagram</p>
                      <a
                        href={getSocialLink('instagram')?.url || 'https://www.instagram.com/ascelyn.co/'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white hover:text-[#C4B5FD] transition-colors"
                      >
                        {getSocialLink('instagram')?.handle || '@ascelyn.co'}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center font-display text-[11px] font-bold text-[#008CFF]"
                      aria-hidden="true"
                    >
                      Bē
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Behance</p>
                      <a
                        href={getSocialLink('behance')?.url || 'https://www.behance.net/mugdhamaheshw2'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-white hover:text-[#7CC4FF] transition-colors break-all"
                      >
                        {getSocialLink('behance')?.handle || 'behance.net/mugdhamaheshw2'}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#008CFF]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Studio Address</p>
                      <p className="font-medium text-white leading-relaxed break-words">
                        {agencyConfig.location.fullAddress}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ascelyn-gradient px-5 py-3 text-sm font-semibold text-white transition-all min-h-[44px]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* C. Social Media Integration */}
              <div className="gsap-reveal rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#080B12]">
                    Social Channels
                  </h2>
                  <span className="text-xs text-slate-400">Connect With Us</span>
                </div>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {agencyConfig.socialLinks.map((social, idx) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center justify-between rounded-xl border border-slate-200 bg-[#F2F5F8] px-4 py-3.5 transition-colors hover:bg-white min-h-[48px] focus-visible:outline-2 focus-visible:outline-[#7C3AED] ${
                        idx % 2 === 0 ? 'hover:border-[#008CFF]' : 'hover:border-[#7C3AED]'
                      }`}
                    >
                      <div>
                        <p
                          className={`font-display text-sm font-bold text-[#080B12] transition-colors ${
                            idx % 2 === 0 ? 'group-hover:text-[#008CFF]' : 'group-hover:text-[#7C3AED]'
                          }`}
                        >
                          {social.label}
                        </p>
                        <p className="text-xs text-slate-500">{social.handle}</p>
                      </div>
                      <ExternalLink
                        className={`h-4 w-4 shrink-0 text-slate-400 ${
                          idx % 2 === 0 ? 'group-hover:text-[#008CFF]' : 'group-hover:text-[#7C3AED]'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* E. Location / Google Map */}
          <div className="gsap-reveal mt-12 lg:mt-16">
            <ContactMap />
          </div>
        </div>
      </section>
    </div>
  );
};
