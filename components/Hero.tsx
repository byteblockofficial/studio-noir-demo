export default function Hero() {
  return (
    <section className="bg-[var(--color-surface)] py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block border border-[var(--color-secondary)] text-[var(--color-secondary-dark)] text-sm font-semibold px-3 py-1.5 rounded-full mb-6">Award nominated — Greater Manchester Hair Awards 2024</span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4 text-[var(--color-primary)]">Chorlton&apos;s boutique hair studio</h1>
          <p className="text-[var(--color-text-muted)] text-lg mb-8">Colour specialists · Balayage · Bridal hair · 10 years in Chorlton</p>
          <div className="flex flex-wrap gap-4">
            <a href="https://www.fresha.com" className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-bold px-6 py-3.5 rounded-md transition-colors">Book online</a>
            <a href="/services" className="inline-flex items-center gap-2 border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] font-semibold px-6 py-3.5 rounded-md transition-colors">View services</a>
          </div>
          <div className="flex items-center gap-2 mt-8">
            <span className="text-[var(--color-secondary-dark)] text-xl font-bold">5★</span>
            <span className="text-[var(--color-text-muted)] text-sm">Google · Facebook · Treatwell</span>
          </div>
        </div>
      </div>
    </section>
  );
}
