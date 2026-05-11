import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact & booking" };

export default function ContactPage() {
  return (
    <section className="py-16 bg-[var(--color-surface)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-2">Book online or get in touch</h1>
        <p className="text-[var(--color-text-muted)] mb-10">The easiest way to book is online via Fresha. Or send us a message and we&apos;ll reply within 24 hours.</p>
        <div className="grid md:grid-cols-2 gap-12">
          <ContactForm />
          <div className="space-y-6">
            <div className="bg-[var(--color-primary)] text-white rounded-lg p-6">
              <p className="font-semibold text-lg mb-2">Book online instantly</p>
              <p className="text-sm text-white/80 mb-4">See real-time availability and book your appointment 24/7 via Fresha.</p>
              <a href="https://www.fresha.com" className="inline-flex items-center gap-2 bg-[var(--color-secondary)] text-[var(--color-primary)] font-semibold px-5 py-2.5 rounded-md hover:bg-[var(--color-secondary-dark)] transition-colors">Book on Fresha</a>
            </div>
            <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
              <p className="font-semibold text-[var(--color-primary)] mb-2">Call or WhatsApp</p>
              <a href="tel:01610000002" className="text-[var(--color-primary)] font-bold text-lg hover:underline">0161 000 0002</a>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">Tuesday – Saturday, 9am – 6pm</p>
            </div>
            <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
              <p className="font-semibold text-[var(--color-primary)] mb-2">Where to find us</p>
              <p className="text-sm text-[var(--color-text-muted)]">Chorlton-cum-Hardy, Manchester M21. Street parking available on Beech Road.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
