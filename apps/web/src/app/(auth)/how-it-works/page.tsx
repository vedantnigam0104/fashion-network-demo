import BeDiscovered from '@/src/assets/how-it-works/be-discovered.png';
import CreateProfileImage from '@/src/assets/how-it-works/create-your-profile.png';
import FindOpportunityImage from '@/src/assets/how-it-works/find-opportunities-bg.jpg';
import FindOppertunity from '@/src/assets/how-it-works/find-opportunities.png';
import GetStart from '@/src/components/home/GetStart';
import CreateYourProfile from '@/src/components/how-it-works/CreateYourProfile';
import ExpandCareer from '@/src/components/how-it-works/ExpandCareer';
import HowItWorksHeroSection from '@/src/components/how-it-works/HowItWorksHeroSection';

export default function HowItWorks() {
  return (
    <div className='w-full overflow-x-hidden'>
      <HowItWorksHeroSection />
      {/* <TrendsapioMarquee /> */}

      <ExpandCareer />
      <CreateYourProfile
        title="Create Your Profile"
        variant="border"
        description="Personalize your experience and add your own flare by showcasing head shots, brand logo, photos, videos and more."
        image={CreateProfileImage}
        alt="create-your-profile"
        reverse={undefined}
        bgImage=""
      />

      <CreateYourProfile
        title="Be Discovered"
        description="With our trusted and returning business clients, you can find opportunities that speak to you and benefit your practice."
        image={BeDiscovered}
        alt="be-discovered"
        reverse
        variant="be-discovered"
        bgImage=""
      />

      <CreateYourProfile
        title="Find Opportunities"
        description="Find your perfect fit by networking with industry professionals and customers across the prominent fashion and creative hubs across the globe."
        image={FindOppertunity}
        alt="find-opportunities"
        variant="find-opportunities"
        reverse
        bgImage={FindOpportunityImage}
      />
      <GetStart />
    </div>
  );
}
