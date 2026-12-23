"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  User,
} from "lucide-react";
import { BRAND_INFO, SERVICES, buildWhatsAppUrl } from "@/data/studio";
import { InstagramIcon } from "./InstagramIcon";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  projectDetails: string;
}

interface SubmitSuccess {
  referenceId: string;
  submittedAt: string;
  emailDelivered: boolean;
  summaryText: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "General / Multiple Services",
];

export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const serviceRequired = SERVICE_OPTIONS.includes(selectedService)
    ? selectedService
    : SERVICE_OPTIONS[0];

  const [form, setForm] = useState<FormState>({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    projectDetails: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState<SubmitSuccess | null>(null);

  const validateClient = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (form.businessName.trim().length < 2) {
      nextErrors.businessName = "Please enter your business or brand name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!serviceRequired) {
      nextErrors.serviceRequired = "Please choose the service you require.";
    }
    if (form.projectDetails.trim().length < 10) {
      nextErrors.projectDetails =
        "Please describe your project (minimum 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, serviceRequired }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        submittedAt?: string;
        emailDelivered?: boolean;
        errors?: Record<string, string>;
      };

      if (!res.ok || !data.ok || !data.referenceId) {
        if (data.errors) {
          setErrors(data.errors);
          if (data.errors.form) {
            setServerError(data.errors.form);
          }
        } else {
          setServerError(
            "Unable to submit your enquiry right now. Please try again or reach us on WhatsApp."
          );
        }
        return;
      }

      const summaryText = `Hello MGG Web Studio! I submitted an enquiry (${data.referenceId}).\nName: ${form.fullName}\nBusiness: ${form.businessName}\nService: ${serviceRequired}\nDetails: ${form.projectDetails}`;

      setSuccess({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt ?? new Date().toISOString(),
        emailDelivered: Boolean(data.emailDelivered),
        summaryText,
      });

      setForm({
        fullName: "",
        businessName: "",
        email: "",
        phone: "",
        projectDetails: "",
      });
      onServiceChange(SERVICE_OPTIONS[0]);
    } catch {
      setServerError(
        "Network error while sending your enquiry. Please try again or message us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsAppUrl();

  return (
    <section id="contact" className="relative bg-[#080808] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Direct Studio Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs tracking-[0.22em] text-[#D4AF6A] uppercase">
              Contact Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something Amazing.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#9EA4AE]">
              Share your business goals, timeline, or project ideas below — or
              connect directly via WhatsApp or email.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#111114] p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF6A]/35 bg-[#080808] text-[#D4AF6A]">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#9EA4AE] uppercase">
                      Studio &amp; Founder
                    </p>
                    <p className="font-display text-base font-semibold text-white">
                      {BRAND_INFO.company} — {BRAND_INFO.founder}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#111114] p-5 transition-colors hover:border-[#D4AF6A]/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF6A]/35 bg-[#080808] text-[#D4AF6A]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wider text-[#9EA4AE] uppercase">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3.5 rounded-2xl border border-[#D4AF6A]/35 bg-[#121216] p-5 transition-colors hover:border-[#D4AF6A] hover:bg-[#16161C]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF6A] text-[#080808]">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#D4AF6A] uppercase">
                      Direct WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {BRAND_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-[#D6D8DC]">
                  Chat Now
                </span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {BRAND_INFO.instagramProfiles.map((profile) => (
                  <a
                    key={profile.url}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111114] p-4 transition-colors hover:border-[#D4AF6A]/50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4AF6A]/35 bg-[#080808] text-[#D4AF6A]">
                      <InstagramIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        {profile.name}
                      </p>
                      <p className="truncate text-[11px] text-[#9EA4AE]">
                        {profile.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column — Validated Project Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8 lg:p-10">
              {success ? (
                <div className="space-y-6 py-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 text-[#E5C582]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>

                  <div>
                    <span className="font-mono text-xs tracking-widest text-[#D4AF6A] uppercase">
                      Enquiry Recorded — {success.referenceId}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      Thank You for Contacting MGG Web Studio.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D6D8DC]">
                      Your project enquiry has been saved securely under
                      reference{" "}
                      <span className="font-mono text-[#E5C582]">
                        {success.referenceId}
                      </span>
                      .{" "}
                      {success.emailDelivered
                        ? "An email notification has also been dispatched to our studio inbox."
                        : "For immediate discussion with Charantej Goud, you can also forward this summary directly via WhatsApp."}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(success.summaryText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4AF6A] px-6 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#E5C582]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Continue on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSuccess(null)}
                      className="rounded-full border border-white/15 bg-[#080808] px-6 py-3 text-sm font-medium text-[#D6D8DC] transition-colors hover:border-[#D4AF6A] hover:text-white cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold tracking-wider text-[#D6D8DC] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#E5C582]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="businessName"
                        className="block text-xs font-semibold tracking-wider text-[#D6D8DC] uppercase"
                      >
                        Business Name *
                      </label>
                      <input
                        id="businessName"
                        name="businessName"
                        type="text"
                        value={form.businessName}
                        onChange={(e) =>
                          setForm({ ...form, businessName: e.target.value })
                        }
                        placeholder="Company or brand name"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                      />
                      {errors.businessName && (
                        <p className="mt-1.5 text-xs text-[#E5C582]">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wider text-[#D6D8DC] uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#E5C582]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold tracking-wider text-[#D6D8DC] uppercase"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 98765 43210"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#E5C582]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-xs font-semibold tracking-wider text-[#D6D8DC] uppercase"
                    >
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      name="serviceRequired"
                      value={serviceRequired}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#D4AF6A] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <p className="mt-1.5 text-xs text-[#E5C582]">
                        {errors.serviceRequired}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectDetails"
                      className="block text-xs font-semibold tracking-wider text-[#D6D8DC] uppercase"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={form.projectDetails}
                      onChange={(e) =>
                        setForm({ ...form, projectDetails: e.target.value })
                      }
                      placeholder="Tell us about your project, goals, and preferred timeline..."
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-[#6B7280] focus:border-[#D4AF6A] focus:outline-none"
                    />
                    {errors.projectDetails && (
                      <p className="mt-1.5 text-xs text-[#E5C582]">
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#D4AF6A]/45 bg-[#D4AF6A]/10 px-4 py-3 text-xs text-[#E5C582]"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF6A] px-7 py-3.5 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#E5C582] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Submitting Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Submit Project Enquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#D6D8DC] transition-colors hover:text-[#E5C582]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D4AF6A]" />
                      <span>Prefer WhatsApp? Message directly</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
