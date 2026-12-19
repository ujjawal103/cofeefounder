import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  {
    label: "Reservation",
    id: "reservation",
    children: [
      { label: "VIP Booking", desc: "Private tasting salon & flight", to: "/reservation/vip" },
      { label: "Table Booking", desc: "Main island & cafe seating", to: "/reservation/table" },
    ],
  },
  { label: "Menu Interaction", to: "/menu-interaction" },
  {
    label: "Franchise",
    id: "franchise",
    children: [
      { label: "Premium Cafe", desc: "Architectural flagship bar", to: "/franchise/premium-cafe" },
      { label: "Fine Dine", desc: "Culinary & coffee destination", to: "/franchise/fine-dine" },
    ],
  },
];

function ChevronDown({ open }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`vc-nav-chev ${open ? "is-open" : ""}`}
      aria-hidden="true"
    >
      <path d="M6 9l6 6l6 -6" />
    </svg>
  );
}

export default function Navbar({ visible = true, hasSoundToggle = false }) {
  const { pathname } = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const navRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  // Close on Escape or outside click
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

  // Lock body scroll when mobile drawer is open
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
                  <ChevronDown open={isOpen} />
                </button>

                <div
                  role="menu"
                  className={`vc-dropdown ${isOpen ? "is-open" : ""}`}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      role="menuitem"
                      className={`vc-dropdown-item ${
                        pathname === child.to ? "is-current" : ""
                      }`}
                    >
                      <span className="vc-dropdown-label">{child.label}</span>
                      <span className="vc-dropdown-desc">{child.desc}</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Mobile Hamburger */}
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
                  <ChevronDown open={expanded} />
                </button>
                {expanded && (
                  <div className="vc-mobile-sub">
                    {item.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className={`vc-mobile-sublink ${
                          pathname === child.to ? "is-current" : ""
                        }`}
                      >
                        <strong>{child.label}</strong>
                        <span>{child.desc}</span>
                      </Link>
                    ))}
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
        </nav>
      </div>
    </>
  );
}
