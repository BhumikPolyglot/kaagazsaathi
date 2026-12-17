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
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("home");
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
                onNavigate(section.id);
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
            className={
              view === "try"
                ? "btn-cap btn-cap-primary btn-nav is-active"
                : "btn-cap btn-cap-primary btn-nav"
            }
            onClick={onTry}
          >
            {copy.nav.try}
          </button>
        </div>
      </div>
    </header>
  );
}
