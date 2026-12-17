import type { LandingCopy } from "../lib/copy";

interface SiteFooterProps {
  copy: LandingCopy;
  onTry: () => void;
}

export function SiteFooter({ copy, onTry }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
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
          {copy.footer.columns.map((column) => (
            <div key={column.title} className="footer-column">
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#home"
                      onClick={(event) => {
                        event.preventDefault();
                        onTry();
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>{copy.footer.legalNote}</p>
        <span>{copy.footer.copyright}</span>
      </div>
    </footer>
  );
}
