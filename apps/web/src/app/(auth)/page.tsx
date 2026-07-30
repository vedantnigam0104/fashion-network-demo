import Explore from '@/src/components/home/Explore';
import Showcase from '@/src/components/home/Showcase';
import Network from '@/src/components/home/Network';
import PremiumHero from '@/src/components/landing/PremiumHero';
import PeopleGridSection from '@/src/components/landing/PeopleGridSection';
import CardGridSection from '@/src/components/landing/CardGridSection';
import PlatformStatsSection from '@/src/components/landing/PlatformStatsSection';
import TestimonialsSection from '@/src/components/landing/TestimonialsSection';
import {
  PremiumMembershipSection,
  FAQSection,
} from '@/src/components/landing/PremiumMembershipAndFaq';
import {
  WhyChooseUsSection,
  FinalCtaSection,
} from '@/src/components/landing/WhyChooseUsAndCta';

/**
 * Investor-demo landing page.
 *
 * Keeps the existing Navbar (rendered by (auth)/layout.tsx) and Footer
 * (rendered globally by ConditionalFooter) untouched — only this page's
 * own section composition changed. Sections marked "existing" below are
 * unmodified components already in the codebase, reused as requested;
 * everything else is new, backed by the mock `landingService` (no
 * backend calls, static JSON under /public/assets/json).
 *
 * NOTE: this stays a Server Component. Section components below take a
 * plain `dataType` string (not a function) specifically so no function
 * reference ever crosses the Server→Client boundary — passing a
 * function as a prop from a Server Component throws
 * "Functions cannot be passed directly to Client Components".
 */
const IndexPage = () => {
  return (
    <>
      <PremiumHero />

      <PlatformStatsSection />

      <PeopleGridSection
        title="Featured Designers"
        subtitle="Discover standout creative talent shaping the industry right now."
        dataType="designers"
      />

      <CardGridSection
        title="Featured Vendors"
        subtitle="Photographers, stylists, and studios trusted by top producers."
        dataType="vendors"
      />

      <PeopleGridSection
        title="Featured Models"
        subtitle="Editorial, runway, and commercial talent ready to book."
        dataType="models"
      />

      {/* existing */}
      <Showcase />

      <CardGridSection
        title="Featured Venues"
        subtitle="Iconic spaces for shoots, shows, and launches."
        dataType="venues"
        dark
      />

      <CardGridSection
        title="Upcoming Fashion Events"
        subtitle="Shows, summits, and showcases happening around the world."
        dataType="events"
      />

      {/* existing */}
      <Explore />

      <TestimonialsSection />

      {/* existing */}
      <Network />

      <WhyChooseUsSection />

      <PremiumMembershipSection />

      <FAQSection />

      <FinalCtaSection />
    </>
  );
};

export default IndexPage;
