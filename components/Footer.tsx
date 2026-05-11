import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-bold text-xl mb-2 tracking-tight">Studio Noir</p>
            <p className="text-white/70 text-sm">Boutique hair studio in Chorlton. Colour, balayage, bridal, keratin.</p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="font-semibold mb-3">Quick links</p>
            <ul className="space-y-2">
              {[{href:"/",label:"Home"},{href:"/services",label:"Services"},{href:"/about",label:"About"},{href:"/contact",label:"Contact"}].map((l)=>(
                <li key={l.href}><Link href={l.href} className="text-white/70 hover:text-white text-sm transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-semibold mb-3">Contact &amp; booking</p>
            <p className="text-white/70 text-sm mb-1"><a href="tel:01610000002" className="hover:text-white transition-colors">0161 000 0002</a></p>
            <p className="text-white/70 text-sm mb-1"><a href="mailto:hello@studio-noir.demo" className="hover:text-white transition-colors">hello@studio-noir.demo</a></p>
            <p className="text-white/70 text-sm">Chorlton, Manchester M21</p>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-white/50 text-xs text-center">
          &copy; {new Date().getFullYear()} Studio Noir. Demo site.
        </div>
      </div>
    </footer>
  );
}
