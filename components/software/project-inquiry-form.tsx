"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Send } from "lucide-react";
import {
  BUDGET_OPTIONS,
  PROJECT_TYPE_OPTIONS,
  TARGET_PLATFORM_OPTIONS,
} from "@/lib/app-development-data";

type InquiryFormState = {
  fullName: string;
  companyName: string;
  email: string;
  country: string;
  projectType: string;
  targetPlatform: string;
  budget: string;
  launchDate: string;
  description: string;
  privacyConsent: boolean;
  website: string; // honeypot
};

const INITIAL_STATE: InquiryFormState = {
  fullName: "",
  companyName: "",
  email: "",
  country: "",
  projectType: PROJECT_TYPE_OPTIONS[0],
  targetPlatform: TARGET_PLATFORM_OPTIONS[0],
  budget: BUDGET_OPTIONS[0],
  launchDate: "",
  description: "",
  privacyConsent: false,
  website: "",
};

const INPUT_CLASS =
  "w-full rounded-lg border border-white/12 bg-black/60 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/38 focus:border-blue-400/60 focus:bg-black/80";

const LABEL_CLASS = "mb-2 block text-xs font-medium uppercase tracking-[0.16em] text-white/70";

export default function ProjectInquiryForm({
  initialProjectType,
}: {
  initialProjectType?: string;
}) {
  const [form, setForm] = useState<InquiryFormState>(() => ({
    ...INITIAL_STATE,
    projectType: initialProjectType || PROJECT_TYPE_OPTIONS[0],
  }));
  const loadedAtRef = useRef<number>(0);

  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!showPopup) return;
    const timer = setTimeout(() => setShowPopup(false), 5000);
    return () => clearTimeout(timer);
  }, [showPopup]);

  function updateField<K extends keyof InquiryFormState>(
    key: K,
    value: InquiryFormState[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.privacyConsent) {
      setStatus({
        type: "error",
        message: "Please confirm the privacy consent before submitting.",
      });
      setShowPopup(true);
      return;
    }

    setStatus({
      type: "loading",
      message: "Submitting your project inquiry...",
    });
    setShowPopup(true);

    try {
      const res = await fetch("/api/software-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          formLoadedAt: loadedAtRef.current,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Failed to submit project inquiry.");
      }

      setStatus({
        type: "success",
        message:
          data?.message ||
          "Your project inquiry has been received. We will review your scope and respond directly.",
      });

      setForm(INITIAL_STATE);
      loadedAtRef.current = Date.now();
      setShowPopup(true);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
      setShowPopup(true);
    }
  }

  return (
    <>
      {showPopup && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 top-24 z-[100] w-[calc(100%-2rem)] max-w-md rounded-xl border border-white/15 bg-[#0b1220]/95 px-5 py-4 shadow-2xl backdrop-blur-md"
        >
          <p
            className={`text-sm font-medium ${
              status.type === "success"
                ? "text-emerald-400"
                : status.type === "error"
                ? "text-red-400"
                : "text-white/85"
            }`}
          >
            {status.message}
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.025] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-8"
      >
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="inquiry-website">Website</label>
          <input
            id="inquiry-website"
            name="website"
            type="text"
            autoComplete="off"
            tabIndex={-1}
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={LABEL_CLASS}>
              Full Name <span className="text-blue-400">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              minLength={2}
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Your full name"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="companyName" className={LABEL_CLASS}>
              Company Name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              value={form.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              placeholder="Company or organization"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={LABEL_CLASS}>
              Business Email <span className="text-blue-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="name@company.com"
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="country" className={LABEL_CLASS}>
              Country <span className="text-blue-400">*</span>
            </label>
            <input
              id="country"
              name="country"
              type="text"
              required
              minLength={2}
              value={form.country}
              onChange={(e) => updateField("country", e.target.value)}
              placeholder="e.g. Slovakia, Germany, UK, USA"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="projectType" className={LABEL_CLASS}>
              Project Type <span className="text-blue-400">*</span>
            </label>
            <select
              id="projectType"
              name="projectType"
              required
              value={form.projectType}
              onChange={(e) => updateField("projectType", e.target.value)}
              className={INPUT_CLASS}
            >
              {PROJECT_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#0b1220]">
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="targetPlatform" className={LABEL_CLASS}>
              Target Platform <span className="text-blue-400">*</span>
            </label>
            <select
              id="targetPlatform"
              name="targetPlatform"
              required
              value={form.targetPlatform}
              onChange={(e) => updateField("targetPlatform", e.target.value)}
              className={INPUT_CLASS}
            >
              {TARGET_PLATFORM_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#0b1220]">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="budget" className={LABEL_CLASS}>
              Estimated Budget <span className="text-blue-400">*</span>
            </label>
            <select
              id="budget"
              name="budget"
              required
              value={form.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className={INPUT_CLASS}
            >
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#0b1220]">
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="launchDate" className={LABEL_CLASS}>
              Desired Launch Date
            </label>
            <input
              id="launchDate"
              name="launchDate"
              type="text"
              value={form.launchDate}
              onChange={(e) => updateField("launchDate", e.target.value)}
              placeholder="e.g. Q2 2027 or 6–12 weeks"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" className={LABEL_CLASS}>
            Project Description <span className="text-blue-400">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            required
            minLength={20}
            rows={5}
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            placeholder="Describe your product goals, key features, target users, and any existing designs or backend systems..."
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/40 p-4">
          <input
            id="privacyConsent"
            name="privacyConsent"
            type="checkbox"
            required
            checked={form.privacyConsent}
            onChange={(e) => updateField("privacyConsent", e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-white/25 bg-black accent-blue-600"
          />
          <label
            htmlFor="privacyConsent"
            className="text-xs leading-5 text-white/68"
          >
            I consent to Bamboos s.r.o. processing the submitted inquiry details
            solely to evaluate and respond to my project request in accordance
            with the{" "}
            <Link
              href="/privacy"
              className="text-blue-300 underline decoration-blue-300/40 underline-offset-2 hover:text-white"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status.type === "loading"}
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-lg bg-blue-600 px-7 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Send className="h-4 w-4" />
            <span>
              {status.type === "loading" ? "Submitting..." : "Submit Inquiry"}
            </span>
          </button>

          <p className="inline-flex items-center gap-1.5 text-xs text-white/48">
            <Lock className="h-3.5 w-3.5 text-white/40" />
            <span>Direct studio review · NDA available upon request</span>
          </p>
        </div>

        {status.type === "success" && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <p>{status.message}</p>
          </div>
        )}

        {status.type === "error" && (
          <p className="text-sm text-red-400">{status.message}</p>
        )}
      </form>
    </>
  );
}
