"use client";

import { useState, type FormEvent } from "react";
import { siteConfig, whatsappHref } from "@/lib/site-config";
import Reveal from "./Reveal";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-transparent bg-off-white px-4 py-3 text-charcoal outline-none ring-1 ring-charcoal/10 transition-shadow focus:ring-2 focus:ring-amber";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name")?.toString() ?? "";
    const business = form.get("business")?.toString() ?? "";
    const contact = form.get("contact")?.toString() ?? "";
    const need = form.get("need")?.toString() ?? "";

    const subject = `Website enquiry from ${name || business || "a visitor"}`;
    const body = [
      `Name: ${name}`,
      `Business: ${business}`,
      `Phone/Email: ${contact}`,
      "",
      "What they need:",
      need,
    ].join("\n");

    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <section id="contact" className="texture-grain relative overflow-hidden px-6 py-24 sm:px-8 sm:py-32">
      <div className="amber-blur left-1/2 top-0 h-96 w-96 -translate-x-1/2 opacity-25" />

      <div className="relative mx-auto max-w-xl">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            Get your website
          </h2>
          <p className="mt-3 text-warm-grey">
            Tell us a bit about your business and we&apos;ll get back to you.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="glass-card mt-10 rounded-3xl p-6 shadow-[0_30px_60px_-25px_rgba(17,17,17,0.2)] sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-charcoal">
                  Name
                </label>
                <input id="name" name="name" type="text" required className={inputClass} />
              </div>

              <div>
                <label htmlFor="business" className="text-sm font-medium text-charcoal">
                  Business name
                </label>
                <input id="business" name="business" type="text" required className={inputClass} />
              </div>

              <div>
                <label htmlFor="contact" className="text-sm font-medium text-charcoal">
                  Phone or email
                </label>
                <input id="contact" name="contact" type="text" required className={inputClass} />
              </div>

              <div>
                <label htmlFor="need" className="text-sm font-medium text-charcoal">
                  What do you need?
                </label>
                <textarea id="need" name="need" rows={4} className={inputClass} />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-amber px-8 py-3.5 text-base font-semibold text-charcoal transition-transform hover:scale-[1.01]"
              >
                Send
              </button>

              {submitted && (
                <p className="text-center text-sm text-warm-grey">
                  Opening your email app to send this along — if it didn&apos;t
                  open, email us directly at{" "}
                  <a href={`mailto:${siteConfig.contactEmail}`} className="text-amber">
                    {siteConfig.contactEmail}
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </Reveal>

        <div className="mt-8 flex items-center justify-center gap-3 text-sm text-warm-grey">
          <span>or</span>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-charcoal hover:text-amber"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-amber">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.14c-.24.68-1.4 1.3-1.93 1.37-.5.08-1.12.11-1.81-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.57-.36.76-.36h.55c.18 0 .42-.07.65.5.24.58.81 2 .88 2.14.07.14.11.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.14-.28.28-.12.56.16.29.71 1.18 1.53 1.91 1.05.94 1.94 1.24 2.22 1.38.28.14.44.12.6-.07.16-.19.7-.81.88-1.09.19-.28.37-.23.62-.14.26.1 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.17 1.36Z" />
            </svg>
            Chat on WhatsApp instead
          </a>
        </div>
      </div>
    </section>
  );
}
