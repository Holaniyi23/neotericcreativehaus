"use client";
import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";

const steps = ["About You", "Your Needs", "Project Details", "Review"];

export default function StartProjectPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "", email: "", business: "", website: "", country: "",
    service: "", budget: "", timeline: "", description: "",
  });

  function update(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function validateStep(): boolean {
    if (currentStep === 0) {
      if (!formData.name || !formData.email) {
        setError("Name and email are required.");
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setError("Please enter a valid email.");
        return false;
      }
    }
    if (currentStep === 1) {
      if (!formData.service) {
        setError("Please select a service.");
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.description) {
        setError("Project description is required.");
        return false;
      }
    }
    setError("");
    return true;
  }

  function next() {
    if (validateStep()) {
      setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
    }
  }

  function back() {
    setCurrentStep((s) => Math.max(s - 1, 0));
    setError("");
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: "enquiry" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submission failed.");
        return;
      }
      setSubmitted(true);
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
        <PageHeader label="Start a Project" title="Thank you." description="Your enquiry has been submitted successfully." />
        <section className="py-24 lg:py-32 bg-white">
          <div className="max-w-3xl mx-auto px-6 lg:px-12">
            <div className="bg-[var(--color-warm-neutral)] p-8 border-l-4 border-[var(--color-brand-blue)]">
              <p className="text-[var(--color-navy)] font-semibold mb-2">We have received your project details.</p>
              <p className="text-[var(--color-text-secondary)] text-sm">We will review your enquiry and get back to you within 2 business days. You can also reach us at neotericcreativehaus@gmail.com.</p>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader label="Start a Project" title="Tell us about your project." description="Complete the steps below and we will get back to you." />

      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          {/* Progress indicator */}
          <div className="flex items-center justify-between mb-12">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center">
                <div className={"w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold " + (i <= currentStep ? "bg-[var(--color-navy)] text-white" : "bg-[var(--color-border)] text-[var(--color-text-muted)]")}>
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className={"w-12 sm:w-20 h-0.5 mx-2 " + (i < currentStep ? "bg-[var(--color-navy)]" : "bg-[var(--color-border)]")} />
                )}
              </div>
            ))}
          </div>
          <p className="text-sm font-semibold text-[var(--color-brand-blue)] mb-8">
            Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
          </p>

          {error && <p className="text-red-500 text-sm mb-6">{error}</p>}

          <div className="space-y-6">
            {currentStep === 0 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input type="text" value={formData.name} onChange={(e) => update("name", e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Business Name</label>
                    <input type="text" value={formData.business} onChange={(e) => update("business", e.target.value)} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Email *</label>
                  <input type="email" value={formData.email} onChange={(e) => update("email", e.target.value)} className={inputClass} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Website URL (optional)</label>
                    <input type="url" value={formData.website} onChange={(e) => update("website", e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Country</label>
                    <input type="text" value={formData.country} onChange={(e) => update("country", e.target.value)} className={inputClass} />
                  </div>
                </div>
              </>
            )}

            {currentStep === 1 && (
              <div>
                <label className={labelClass}>Service Required *</label>
                <select value={formData.service} onChange={(e) => update("service", e.target.value)} className={inputClass}>
                  <option value="">Select a service</option>
                  <option value="Branding and Creative">Branding and Creative</option>
                  <option value="Website Development">Website Development</option>
                  <option value="E-commerce Development">E-commerce Development</option>
                  <option value="Software Development">Software Development</option>
                  <option value="AI Solutions">AI Solutions</option>
                  <option value="Mobile Application">Mobile Application</option>
                  <option value="Multiple Services">Multiple Services</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            )}

            {currentStep === 2 && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Budget Range</label>
                    <select value={formData.budget} onChange={(e) => update("budget", e.target.value)} className={inputClass}>
                      <option value="">Select budget range</option>
                      <option value="Under ,000">Under ,000</option>
                      <option value=",000 - ,000">,000 - ,000</option>
                      <option value=",000 - ,000">,000 - ,000</option>
                      <option value=",000+">,000+</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Expected Timeline</label>
                    <select value={formData.timeline} onChange={(e) => update("timeline", e.target.value)} className={inputClass}>
                      <option value="">Select timeline</option>
                      <option value="ASAP">ASAP</option>
                      <option value="1-3 months">1-3 months</option>
                      <option value="3-6 months">3-6 months</option>
                      <option value="6+ months">6+ months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Project Description *</label>
                  <textarea rows={6} value={formData.description} onChange={(e) => update("description", e.target.value)} className={inputClass + " resize-vertical"} />
                </div>
              </>
            )}

            {currentStep === 3 && (
              <div className="bg-[var(--color-warm-neutral)] p-8 space-y-4">
                <h3 className="text-lg font-bold text-[var(--color-navy)] mb-4">Review your enquiry</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div><span className="font-semibold text-[var(--color-navy)]">Name:</span> {formData.name}</div>
                  <div><span className="font-semibold text-[var(--color-navy)]">Email:</span> {formData.email}</div>
                  {formData.business && <div><span className="font-semibold text-[var(--color-navy)]">Business:</span> {formData.business}</div>}
                  {formData.website && <div><span className="font-semibold text-[var(--color-navy)]">Website:</span> {formData.website}</div>}
                  {formData.country && <div><span className="font-semibold text-[var(--color-navy)]">Country:</span> {formData.country}</div>}
                  <div><span className="font-semibold text-[var(--color-navy)]">Service:</span> {formData.service}</div>
                  {formData.budget && <div><span className="font-semibold text-[var(--color-navy)]">Budget:</span> {formData.budget}</div>}
                  {formData.timeline && <div><span className="font-semibold text-[var(--color-navy)]">Timeline:</span> {formData.timeline}</div>}
                </div>
                <div className="mt-4">
                  <span className="font-semibold text-[var(--color-navy)] text-sm">Description:</span>
                  <p className="text-[var(--color-text-secondary)] text-sm mt-1">{formData.description}</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between mt-10">
            {currentStep > 0 ? (
              <button onClick={back} className="px-6 py-3 border border-[var(--color-border)] text-[var(--color-navy)] text-sm font-semibold hover:border-[var(--color-navy)] transition-colors">
                Back
              </button>
            ) : (
              <div />
            )}
            {currentStep < steps.length - 1 ? (
              <button onClick={next} className="px-8 py-3 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
                Continue
              </button>
            ) : (
              <button onClick={submit} disabled={submitting} className="px-8 py-3 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300 disabled:opacity-50">
                {submitting ? "Submitting..." : "Submit Enquiry"}
              </button>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
