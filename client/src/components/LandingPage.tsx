import type { LandingCopy } from "../lib/copy";

import HeroAndInteractiveRecipe from "../sections/hero-and-interactive-recipe/App";
import "../sections/hero-and-interactive-recipe/style.css";

import PositioningMetrics from "../sections/positioning-metrics/App";
import "../sections/positioning-metrics/style.css";

import DocumentGallery from "../sections/document-gallery/App";
import "../sections/document-gallery/style.css";

import BatteriesIncludedDeveloper from "../sections/batteries-included-developer/App";
import "../sections/batteries-included-developer/style.css";

import DetailedSearchFeatures from "../sections/detailed-search-features/App";
import "../sections/detailed-search-features/style.css";

import SearchEngineComparison from "../sections/search-engine-comparison/App";
import "../sections/search-engine-comparison/style.css";

import SupportChannels from "../sections/support-channels/App";
import "../sections/support-channels/style.css";

import FaqGuidance from "../sections/faq-guidance/App";
import "../sections/faq-guidance/style.css";

import ClosingSearchCallTo from "../sections/closing-search-call-to/App";
import "../sections/closing-search-call-to/style.css";

interface LandingPageProps {
  copy: LandingCopy;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}

export function LandingPage({ copy, onTry, onNavigate }: LandingPageProps) {
  return (
    <div className="landing">
      <div className="hero-and-interactive-recipe-root">
        <HeroAndInteractiveRecipe copy={copy} onTry={onTry} onNavigate={onNavigate} />
      </div>
      <div className="positioning-metrics-root">
        <PositioningMetrics copy={copy} />
      </div>
      <div className="document-gallery-root">
        <DocumentGallery copy={copy} onTry={onTry} />
      </div>
      <div className="batteries-included-developer-root">
        <BatteriesIncludedDeveloper copy={copy} />
      </div>
      <div className="detailed-search-features-root">
        <DetailedSearchFeatures copy={copy} onTry={onTry} />
      </div>
      <div className="search-engine-comparison-root">
        <SearchEngineComparison copy={copy} onTry={onTry} />
      </div>
      <div className="support-channels-root">
        <SupportChannels copy={copy} />
      </div>
      <div className="faq-guidance-root">
        <FaqGuidance copy={copy} />
      </div>
      <div className="closing-search-call-to-root">
        <ClosingSearchCallTo copy={copy} onTry={onTry} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
