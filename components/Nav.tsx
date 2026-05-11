"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[var(--color-primary)] border-b border-white/10 shadow-md">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-bold text-xl text-white tracking-tight" aria-label="Studio Noir — home">Studio Noir</Link>
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
            {navLinks.map((l) => <Link key={l.href} href={l.href} className="text-[15px] font-medium text-white/80 hover:text-white transition-colors">{l.label}</Link>)}
          </nav>
          <a href="https://www.fresha.com" className="hidden md:inline-flex items-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-[var(--color-primary)] font-semibold text-sm px-4 py-2.5 rounded-md transition-colors">Book online</a>
          <button onClick={() => setOpen((v) => !v)} className="md:hidden p-2 rounded-md text-white hover:bg-white/10" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-menu">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">{open ? <><line x1="2" y1="2" x2="20" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="20" y1="2" x2="2" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></> : <><rect y="4" width="22" height="2" rx="1" fill="currentColor"/><rect y="10" width="22" height="2" rx="1" fill="currentColor"/><rect y="16" width="22" height="2" rx="1" fill="currentColor"/></>}</svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-white/10 bg-[var(--color-primary)]">
          <nav aria-label="Mobile navigation" className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-3 py-2.5 rounded-md text-white font-medium hover:bg-white/10">{l.label}</Link>)}
            <a href="https://www.fresha.com" className="mt-2 flex items-center gap-2 bg-[var(--color-secondary)] text-[var(--color-primary)] font-semibold px-4 py-3 rounded-md">Book online</a>
          </nav>
        </div>
      )}
    </header>
  );
}
