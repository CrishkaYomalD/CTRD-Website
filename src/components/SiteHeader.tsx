import { Link } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import ntcLogo from "@/assets/ntc-logo.png";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/publications", label: "Publications" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

const pubLinks = [
  { to: "/publications/internal", label: "Internal Publications" },
  { to: "/publications/archive", label: "National Transport Study Archive" },
  { to: "/publications/academic", label: "Selected Academic Publications" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      {/* Parent organisation banner */}
      <div className="bg-gradient-hero text-primary-foreground border-b border-gold/40">
        <div className="mx-auto max-w-7xl px-4 py-2.5 flex items-center justify-between gap-4">
          <a
            href="https://www.ntc.gov.lk/"
            className="flex items-center gap-3 group"
            target="_blank"
            rel="noreferrer"
          >
            <div className="h-11 w-11 rounded-full bg-white grid place-items-center overflow-hidden ring-2 ring-gold/70 shadow-elegant">
              <img src={ntcLogo} alt="National Transport Commission logo" className="h-full w-full object-contain" />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-sm sm:text-base font-bold tracking-wide">National Transport Commission</div>
              <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-gold">Government of Sri Lanka</div>
            </div>
          </a>
          <a
            href="https://www.ntc.gov.lk/"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline text-xs text-primary-foreground/85 hover:text-gold transition-colors"
          >
            Visit NTC main site →
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-2.5 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="leading-tight">
            <div className="font-serif text-base sm:text-lg text-primary font-bold">Centre for Transport Research & Development</div>
            <div className="text-[11px] sm:text-xs text-muted-foreground tracking-wide uppercase">CTRD • Research & Development Unit</div>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => item.to === "/publications" ? (
            <div key={item.to} className="relative group/pub">
              <Link
                to={item.to}
                className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary rounded-md transition-colors inline-flex items-center gap-1"
                activeProps={{ className: "px-3 py-2 text-sm font-semibold text-primary bg-secondary rounded-md inline-flex items-center gap-1" }}
              >
                {item.label} <ChevronDown size={14} />
              </Link>
              <div className="invisible opacity-0 group-hover/pub:visible group-hover/pub:opacity-100 group-focus-within/pub:visible group-focus-within/pub:opacity-100 transition-opacity absolute left-0 top-full pt-2 z-50">
                <div className="w-72 rounded-md border border-border bg-background shadow-elegant py-1">
                  {pubLinks.map((l) => (
                    <Link key={l.to} to={l.to} className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-secondary" activeProps={{ className: "block px-4 py-2 text-sm font-semibold text-primary bg-secondary" }}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary rounded-md transition-colors"
              activeProps={{ className: "px-3 py-2 text-sm font-semibold text-primary bg-secondary rounded-md" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          className="lg:hidden p-2 text-primary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-border bg-background">
          <div className="mx-auto max-w-7xl px-4 py-2 flex flex-col">
            {navItems.map((item) => (
              <Fragment key={item.to}>
              <Link
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-foreground/80"
                activeProps={{ className: "py-2.5 text-sm font-semibold text-primary" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
              {item.to === "/publications" && pubLinks.map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="py-2 pl-4 text-sm text-foreground/70" activeProps={{ className: "py-2 pl-4 text-sm font-semibold text-primary" }}>
                  {l.label}
                </Link>
              ))}
              </Fragment>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}