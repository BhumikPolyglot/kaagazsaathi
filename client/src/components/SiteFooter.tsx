import type { LandingCopy } from "../lib/copy";
import FooterSection from "../sections/footer/App";
import "../sections/footer/style.css";

interface SiteFooterProps {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate?: (sectionId: string) => void;
}

export function SiteFooter({ copy, onTry, onNavigate }: SiteFooterProps) {
  return (
    <div className="footer-root">
      <FooterSection copy={copy} onTry={onTry} onNavigate={onNavigate} />
    </div>
  );
}
