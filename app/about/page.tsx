import type { Metadata } from "next";
export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="py-16 bg-[var(--color-surface)]">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-6">About Studio Noir</h1>
        <div className="space-y-4 text-[var(--color-text)]">
          <p>Studio Noir opened its doors in Chorlton in 2014 with a simple idea: bring the quality and aesthetic of a city-centre boutique salon to the neighbourhood. Ten years later, we&apos;re still here — and still obsessed with colour.</p>
          <p>Our team of four stylists specialises in colour and balayage, with additional expertise in keratin treatments and bridal hair. We use L&apos;Oréal Professionnel colour throughout and invest heavily in ongoing training — attending colour masterclasses in London and Manchester every year.</p>
          <p>In 2024 we were nominated for the Greater Manchester Hair Awards in the Colour Specialist category. We&apos;re proud of that — but we&apos;re prouder still of the five-star reviews our clients leave on Google, Facebook, and Treatwell.</p>
          <h2 className="text-xl font-semibold text-[var(--color-primary)] mt-6">Why clients come back</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>10 years in Chorlton — a trusted neighbourhood studio</li>
            <li>Colour and balayage specialists</li>
            <li>Formaldehyde-free keratin treatments</li>
            <li>Full bridal packages with trial included</li>
            <li>Online booking via Fresha — book any time</li>
            <li>Award nominated 2024</li>
          </ul>
        </div>
        <div className="mt-10">
          <a href="https://www.fresha.com" className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold px-6 py-3 rounded-md transition-colors">Book online</a>
        </div>
      </div>
    </section>
  );
}
