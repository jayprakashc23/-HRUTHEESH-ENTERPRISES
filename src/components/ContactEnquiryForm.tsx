"use client";

import { Suspense, useCallback, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  Info,
  Mail,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { BUSINESS, getWhatsAppUrl } from "@/lib/business";
import { ENQUIRY_PRODUCT_OPTIONS } from "@/lib/catalog";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface EnquiryFormState {
  customerName: string;
  companyName: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  message: string;
}

const INITIAL_STATE: EnquiryFormState = {
  customerName: "",
  companyName: "",
  phone: "",
  email: "",
  product: ENQUIRY_PRODUCT_OPTIONS[0],
  quantity: "",
  message: "",
};

function ProductQuerySync({
  onSelectProduct,
}: {
  onSelectProduct: (product: string) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const productParam = searchParams.get("product");
    if (!productParam) return;
    const matched = ENQUIRY_PRODUCT_OPTIONS.find(
      (option) => option.toLowerCase() === productParam.toLowerCase()
    );
    if (matched) {
      onSelectProduct(matched);
    }
  }, [searchParams, onSelectProduct]);

  return null;
}

export function ContactEnquiryForm() {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<EnquiryFormState | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSelectProductFromUrl = useCallback((matched: string) => {
    setForm((prev) => ({ ...prev, product: matched }));
  }, []);

  function validate(values: EnquiryFormState) {
    const nextErrors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!values.customerName.trim()) {
      nextErrors.customerName = "Please enter your name.";
    }
    if (!values.phone.trim()) {
      nextErrors.phone = "Please enter a contact phone number.";
    } else if (values.phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!values.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) {
      nextErrors.message = "Please add a brief note about your requirement.";
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setCopied(false);
    setPreparedEnquiry({ ...form });
  }

  function buildPlainTextSummary(data: EnquiryFormState) {
    return [
      `Business Enquiry for ${BUSINESS.name}`,
      `----------------------------------------`,
      `Customer Name: ${data.customerName}`,
      `Company Name: ${data.companyName || "Not specified"}`,
      `Phone Number: ${data.phone}`,
      `Email: ${data.email}`,
      `Product Interested In: ${data.product}`,
      `Quantity Required: ${data.quantity || "Not specified"}`,
      ``,
      `Message:`,
      data.message,
    ].join("\n");
  }

  function buildMailtoHref(data: EnquiryFormState) {
    const subject = `Enquiry: ${data.product} — ${data.companyName || data.customerName}`;
    const body = buildPlainTextSummary(data);
    return `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleCopySummary() {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(buildPlainTextSummary(preparedEnquiry));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  if (preparedEnquiry) {
    return (
      <div className="rounded-3xl border border-caramel/60 bg-cream p-7 sm:p-9">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-espresso text-caramel">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-semibold text-espresso">
              Enquiry Details Prepared
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
              Online backend submission is not enabled yet, so{" "}
              <strong>your form details have not been stored on a server</strong>.
              Use the buttons below to send this pre-filled enquiry directly via
              your email app or call our Bengaluru office.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3.5 rounded-2xl border border-espresso/10 bg-white p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Customer Name
            </dt>
            <dd className="mt-0.5 font-medium text-espresso">
              {preparedEnquiry.customerName}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Company Name
            </dt>
            <dd className="mt-0.5 font-medium text-espresso">
              {preparedEnquiry.companyName || "—"}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Phone Number
            </dt>
            <dd className="mt-0.5 font-medium text-espresso">
              {preparedEnquiry.phone}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Email
            </dt>
            <dd className="mt-0.5 break-all font-medium text-espresso">
              {preparedEnquiry.email}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Product Interested In
            </dt>
            <dd className="mt-0.5 font-medium text-espresso">
              {preparedEnquiry.product}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Quantity Required
            </dt>
            <dd className="mt-0.5 font-medium text-espresso">
              {preparedEnquiry.quantity || "—"}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.15em] text-coffee">
              Message
            </dt>
            <dd className="mt-1 whitespace-pre-wrap text-charcoal/85">
              {preparedEnquiry.message}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl(buildPlainTextSummary(preparedEnquiry))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-coffee active:translate-y-0 active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-caramel" />
            <span>Send via WhatsApp</span>
          </a>
          <a
            href={buildMailtoHref(preparedEnquiry)}
            className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-espresso transition-all duration-200 hover:-translate-y-0.5 hover:border-coffee hover:text-coffee active:translate-y-0 active:scale-[0.98]"
          >
            <Mail className="h-4 w-4 text-coffee" aria-hidden="true" />
            <span>Send via Email App</span>
          </a>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-espresso/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-coffee hover:text-coffee"
          >
            <Copy className="h-3.5 w-3.5 text-coffee" aria-hidden="true" />
            <span>{copied ? "Copied!" : "Copy Summary"}</span>
          </button>
          <a
            href={`tel:${BUSINESS.phones[0].tel}`}
            className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-coffee hover:text-coffee"
          >
            <Phone className="h-3.5 w-3.5 text-coffee" aria-hidden="true" />
            <span>Call {BUSINESS.phones[0].display}</span>
          </a>
          <button
            type="button"
            onClick={() => setPreparedEnquiry(null)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-coffee transition-colors hover:text-espresso"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Form</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-espresso/12 bg-white p-7 shadow-[0_18px_48px_-26px_rgba(36,21,15,0.22)] sm:p-10"
    >
      <Suspense fallback={null}>
        <ProductQuerySync onSelectProduct={handleSelectProductFromUrl} />
      </Suspense>
      <div className="border-b border-espresso/10 pb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
          Business Enquiry Form
        </span>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso">
          Request a Quote or Product Information
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
          Share your business requirements below. Required fields are marked with
          an asterisk (*).
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Customer Name */}
        <div>
          <label
            htmlFor="customerName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Customer Name <span className="text-coffee">*</span>
          </label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            autoComplete="name"
            required
            value={form.customerName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, customerName: e.target.value }));
              if (errors.customerName) {
                setErrors((prev) => ({ ...prev, customerName: undefined }));
              }
            }}
            placeholder="Your full name"
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/45 focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          />
          {errors.customerName && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.customerName}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Company Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            value={form.companyName}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, companyName: e.target.value }))
            }
            placeholder="Organization or establishment name"
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/45 focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          />
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Phone Number <span className="text-coffee">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) {
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }
            }}
            placeholder="e.g. 9876543210"
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/45 focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Email <span className="text-coffee">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            placeholder="you@company.com"
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/45 focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        {/* Product Interested In */}
        <div>
          <label
            htmlFor="product"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Product Interested In
          </label>
          <select
            id="product"
            name="product"
            value={form.product}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, product: e.target.value }))
            }
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          >
            {ENQUIRY_PRODUCT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity Required */}
        <div>
          <label
            htmlFor="quantity"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Quantity Required
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            value={form.quantity}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, quantity: e.target.value }))
            }
            placeholder="e.g. Monthly office pantry supply / 2 units"
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/45 focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          />
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
          >
            Message <span className="text-coffee">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, message: e.target.value }));
              if (errors.message) {
                setErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            placeholder="Share your delivery area in Bengaluru, preferred products, or questions..."
            className="mt-2 w-full rounded-xl border border-espresso/18 bg-cream/35 px-4 py-3 text-sm text-espresso placeholder:text-charcoal/45 focus:border-coffee focus:bg-white focus:outline-none focus:ring-2 focus:ring-caramel/40"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Honest transparency notice regarding backend storage */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-espresso/10 bg-cream/75 p-4 text-xs leading-relaxed text-charcoal/80">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-coffee" aria-hidden="true" />
        <p>
          Online form submissions are not yet stored on a backend server.
          Clicking <strong>Prepare Enquiry</strong> formats your details so you
          can send them straight via your email app or reach us directly by
          phone.
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-espresso px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-coffee hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel active:translate-y-0 active:scale-[0.98]"
        >
          <span>Prepare Enquiry</span>
          <Send
            className="h-3.5 w-3.5 text-caramel transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>

        <p className="text-xs text-charcoal/70">
          Prefer speaking directly? Call{" "}
          <a
            href={`tel:${BUSINESS.phones[0].tel}`}
            className="font-semibold text-espresso underline decoration-caramel underline-offset-4 hover:text-coffee"
          >
            {BUSINESS.phones[0].display}
          </a>
        </p>
      </div>
    </form>
  );
}
