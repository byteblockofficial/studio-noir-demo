const services = [
  { name: "Cuts & styling", desc: "Precision cuts tailored to your face shape and lifestyle. Finished to salon standard every time." },
  { name: "Colour & highlights", desc: "Full colour, roots, highlights, and fashion shades using premium L'Oréal professional colour." },
  { name: "Balayage & ombré", desc: "Our signature freehand balayage for natural, sun-kissed colour with seamless grow-out." },
  { name: "Keratin smoothing", desc: "Frizz-free, glossy results lasting 3–5 months. Formaldehyde-free formula used throughout." },
  { name: "Blow dry bar", desc: "Express blow-dry with finish and style. Perfect before a big night out or special occasion." },
  { name: "Bridal hair", desc: "Trial + wedding day package. Fully bespoke — from romantic up-do to sleek modern finish." },
];

export default function Services() {
  return (
    <section className="py-16 bg-[var(--color-surface)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">Services &amp; treatments</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.name} className="bg-white border border-[var(--color-secondary)] rounded-lg p-6">
              <h3 className="font-semibold text-[var(--color-primary)] mb-2">{s.name}</h3>
              <p className="text-sm text-[var(--color-text-muted)]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
