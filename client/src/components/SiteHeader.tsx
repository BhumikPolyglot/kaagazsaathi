import { useEffect, useRef, useState } from "react";
import type { Language } from "@shared/schema";
import { GoogleTranslate } from "./GoogleTranslate";
import type { LandingCopy } from "../lib/copy";
import type { AppView } from "../lib/flow-types";

interface SiteHeaderProps {
  language: Language;
  copy: LandingCopy;
  view: AppView;
  topOffset?: number;
  transparentOverHero?: boolean;
  canInstall?: boolean;
  onInstallApp?: () => void;
  onNavigate: (sectionId: string) => void;
  onTry: () => void;
  onToggleLanguage: () => void;
  onSelectSiteLanguage?: (language: Language) => void;
}

function BrandLogo() {
  return (
    <span className="ks-brand-lockup notranslate" translate="no">
      <img
        src="/logo.jpg"
        alt=""
        className="ks-brand-logo-img"
        width="30"
        height="30"
        aria-hidden="true"
      />
      <span className="ks-brand-text">KaagazSaathi</span>
    </span>
  );
}

const SECTION_IDS = ["home", "docs", "features", "how", "faq"] as const;

export function SiteHeader({
  language,
  copy,
  view,
  topOffset = 0,
  transparentOverHero = false,
  canInstall = false,
  onInstallApp,
  onNavigate,
  onTry,
  onToggleLanguage,
  onSelectSiteLanguage,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 32);
      if (view !== "home") return;
      let current = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [view]);

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        hamburgerRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const navItems = SECTION_IDS.map((id) => ({
    id,
    label: copy.nav[id],
  }));

  const isTransparent = transparentOverHero && view === "home" && !scrolled && !menuOpen;
  const effectiveTop = view === "home" && !scrolled ? topOffset : 0;

  function handleNavClick(sectionId: string) {
    setMenuOpen(false);
    onNavigate(sectionId);
  }

  function handleTryClick() {
    setMenuOpen(false);
    onTry();
  }

  return (
    <header
      className={isTransparent ? "site-header is-transparent" : "site-header is-solid"}
      style={{ top: effectiveTop }}
    >
      <a className="skip-link" href="#main-content">
        {language === "hi" ? "मुख्य सामग्री पर जाएँ" : "Skip to main content"}
      </a>
      <div className="ts-nav-shell">
        <a
          className="brand ts-brand"
          href="#home"
          aria-label="KaagazSaathi home"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick("home");
          }}
        >
          <BrandLogo />
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isCurrent = view === "home" && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isCurrent ? "nav-link is-active" : "nav-link"}
                aria-current={isCurrent ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="ts-translate-slot">
          <GoogleTranslate onSelectSiteLanguage={onSelectSiteLanguage} />
        </div>

        <div className="header-actions">
          {canInstall && onInstallApp && (
            <button
              type="button"
              className="lang-toggle"
              onClick={onInstallApp}
            >
              {language === "hi" ? "ऐप इंस्टॉल करें" : "Install App"}
            </button>
          )}
          <button
            type="button"
            className="lang-toggle notranslate"
            translate="no"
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
            <span>{copy.nav.try}</span>
            <i aria-hidden="true">→</i>
          </button>
        </div>

        <div className="ts-mobile-right">
          <button
            type="button"
            className="lang-toggle mobile-lang-btn notranslate"
            translate="no"
            onClick={onToggleLanguage}
            aria-label={copy.toggleAria}
          >
            {copy.toggleLabel}
          </button>
          <button
            ref={hamburgerRef}
            type="button"
            className="ts-hamburger"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="ts-mobile-drawer is-open"
          style={{ top: effectiveTop + 68 }}
        >
          <div className="ts-drawer-top">
            <span className="ts-drawer-title">
              {language === "hi" ? "मेनू" : "Menu"}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              className="ts-drawer-close"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              ×
            </button>
          </div>

          <nav className="ts-drawer-links" aria-label="Mobile navigation links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavClick(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ts-drawer-actions">
            <button
              type="button"
              className="ts-drawer-lang notranslate"
              translate="no"
              onClick={() => {
                onToggleLanguage();
                setMenuOpen(false);
              }}
            >
              {copy.toggleLabel}
            </button>
            {canInstall && onInstallApp && (
              <button
                type="button"
                className="ts-drawer-lang"
                onClick={() => {
                  onInstallApp();
                  setMenuOpen(false);
                }}
              >
                {language === "hi" ? "ऐप इंस्टॉल करें" : "Install App"}
              </button>
            )}
            <button type="button" className="nav-quick" onClick={handleTryClick}>
              <span>{copy.nav.try}</span>
              <i aria-hidden="true">→</i>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
