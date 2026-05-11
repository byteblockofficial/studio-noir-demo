const testimonials = [
  { quote: "The best balayage I've ever had. The colour is so natural and the finish is flawless. I won't go anywhere else.", author: "C.H.", location: "Chorlton" },
  { quote: "Booked for my wedding hair and absolutely could not have been happier. They nailed every detail of what I wanted.", author: "J.T.", location: "Didsbury" },
  { quote: "The Keratin treatment transformed my hair completely. The team were warm, knowledgeable, and genuinely passionate.", author: "A.L.", location: "Salford" },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8">What clients say</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="bg-[var(--color-surface)] border-l-4 border-[var(--color-secondary)] p-6 rounded-lg">
              <p className="text-[var(--color-text)] leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <footer className="text-sm font-semibold text-[var(--color-text-muted)]">{t.author} · {t.location}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
