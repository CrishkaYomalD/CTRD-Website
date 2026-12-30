import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import ctrdLogo from "@/assets/ctrd-logo.jpeg";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-maroon-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-md bg-white grid place-items-center overflow-hidden ring-1 ring-gold/40">
              <img src={ctrdLogo} alt="Centre for Transport Research and Development logo" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-lg font-bold">Centre for Transport Research & Development</div>
              <div className="text-[11px] text-primary-foreground/70 uppercase tracking-wider">CTRD • Research & Development Unit</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-primary-foreground/75 max-w-md leading-relaxed">
            Advancing evidence-based policy and innovation for a safer, more efficient, and sustainable
            public transport system across Sri Lanka.
          </p>
        </div>

        <div>
          <h4 className="text-gold font-semibold text-sm uppercase tracking-wider mb-4">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-gold">About the Division</Link></li>
            <li><Link to="/projects" className="hover:text-gold">Research Projects</Link></li>
            <li><Link to="/publications" className="hover:text-gold">Publications</Link></li>
            <li><Link to="/news" className="hover:text-gold">News & Updates</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link to="/admin" className="hover:text-gold">Administrator</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /><span>No. 320, T.B. Jayah Mawatha, Colombo 10</span></li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-gold" /><span>+94 11 258 7370</span></li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-gold" /><span>research@ntc.gov.lk</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-primary-foreground/60 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} National Transport Commission, Sri Lanka. All rights reserved.</span>
          <span>Research & Development Division</span>
        </div>
      </div>
    </footer>
  );
}