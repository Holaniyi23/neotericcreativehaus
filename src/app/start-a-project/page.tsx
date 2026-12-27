"use client";
import PageHeader from "@/components/shared/PageHeader";
import { useState } from "react";


export default function StartProjectPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, string> = {};
    if (!data.get("name")) newErrors.name = "Full name is required";
    if (!data.get("email")) newErrors.email = "Email is required";
    if (!data.get("service")) newErrors.service = "Please select a service";
    if (!data.get("description")) newErrors.description = "Project description is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  }

  const inputClass = "w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors";
  const labelClass = "block text-sm font-medium text-[var(--color-navy)] mb-2";

  return (
    <>
      <PageHeader label="Start a Project" title="Tell us about your project." description="Fill in the details below and we will get back to you." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          {submitted ? (
            <div className="bg-[var(--color-warm-neutral)] p-8 border-l-4 border-[var(--color-brand-blue)]">
              <p className="text-[var(--color-navy)] font-semibold mb-2">Thank you for your enquiry.</p>
              <p className="text-[var(--color-text-secondary)] text-sm">We have received your project details and will review them shortly. You will hear from us within 2 business days. You can also reach us at neotericcreativehaus@gmail.com.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className={labelClass}>Full Name *</label>
                  <input id="name" name="name" type="text" required className={inputClass} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="business" className={labelClass}>Business Name</label>
                  <input id="business" name="business" type="text" className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className={labelClass}>Email *</label>
                  <input id="email" name="email" type="email" required className={inputClass} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="country" className={labelClass}>Country</label>
                  <input id="country" name="country" type="text" className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="website" className={labelClass}>Website URL (optional)</label>
                <input id="website" name="website" type="url" className={inputClass} />
              </div>
              <div>
                <label htmlFor="service" className={labelClass}>Service Required *</label>
                <select id="service" name="service" required className={inputClass}>
                  <option value="">Select a service</option>
                  <option value="branding">Brand & Creative</option>
                  <option value="web">Websites & Digital Commerce</option>
                  <option value="software">Software & AI Solutions</option>
                  <option value="multiple">Multiple Services</option>
                </select>
                {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className={labelClass}>Budget Range</label>
                  <select id="budget" name="budget" className={inputClass}>
                    <option value="">Select budget range</option>
                    <option value="under-5k">Under ,000</option>
                    <option value="5k-15k">,000 - ,000</option>
                    <option value="15k-50k">,000 - ,000</option>
                    <option value="50k+">,000+</option>
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="timeline" className={labelClass}>Expected Timeline</label>
                  <select id="timeline" name="timeline" className={inputClass}>
                    <option value="">Select timeline</option>
                    <option value="asap">ASAP</option>
                    <option value="1-3months">1-3 months</option>
                    <option value="3-6months">3-6 months</option>
                    <option value="6months+">6+ months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="description" className={labelClass}>Project Description *</label>
                <textarea id="description" name="description" rows={6} required className={inputClass + " resize-vertical"} />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>
              <button type="submit" className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
