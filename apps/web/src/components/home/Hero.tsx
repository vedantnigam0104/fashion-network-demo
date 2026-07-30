import { Button } from '@shared/ui/Button';
import Image, { type StaticImageData } from 'next/image';
import React from 'react';

interface HeroSectionProps {
  heroSrc: StaticImageData | string;
  stampSrc?: StaticImageData | string;
  heading?: React.ReactNode;
  subheading?: React.ReactNode;
  primaryHref?: string;
  secondaryHref?: string;
  primaryLabel?: React.ReactNode;
  secondaryLabel?: React.ReactNode;
}

export default function HeroSection({
  heroSrc,
  heading = 'Collaborate with Trendsetters and Artists Worldwide',
  subheading = 'Join the creative talent marketplace. Showcase your fashion and artistic intelligence.',
  primaryHref = '/signup',
  secondaryHref = '/business',
  primaryLabel = 'Become a Trendsetter',
  secondaryLabel = 'Hire Talent',
}: HeroSectionProps) {
  return (
    <section className="relative mx-auto w-full max-w-[1920px] px-[15px] pb-[0px] pt-[40px] md:px-0 md:pb-[200px] md:pt-[150px]">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <div className="hero-section-content">
              <h1 className="text-[clamp(2.5rem,1.228vw+1.6rem,40px)] font-bold leading-[1.3]">
                {heading}
              </h1>
              <p className="my-[35px] text-[clamp(1.6rem,0.702vw+1rem,1.6rem)] font-light leading-[38px]">
                {subheading}
              </p>

              {/* Action buttons (match Angular Material exactly) */}
              <div className="banner-action-btns flex flex-wrap items-start gap-3 md:items-center">
                {/* Primary gradient button */}
                <Button
                  asChild
                  height="48px"
                  className="mb-2 mr-3 inline-flex h-12 items-center justify-center rounded-full border border-[#d70000] bg-[linear-gradient(298.3deg,#d70000_12.8%,#c94848_92.39%)] px-8 font-medium leading-[48px] text-white hover:brightness-110 sm:mb-0">
                  <a href={primaryHref}>{primaryLabel}</a>
                </Button>

                {/* Stroked button (uses CSS vars for theming/hover) */}
                <Button
                  asChild
                  variant="secondary" // reference use; we override to stroked via className
                  height="48px"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-[color:var(--primary-stroked-button-border)] bg-[color:var(--primary-stroked-button-background)] px-8 leading-[48px] text-[color:var(--primary-stroked-button-text)] transition-colors duration-300 hover:bg-[color:var(--primary-stroked-button-hover-background)] hover:text-[color:var(--primary-stroked-button-hover-text)]">
                  <a href={secondaryHref}>{secondaryLabel}</a>
                </Button>
              </div>
            </div>
          </div>

          {/* Right column image (absolute on md+, relative on mobile) */}
          <div className="hero-image col-md-6 -mx-[15px] mt-[50px] md:absolute md:right-0 md:top-10 md:col-span-6 md:mx-0 md:mt-0 md:flex md:items-center md:justify-end md:p-0">
            <Image
              src={heroSrc}
              alt="Hero Image"
              width={674}
              height={614}
              priority
              className="h-auto max-h-[614px] object-cover mix-blend-hard-light md:rounded-bl-[50%] md:rounded-tl-[50%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
