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
      className={`vc-theme-btn ${compact ? "is-compact" : ""}`}
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to Light Gold theme" : "Switch to Dark Gold theme"}
      title={isDark ? "Light + Gold" : "Dark + Gold"}
    >
      <span className="vc-theme-icon" aria-hidden="true">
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
        className={`fd-topbar vc-navbar ${visible ? "is-in" : ""} ${
          hasSoundToggle ? "has-sound" : ""
        }`}
      >
        <Link to="/" className="vc-brand" aria-label="VEDACHAL Home">
          <span className="vc-brand-text">VEDACHAL</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="vc-nav-desktop" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            if (!item.children) {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`vc-nav-link ${active ? "is-current" : ""}`}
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
                className="vc-nav-group"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`vc-nav-link vc-nav-trigger ${active ? "is-current" : ""}`}
                  onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.8}
                    className={`vc-nav-chev ${isOpen ? "is-open" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  role="menu"
                  className={`vc-dropdown ${isOpen ? "is-open" : ""}`}
                >
                  {item.children.map((child) => {
                    const Icon = child.Icon;
                    return (
                      <Link
                        key={child.to}
                        to={child.to}
                        role="menuitem"
                        className={`vc-dropdown-item ${
                          pathname === child.to ? "is-current" : ""
                        }`}
                      >
                        <span className="vc-dropdown-icon" aria-hidden="true">
                          <Icon size={15} strokeWidth={1.6} />
                        </span>
                        <span className="vc-dropdown-copy">
                          <span className="vc-dropdown-label">{child.label}</span>
                          <span className="vc-dropdown-desc">{child.desc}</span>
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
        <div className="vc-mobile-actions">
          <ThemeToggleButton isDark={isDark} toggleTheme={toggleTheme} compact />
          <button
            type="button"
            className={`vc-burger ${mobileOpen ? "is-open" : ""}`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`vc-mobile-drawer ${mobileOpen ? "is-open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="vc-mobile-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            if (!item.children) {
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`vc-mobile-link ${pathname === item.to ? "is-current" : ""}`}
                >
                  {item.label}
                </Link>
              );
            }

            const expanded = Boolean(mobileExpanded[item.id]);
            return (
              <div key={item.id} className="vc-mobile-group">
                <button
                  type="button"
                  className={`vc-mobile-link vc-mobile-trigger ${
                    isGroupActive(item) ? "is-current" : ""
                  }`}
                  aria-expanded={expanded}
                  onClick={() => toggleMobileGroup(item.id)}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.6}
                    className={`vc-nav-chev ${expanded ? "is-open" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {expanded && (
                  <div className="vc-mobile-sub">
                    {item.children.map((child) => {
                      const Icon = child.Icon;
                      return (
                        <Link
                          key={child.to}
                          to={child.to}
                          className={`vc-mobile-sublink ${
                            pathname === child.to ? "is-current" : ""
                          }`}
                        >
                          <span className="vc-dropdown-icon" aria-hidden="true">
                            <Icon size={15} strokeWidth={1.6} />
                          </span>
                          <span>
                            <strong>{child.label}</strong>
                            <span>{child.desc}</span>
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
            className={`vc-mobile-link vc-mobile-secondary ${
              pathname === "/ledger" ? "is-current" : ""
            }`}
          >
            The Ledger
          </Link>
          <button
            type="button"
            className="vc-mobile-theme-row"
            onClick={toggleTheme}
          >
            <span>Theme</span>
            <span className="vc-mobile-theme-pill">
              {isDark ? <Sun size={14} strokeWidth={1.7} /> : <Moon size={14} strokeWidth={1.7} />}
              <span>{isDark ? "Dark + Gold" : "Light + Gold"}</span>
            </span>
          </button>
        </nav>
      </div>
    </>
  );
}
