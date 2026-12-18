import type { Language } from "@shared/schema";
import Footer from "../sections/footer/App.jsx";
import "../sections/footer/style.css";

interface SiteFooterProps {
  language: Language;
  onTry: () => void;
  onNavigate?: (sectionId: string) => void;
  onToggleLanguage: () => void;
}

export function SiteFooter({
  language,
  onTry,
  onNavigate,
  onToggleLanguage,
}: SiteFooterProps) {
  return (
    <div className="footer-root">
      <Footer
        language={language}
        onTry={onTry}
        onNavigate={onNavigate}
        onToggleLanguage={onToggleLanguage}
      />
    </div>
  );
}
