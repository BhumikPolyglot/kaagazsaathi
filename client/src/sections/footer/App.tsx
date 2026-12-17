import type { LandingCopy } from "../../lib/copy";

interface FooterProps {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate?: (sectionId: string) => void;
}

const COLUMN_TARGETS = [
  ["home", "features", "how", "try"],
  ["docs", "docs", "docs", "docs"],
  ["privacy", "privacy", "faq", "faq"],
] as const;

export default function FooterSection({ copy, onTry, onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <div className="brand">
              <span className="brand-mark" aria-hidden="true">
                क
              </span>
              <span className="brand-name">{copy.brand}</span>
            </div>
            <p>{copy.footer.tagline}</p>
          </div>

          <div className="footer-columns">
            {copy.footer.columns.map((column, colIdx) => (
              <div key={column.title} className="footer-column">
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link, linkIdx) => {
                    const target = COLUMN_TARGETS[colIdx]?.[linkIdx] ?? "try";
                    return (
                      <li key={link}>
                        <a
                          href={target === "try" ? "#try" : `#${target}`}
                          className="footer-link"
                          onClick={(event) => {
                            event.preventDefault();
                            if (target === "try" || !onNavigate) {
                              onTry();
                            } else {
                              onNavigate(target);
                            }
                          }}
                        >
                          {link}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>{copy.footer.legalNote}</p>
          <span className="footer-copyright">{copy.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
