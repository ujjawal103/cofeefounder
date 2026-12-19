import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Building2,
  ChevronDown,
  Crown,
  Moon,
  Store,
  Sun,
  Utensils,
} from "lucide-react";
import { useTheme } from "../hooks/useTheme.js";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  {
    label: "Reservation",
    id: "reservation",
    children: [
      {
        label: "VIP Booking",
        desc: "Private tasting salon & flight",
        to: "/reservation/vip",
        Icon: Crown,
      },
      {
        label: "Table Booking",
        desc: "Dining room & central counter",
        to: "/reservation/table",
        Icon: Utensils,
      },
    ],
  },
  { label: "Menu Interaction", to: "/menu-interaction" },
  {
    label: "Franchise",
    id: "franchise",
    children: [
      {
        label: "Premium Cafe",
        desc: "Refined cafe & beverage bar",
        to: "/franchise/premium-cafe",
        Icon: Store,
      },
      {
        label: "Fine Dine",
        desc: "Flagship culinary destination",
        to: "/franchise/fine-dine",
        Icon: Building2,
      },
    ],
  },
];

function ThemeToggleButton({ isDark, toggleTheme, compact = false }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Gold theme" : "Switch to Dark Gold theme"}
      title={isDark ? "Light + Gold" : "Dark + Gold"}
      className={`inline-flex shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-primary)] [box-shadow:0_2px_10px_var(--color-shadow)] [transition:border-color_var(--transition-fast),background-color_var(--transition-fast),color_var(--transition-fast),transform_var(--transition-fast)] hover:scale-[1.05] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] ${
        compact ? "h-[2.2rem] w-[2.2rem]" : "h-[2.35rem] w-[2.35rem]"
      }`}
    >
      <span className="inline-flex items-center justify-center" aria-hidden="true">
        {isDark ? <Sun size={16} strokeWidth={1.7} /> : <Moon size={16} strokeWidth={1.7} />}
      </span>
    </button>
  );
}

export default function Navbar({ visible = true, hasSoundToggle = false }) {
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const navRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const isGroupActive = (item) =>
    item.children?.some((child) => pathname.startsWith(child.to));

  const toggleMobileGroup = (id) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed left-0 right-0 top-0 z-[45] flex h-20 items-center justify-between gap-5 border-b border-[var(--color-border-subtle)] bg-[var(--color-header-bg)] px-6 backdrop-blur-[12px] [transition:opacity_0.6s_ease_0.2s,background-color_var(--transition-theme),border-color_var(--transition-theme)] md:px-10 xl:px-20 ${
          visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <Link
          to="/"
          aria-label="VEDACHAL Home"
          className={`inline-flex shrink-0 items-center gap-[0.65rem] ${
            hasSoundToggle ? "ml-[3.4rem] lg:ml-0" : ""
          }`}
        >
          <span className="font-serif text-[1.55rem] font-medium uppercase tracking-[0.16em] text-[var(--color-text-strong)] [transition:color_var(--transition-theme)]">
            VEDACHAL
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav
          aria-label="Primary navigation"
          className={`hidden items-center gap-[1.65rem] lg:flex ${
            hasSoundToggle ? "lg:mr-[3.75rem]" : ""
          }`}
        >
          {NAV_ITEMS.map((item) => {
            if (!item.children) {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative inline-flex items-center gap-[0.35rem] whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.2em] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)] ${
                    active ? "text-[var(--color-primary)]" : "text-[var(--color-text-secondary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.id;
            const active = isGroupActive(item);

            return (
              <div
                key={item.id}
                className="relative py-2"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                  className={`relative inline-flex items-center gap-[0.35rem] whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.2em] [transition:color_var(--transition-fast)] hover:text-[var(--color-primary)] ${
                    active ? "text-[var(--color-primary)]" : "text-[var(--color-text-secondary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={`[transition:transform_var(--transition-fast)] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  role="menu"
                  className={`absolute left-1/2 top-full z-[60] min-w-[272px] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-dropdown-bg)] p-2 backdrop-blur-[14px] [box-shadow:0_22px_48px_-20px_var(--color-shadow-strong)] ${
                    isOpen
                      ? "pointer-events-auto visible -translate-x-1/2 translate-y-0 opacity-100 [transition:opacity_var(--transition-fast),transform_var(--transition-fast),visibility_0s,background-color_var(--transition-theme)]"
                      : "pointer-events-none invisible -translate-x-1/2 translate-y-2 opacity-0 [transition:opacity_var(--transition-fast),transform_var(--transition-fast),visibility_0s_linear_0.22s,background-color_var(--transition-theme)]"
                  }`}
                >
                  {item.children.map((child) => {
                    const Icon = child.Icon;
                    const childActive = pathname === child.to;
                    return (
                      <Link
                        key={child.to}
                        to={child.to}
                        role="menuitem"
                        className={`group flex items-center gap-[0.85rem] rounded-[var(--radius-sm)] px-[0.9rem] py-3 [transition:background-color_0.2s_ease,color_0.2s_ease] hover:bg-[var(--color-primary-soft)] ${
                          childActive ? "bg-[var(--color-primary-soft)]" : ""
                        }`}
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)]"
                          aria-hidden="true"
                        >
                          <Icon size={15} strokeWidth={1.6} />
                        </span>
                        <span className="flex flex-col gap-[0.16rem]">
                          <span
                            className={`text-[0.72rem] font-semibold uppercase tracking-[0.18em] group-hover:text-[var(--color-primary)] ${
                              childActive
                                ? "text-[var(--color-primary)]"
                                : "text-[var(--color-text-strong)]"
                            }`}
                          >
                            {child.label}
                          </span>
                          <span className="text-[0.76rem] text-[var(--color-text-muted)]">
                            {child.desc}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <ThemeToggleButton isDark={isDark} toggleTheme={toggleTheme} />
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggleButton isDark={isDark} toggleTheme={toggleTheme} compact />
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 flex-col justify-center gap-[6px] p-2"
          >
            <span
              className={`block h-[1.5px] w-full bg-[var(--color-text-strong)] [transition:transform_0.25s_ease,background-color_var(--transition-theme)] ${
                mobileOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-full bg-[var(--color-text-strong)] [transition:transform_0.25s_ease,background-color_var(--transition-theme)] ${
                mobileOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 bottom-0 top-20 z-[44] overflow-y-auto bg-[var(--color-drawer-bg)] p-8 backdrop-blur-[14px] lg:hidden ${
          mobileOpen
            ? "visible translate-y-0 opacity-100 [transition:opacity_0.25s_ease,transform_0.25s_ease,visibility_0s,background-color_var(--transition-theme)]"
            : "invisible -translate-y-[10px] opacity-0 [transition:opacity_0.25s_ease,transform_0.25s_ease,visibility_0s_linear_0.25s,background-color_var(--transition-theme)]"
        }`}
      >
        <nav className="flex flex-col" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            if (!item.children) {
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex w-full items-center justify-between border-b border-[var(--color-border)] py-[1.1rem] text-left font-serif text-[1.85rem] font-light ${
                    pathname === item.to
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text-strong)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const expanded = Boolean(mobileExpanded[item.id]);
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => toggleMobileGroup(item.id)}
                  className={`flex w-full items-center justify-between border-b border-[var(--color-border)] py-[1.1rem] text-left font-serif text-[1.85rem] font-light ${
                    isGroupActive(item)
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text-strong)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={`[transition:transform_var(--transition-fast)] ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="flex flex-col gap-[0.85rem] border-b border-[var(--color-border)] pb-4 pl-2 pt-2">
                    {item.children.map((child) => {
                      const Icon = child.Icon;
                      const childActive = pathname === child.to;
                      return (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="flex items-center gap-[0.85rem]"
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)]"
                            aria-hidden="true"
                          >
                            <Icon size={15} strokeWidth={1.6} />
                          </span>
                          <span className="flex flex-col gap-[0.12rem]">
                            <strong
                              className={`text-[0.78rem] font-semibold uppercase tracking-[0.18em] ${
                                childActive
                                  ? "text-[var(--color-primary)]"
                                  : "text-[var(--color-text-strong)]"
                              }`}
                            >
                              {child.label}
                            </strong>
                            <span className="text-[0.82rem] text-[var(--color-text-muted)]">
                              {child.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          <Link
            to="/ledger"
            className={`mt-5 flex w-full items-center justify-between border-b border-[var(--color-border)] py-[1.1rem] text-left font-sans text-[0.78rem] font-semibold uppercase tracking-[0.24em] ${
              pathname === "/ledger"
                ? "text-[var(--color-primary)]"
                : "text-[var(--color-text-muted)]"
            }`}
          >
            The Ledger
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-between py-5 text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]"
          >
            <span>Theme</span>
            <span className="inline-flex items-center gap-[0.45rem] rounded-[var(--radius-pill)] border border-[var(--color-primary-border)] bg-[var(--color-primary-soft)] px-[0.9rem] py-[0.45rem] text-[0.7rem] text-[var(--color-primary)]">
              {isDark ? <Sun size={14} strokeWidth={1.7} /> : <Moon size={14} strokeWidth={1.7} />}
              <span>{isDark ? "Dark + Gold" : "Light + Gold"}</span>
            </span>
          </button>
        </nav>
      </div>
    </>
  );
}
