import { ChevronDown } from "lucide-react";
import { navItems, type NavItem } from "./portal-nav";

export function PortalSidebar({
  active,
  openId,
  query,
  onSelect,
  onToggle,
}: {
  active: string;
  openId: string | null;
  query: string;
  onSelect: (id: string) => void;
  onToggle: (id: string) => void;
}) {
  const q = query.trim().toLowerCase();
  const matches = (item: NavItem) =>
    !q ||
    item.label.toLowerCase().includes(q) ||
    item.children?.some((c) => c.label.toLowerCase().includes(q));

  const visible = navItems.filter(matches);

  return (
    <nav
      aria-label="Research areas"
      className="rounded-2xl border border-border bg-card p-3 shadow-elegant"
    >
      <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        Research Areas
      </p>
      <ul className="space-y-1">
        {visible.map((item) => {
          const Icon = item.icon;
          const isOpen = openId === item.id;
          const isActive = active === item.id || item.children?.some((c) => c.id === active);
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => (item.children ? onToggle(item.id) : onSelect(item.id))}
                aria-expanded={item.children ? isOpen : undefined}
                aria-current={active === item.id ? "true" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                <Icon size={16} className={`shrink-0 ${isActive ? "text-gold" : "text-primary"}`} />
                <span className="min-w-0 flex-1 leading-snug">{item.label}</span>
                {item.children && (
                  <ChevronDown
                    size={14}
                    className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                )}
              </button>

              {item.children && (
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <ul className="overflow-hidden">
                    <div className="ml-6 mt-1 space-y-1 border-l border-gold/50 pl-3">
                      {item.children.map((c) => (
                        <li key={c.id}>
                          <button
                            type="button"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={() => onSelect(c.id)}
                            aria-current={active === c.id ? "true" : undefined}
                            className={`w-full rounded-md px-3 py-2 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                              active === c.id
                                ? "bg-secondary font-semibold text-primary"
                                : "text-muted-foreground hover:bg-secondary hover:text-primary"
                            }`}
                          >
                            {c.label}
                          </button>
                        </li>
                      ))}
                    </div>
                  </ul>
                </div>
              )}
            </li>
          );
        })}
        {visible.length === 0 && (
          <li className="px-3 py-4 text-sm text-muted-foreground">No matching areas.</li>
        )}
      </ul>
    </nav>
  );
}