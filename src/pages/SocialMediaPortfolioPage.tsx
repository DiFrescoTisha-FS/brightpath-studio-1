import { useState } from 'react';
import {
  BrightPathGradientTitle,
  SocialMediaCard,
  SocialMediaCaseStudyPage,
} from '../components/portfolio';
import { useAppStore } from '@/store/appStore';
import {
  daleTiffanySocialCaseStudy,
  livingBetterLifeSocialCaseStudy,
} from '@/data/caseStudies';
import { PageMeta } from '@/components/PageMeta';
import { PORTFOLIO_BACKGROUNDS } from '@/config/pageBackgrounds';

type ViewState = 'grid' | 'dale-tiffany-social' | 'living-better-life-social';

export default function SocialMediaPortfolioPage() {
  const { theme } = useAppStore();
  const [view, setView] = useState<ViewState>('grid');
  const socialCards = [
    {
      caseStudy: daleTiffanySocialCaseStudy,
      onViewCaseStudy: () => {
        setView('dale-tiffany-social');
        window.scrollTo(0, 0);
      },
    },
    {
      caseStudy: livingBetterLifeSocialCaseStudy,
      onViewCaseStudy: () => {
        setView('living-better-life-social');
        window.scrollTo(0, 0);
      },
    },
  ];

  if (view === 'dale-tiffany-social') {
    return (
      <SocialMediaCaseStudyPage
        caseStudy={daleTiffanySocialCaseStudy}
        onBack={() => setView('grid')}
        theme={theme}
      />
    );
  }

  if (view === 'living-better-life-social') {
    return (
      <SocialMediaCaseStudyPage
        caseStudy={livingBetterLifeSocialCaseStudy}
        onBack={() => setView('grid')}
        theme={theme}
      />
    );
  }

  // Same artwork and treatment as the Portfolio page (see
  // src/config/pageBackgrounds.ts). No overlays on top of it.
  const bgImages = theme === 'dark' ? PORTFOLIO_BACKGROUNDS.dark : PORTFOLIO_BACKGROUNDS.light;

  return (
    <>
      {/* Responsive background images */}
      <style>{`
        @media (max-width: 767px) {
          .social-media-page-bg {
            background-image: url('${bgImages.mobile}');
          }
        }
        @media (min-width: 768px) {
          .social-media-page-bg {
            background-image: url('${bgImages.desktop}');
          }
        }
      `}</style>
    <div className="social-media-page-bg min-h-screen pt-32 pb-16 bg-cover bg-center bg-no-repeat md:bg-fixed">
      <PageMeta
        title="Social Media Content"
        description="Social media content and strategy work from BrightPath Web Studio — Dale Tiffany luxury lighting, Living Better Life wellness, and more."
        path="/social-media"
      />
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <BrightPathGradientTitle
            as="h1"
            className="mb-4 font-poppins"
            gradientWords={['Content']}
          >
            Social Media Content
          </BrightPathGradientTitle>
          {/* Light mode takes `.services-body` (as on the About artwork):
              `text-muted-foreground` measured 4.29-4.40:1 on the light artwork. */}
          <p className={`${theme === 'light' ? 'services-body' : 'text-muted-foreground'} max-w-xl mx-auto`}>
            Explore our social media case studies showcasing content creation and brand storytelling across platforms.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 max-w-4xl mx-auto">
          {socialCards.map((card, index) => (
            <SocialMediaCard
              key={card.caseStudy.id}
              index={index}
              caseStudy={card.caseStudy}
              onViewCaseStudy={card.onViewCaseStudy}
              className="w-full sm:w-80 md:w-96"
            />
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
