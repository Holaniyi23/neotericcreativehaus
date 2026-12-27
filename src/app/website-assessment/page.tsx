"use client";
import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";

export default function WebsiteAssessmentPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    business: "", url: "", name: "", email: "", improvement: "",
  });

  function update(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!formData.business || !formData.url || !formData.name || !formData.email || !formData.improvement) {
      setError("All fields are required.");
      return;
    }
    const urlRegex = /^https?:\/\/.+/;
    if (!urlRegex.test(formData.url)) {
      setError("Please enter a valid URL starting with http:// or https://");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          business: formData.business,
          website: formData.url,
          description: "Website Assessment Request. What to improve: " + formData.improvement,
          type: "assessment",
        }),
      });
      if (res.ok) setSubmitted(true);
      else {
        const data = await res.json();
        setError(data.error || "Submission failed.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors";
  const labelClass = "block text-sm font-medium text-[var(--color-navy)] mb-2";

  if (submitted) {
    return (
      <>
        <PageHeader label="Website Assessment" title="Request received." description="We will review your website and get back to you." />
        <section className="py-24 lg:py-32 bg-white">
          <div className="max-w-3xl mx-auto px-6 lg:px-12">
            <div className="bg-[var(--color-warm-neutral)] p-8 border-l-4 border-[var(--color-brand-blue)]">
              <p className="text-[var(--color-navy)] font-semibold mb-2">Thank you for your request.</p>
              <p className="text-[var(--color-text-secondary)] text-sm">We will review your website and provide feedback within 2 business days. You can also reach us at neotericcreativehaus@gmail.com.</p>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader label="Free Website Assessment" title="Get a free website assessment." description="Tell us about your website and what you want to improve." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <p className="text-[var(--color-text-secondary)] mb-8">
            We will review your website and provide honest, actionable feedback. No automated audit — just a real assessment from our team.
          </p>
          {error && <p className="text-red-500 text-sm mb-6">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={labelClass}>Business Name *</label>
              <input type="text" value={formData.business} onChange={(e) => update("business", e.target.value)} className={inputClass} required />
            </div>
            <div>
              <label className={labelClass}>Website URL *</label>
              <input type="url" value={formData.url} onChange={(e) => update("url", e.target.value)} className={inputClass} placeholder="https://..." required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Contact Name *</label>
                <input type="text" value={formData.name} onChange={(e) => update("name", e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} className={inputClass} required />
              </div>
            </div>
            <div>
              <label className={labelClass}>What would you like improved? *</label>
              <textarea rows={5} value={formData.improvement} onChange={(e) => update("improvement", e.target.value)} className={inputClass + " resize-vertical"} required />
            </div>
            <button type="submit" disabled={submitting} className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300 disabled:opacity-50">
              {submitting ? "Submitting..." : "Request Assessment"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
