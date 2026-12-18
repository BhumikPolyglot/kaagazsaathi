import type { Language } from "@shared/schema";
import type { LandingCopy } from "../lib/copy";

import AWebsiteMakesItReal from "../sections/a-website-makes-it-real/App.jsx";
import "../sections/a-website-makes-it-real/style.css";
import GrowYourBusiness from "../sections/grow-your-business/App.jsx";
import "../sections/grow-your-business/style.css";
import EverythingYouNeedOnOne from "../sections/everything-you-need-on-one/App.jsx";
import "../sections/everything-you-need-on-one/style.css";
import GetStartedWithAiOr from "../sections/get-started-with-ai-or/App.jsx";
import "../sections/get-started-with-ai-or/style.css";
import FindADomain from "../sections/find-a-domain/App.jsx";
import "../sections/find-a-domain/style.css";
import TrustedByEntrepreneurs from "../sections/trusted-by-entrepreneurs/App.jsx";
import "../sections/trusted-by-entrepreneurs/style.css";
import MadeWithSquarespace from "../sections/made-with-squarespace/App.jsx";
import "../sections/made-with-squarespace/style.css";
import HowToBuildAWebsite from "../sections/how-to-build-a-website/App.jsx";
import "../sections/how-to-build-a-website/style.css";
import FrequentlyAskedQuestions from "../sections/frequently-asked-questions/App.jsx";
import "../sections/frequently-asked-questions/style.css";
import Section from "../sections/section/App.jsx";
import "../sections/section/style.css";
import StartYourFreeWebsite from "../sections/start-your-free-website/App.jsx";
import "../sections/start-your-free-website/style.css";

interface LandingPageProps {
  language: Language;
  copy: LandingCopy;
  promoVisible: boolean;
  onClosePromo: () => void;
  onTry: () => void;
  onNavigate: (sectionId: string) => void;
}

export function LandingPage({
  language,
  copy,
  promoVisible,
  onClosePromo,
  onTry,
  onNavigate,
}: LandingPageProps) {
  return (
    <div className="landing">
      <div className="a-website-makes-it-real-root">
        <AWebsiteMakesItReal
          language={language}
          promoVisible={promoVisible}
          onClosePromo={onClosePromo}
          onTry={onTry}
        />
      </div>
      <div className="grow-your-business-root">
        <GrowYourBusiness language={language} onTry={onTry} />
      </div>
      <div className="everything-you-need-on-one-root">
        <EverythingYouNeedOnOne language={language} onTry={onTry} />
      </div>
      <div className="get-started-with-ai-or-root">
        <GetStartedWithAiOr language={language} onTry={onTry} />
      </div>
      <div className="find-a-domain-root">
        <FindADomain language={language} copy={copy} onTry={onTry} />
      </div>
      <div className="trusted-by-entrepreneurs-root">
        <TrustedByEntrepreneurs language={language} />
      </div>
      <div className="made-with-squarespace-root">
        <MadeWithSquarespace language={language} onTry={onTry} />
      </div>
      <div className="how-to-build-a-website-root">
        <HowToBuildAWebsite language={language} />
      </div>
      <div className="frequently-asked-questions-root">
        <FrequentlyAskedQuestions language={language} copy={copy} />
      </div>
      <div className="section-root">
        <Section language={language} onTry={onTry} onNavigate={onNavigate} />
      </div>
      <div className="start-your-free-website-root">
        <StartYourFreeWebsite language={language} onTry={onTry} />
      </div>
    </div>
  );
}
