import MissionAboutVision from '@/src/components/about-us/MissionAboutVision';
import GetStart from '@/src/components/home/GetStart';
import { tCustomServer } from '@/src/lib/tCustomServer';
import { Button } from '@shared/ui/Button';
import Image from 'next/image';
import AboutUsImg from 'public/images/about-us/about-banner.jpg';

export default function AboutUs() {
  return (
    <div className="mt-[6px] w-full overflow-hidden">
      {' '}
      {/* Added overflow-x-hidden */}
      <section className="relative w-full overflow-hidden pb-[200px] pt-[150px]">
        {/* Background vector image */}
        <div className="absolute bottom-[50px] left-1/3 z-0 -translate-x-1/2">
          <Image
            src="/images/about-us/vector-background.svg"
            alt=""
            width={1600}
            height={1600}
            className="max-w-none"
          />
        </div>

        {/* Container */}
        <div className="relative z-10 mx-auto max-w-[1920px]">
          <div className="relative">
            <div className="container mx-[320px] px-2">
              <div className="flex flex-wrap">
                {/* Left content with constrained max-width */}
                <div className="w-full md:w-1/2">
                  <div className="max-w-[650px]">
                    <h1 className="mb-8 mt-12 text-4xl font-bold md:text-6xl">
                      {tCustomServer('aboutUs.title')}
                    </h1>
                    <p className="mb-8 text-4xl leading-snug">
                      {tCustomServer('aboutUs.description')}
                    </p>
                    <Button className="mt-5" variant="black" height="50px">
                      {tCustomServer('aboutUs.cta.learnMore')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right positioned image - square shape */}
          <div className="absolute right-0 top-[-95px] flex items-center justify-end p-0">
            <Image
              src={AboutUsImg}
              alt="About Us"
              width={674}
              height={614}
              className="h-auto max-h-[614px] object-cover mix-blend-hard-light"
              priority
            />
          </div>
        </div>
      </section>
      <MissionAboutVision />
      <GetStart />
    </div>
  );
}
