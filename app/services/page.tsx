import type { Metadata } from "next";
import Services from "@/components/Services";
export const metadata: Metadata = { title: "Hair services" };

export default function ServicesPage() {
  return (
    <div className="py-8 bg-[var(--color-surface)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-2">Services &amp; treatments</h1>
        <p className="text-[var(--color-text-muted)]">Book online via Fresha or call 0161 000 0002 to discuss your requirements before booking.</p>
      </div>
      <Services />
    </div>
  );
}
