"use client";
import PageHeader from "@/components/shared/PageHeader";
import { useState } from "react";


export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const newErrors: Record<string, string> = {};
    if (!data.get("name")) newErrors.name = "Name is required";
    if (!data.get("email")) newErrors.email = "Email is required";
    if (!data.get("message")) newErrors.message = "Message is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      try {
        const res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: data.get("name"),
            email: data.get("email"),
            company: data.get("company"),
            message: data.get("message"),
            type: "contact",
          }),
        });
        if (res.ok) setSubmitted(true);
        else setError("Submission failed. Please try again.");
      } catch {
        setError("Network error. Please try again.");
      } finally {
        setSubmitting(false);
      }
    }
  }

  return (
    <>
      <PageHeader label="Contact" title="Let's talk about your project." description="Reach out via the form, email or WhatsApp." />
      <section className="py-24 lg:py-32 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-6">Send a message</h2>
              {submitted ? (
                <div className="bg-[var(--color-warm-neutral)] p-8 border-l-4 border-[var(--color-brand-blue)]">
                  <p className="text-[var(--color-navy)] font-semibold mb-2">Thank you for reaching out.</p>
                  <p className="text-[var(--color-text-secondary)] text-sm">We will get back to you shortly. In the meantime, you can also reach us at neotericcreativehaus@gmail.com.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[var(--color-navy)] mb-2">Full Name *</label>
                    <input id="name" name="name" type="text" required className="w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[var(--color-navy)] mb-2">Email *</label>
                    <input id="email" name="email" type="email" required className="w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-[var(--color-navy)] mb-2">Company / Business Name</label>
                    <input id="company" name="company" type="text" className="w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[var(--color-navy)] mb-2">Message *</label>
                    <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 border border-[var(--color-border)] focus:border-[var(--color-brand-blue)] focus:outline-none transition-colors resize-vertical" />
                    {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button type="submit" className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white text-sm font-semibold hover:bg-[var(--color-brand-blue)] hover:text-[var(--color-navy)] transition-all duration-300">
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-6">Direct contact</h2>
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-navy)] mb-1">Email</p>
                  <a href="mailto:neotericcreativehaus@gmail.com" className="text-[var(--color-brand-blue)] hover:underline">neotericcreativehaus@gmail.com</a>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-navy)] mb-1">WhatsApp</p>
                  <p className="text-[var(--color-text-secondary)] text-sm">Contact us on WhatsApp for quick responses.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-navy)] mb-1">Discovery Call</p>
                  <p className="text-[var(--color-text-secondary)] text-sm">Book a call to discuss your project in detail.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
