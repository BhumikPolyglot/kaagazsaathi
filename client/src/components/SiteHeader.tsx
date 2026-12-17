import { useEffect, useRef, useState } from "react";
import type { LandingCopy } from "../lib/copy";
import type { AppView } from "../lib/flow-types";

const NAV_SECTIONS = [
  { id: "home", key: "home" },
  { id: "features", key: "features" },
  { id: "how", key: "how" },
  { id: "docs", key: "docs" },
  { id: "privacy", key: "privacy" },
  { id: "faq", key: "faq" },
] as const;

interface SiteHeaderProps {
  copy: LandingCopy;
  view: AppView;
  onNavigate: (sectionId: string) => void;
  onTry: () => void;
  onToggleLanguage: () => void;
}

export function SiteHeader({
  copy,
  view,
  onNavigate,
  onTry,
  onToggleLanguage,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        hamburgerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    hamburgerRef.current?.focus();
  }

  function handleNavClick(sectionId: string) {
    setMenuOpen(false);
    onNavigate(sectionId);
  }

  function handleTryClick() {
    setMenuOpen(false);
    onTry();
  }

  return (
    <header className="site-header">
      <div className="ts-nav-shell">
        <a
          className="brand ts-brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick("home");
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            क
          </span>
          <span className="brand-name">{copy.brand}</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          {NAV_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={
                view === "home" && section.id === "home"
                  ? "nav-link is-active"
                  : "nav-link"
              }
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(section.id);
              }}
            >
              {copy.nav[section.key]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={onToggleLanguage}
            aria-label={copy.toggleAria}
          >
            {copy.toggleLabel}
          </button>
          <button
            type="button"
            className={view === "try" ? "nav-quick is-active" : "nav-quick"}
            onClick={handleTryClick}
          >
            {copy.nav.try}
          </button>
          <button
            ref={hamburgerRef}
            type="button"
            className="ts-hamburger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={menuOpen ? "ts-mobile-drawer is-open" : "ts-mobile-drawer"}
        aria-hidden={!menuOpen}
      >
        <div className="ts-drawer-top">
          <span className="brand ts-brand">
            <span className="brand-mark" aria-hidden="true">
              क
            </span>
            <span className="brand-name">{copy.brand}</span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            className="ts-drawer-close"
            aria-label="Close menu"
            onClick={closeMenu}
          >
            ×
          </button>
        </div>

        <nav className="ts-drawer-links" aria-label="Mobile navigation">
          {NAV_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(section.id);
              }}
            >
              {copy.nav[section.key]}
            </a>
          ))}
        </nav>

        <div className="ts-drawer-actions">
          <button
            type="button"
            className="pill pill-primary"
            tabIndex={menuOpen ? 0 : -1}
            onClick={handleTryClick}
          >
            {copy.nav.try} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </header>
  );
}
