'use client';
import Button from '@shared/ui/Button/button';
import { useRef, useState } from 'react';

const HowItWorksHeroSection = () => {
  const [videoStatus, setVideoStatus] = useState(true); // Start with paused state
  const videoRef = useRef<HTMLVideoElement>(null); // Properly type the ref

  const pausePlayVideo = () => {
    const video = videoRef.current;
    if (video) {
      if (videoStatus) {
        video.play();
        setVideoStatus(false);
      } else {
        video.pause();
        setVideoStatus(true);
      }
    }
  };

  const scrollToLearnMore = () => {
    // Add your scroll logic here
    console.log('Scroll to learn more section');
  };

  // Play Icon Component
  const PlayIcon = () => (
    <svg
      width="128"
      height="128"
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <path
        d="M48 92.8L92.8 64L48 35.2V92.8ZM64 128C55.1467 128 46.8267 126.319 39.04 122.957C31.2533 119.599 24.48 115.04 18.72 109.28C12.96 103.52 8.40107 96.7467 5.0432 88.96C1.68107 81.1733 0 72.8533 0 64C0 55.1467 1.68107 46.8267 5.0432 39.04C8.40107 31.2533 12.96 24.48 18.72 18.72C24.48 12.96 31.2533 8.39893 39.04 5.0368C46.8267 1.67893 55.1467 0 64 0C72.8533 0 81.1733 1.67893 88.96 5.0368C96.7467 8.39893 103.52 12.96 109.28 18.72C115.04 24.48 119.599 31.2533 122.957 39.04C126.319 46.8267 128 55.1467 128 64C128 72.8533 126.319 81.1733 122.957 88.96C119.599 96.7467 115.04 103.52 109.28 109.28C103.52 115.04 96.7467 119.599 88.96 122.957C81.1733 126.319 72.8533 128 64 128ZM64 115.2C78.2933 115.2 90.4 110.24 100.32 100.32C110.24 90.4 115.2 78.2933 115.2 64C115.2 49.7067 110.24 37.6 100.32 27.68C90.4 17.76 78.2933 12.8 64 12.8C49.7067 12.8 37.6 17.76 27.68 27.68C17.76 37.6 12.8 49.7067 12.8 64C12.8 78.2933 17.76 90.4 27.68 100.32C37.6 110.24 49.7067 115.2 64 115.2Z"
        fill="white"
      />
    </svg>
  );

  // Pause Icon Component
  const PauseIcon = () => (
    <svg
      width="128"
      height="128"
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg">
      <path
        d="M64 128C55.1467 128 46.8267 126.319 39.04 122.957C31.2533 119.599 24.48 115.04 18.72 109.28C12.96 103.52 8.40107 96.7467 5.0432 88.96C1.68107 81.1733 0 72.8533 0 64C0 55.1467 1.68107 46.8267 5.0432 39.04C8.40107 31.2533 12.96 24.48 18.72 18.72C24.48 12.96 31.2533 8.39893 39.04 5.0368C46.8267 1.67893 55.1467 0 64 0C72.8533 0 81.1733 1.67893 88.96 5.0368C96.7467 8.39893 103.52 12.96 109.28 18.72C115.04 24.48 119.599 31.2533 122.957 39.04C126.319 46.8267 128 55.1467 128 64C128 72.8533 126.319 81.1733 122.957 88.96C119.599 96.7467 115.04 103.52 109.28 109.28C103.52 115.04 96.7467 119.599 88.96 122.957C81.1733 126.319 72.8533 128 64 128ZM64 115.2C78.2933 115.2 90.4 110.24 100.32 100.32C110.24 90.4 115.2 78.2933 115.2 64C115.2 49.7067 110.24 37.6 100.32 27.68C90.4 17.76 78.2933 12.8 64 12.8C49.7067 12.8 37.6 17.76 27.68 27.68C17.76 37.6 12.8 49.7067 12.8 64C12.8 78.2933 17.76 90.4 27.68 100.32C37.6 110.24 49.7067 115.2 64 115.2ZM44.8 89.6V38.4H57.6V89.6H44.8ZM70.4 89.6V38.4H83.2V89.6H70.4Z"
        fill="white"
      />
    </svg>
  );

  return (
    <section className="relative mx-auto max-w-[1240px] py-[90px]">
      <div className="container mx-auto px-2">
        <div className="grid grid-cols-12 items-center gap-4">
          {/* Hero Content */}
          <div className="col-span-12 md:col-span-6">
            <div className="animate-slide-in-left relative z-10 mb-5 px-2 md:mb-0">
              <h1 className="font-heading pr-0 text-[43.75px] font-bold leading-[1.4] md:pr-[90px]">
                The Next Gen Digital Platform for Artists
                {/* {tCustomServer('landingPage.hero.cta.hireTalent')} */}
              </h1>
              <p className="mb-[21px] mt-[7px] text-[20px] font-light !leading-[32px] text-[#999999]">
                We're bringing fashion and creative intelligence together in a
                digital marketplace.
              </p>

              <Button variant="black" onClick={scrollToLearnMore} height="46px">
                Learn More
              </Button>
            </div>
          </div>

          {/* Video Section */}
          <div className="col-span-12 px-0 md:col-span-6 md:px-4">
            <div className={`group relative ${videoStatus ? 'pause' : 'play'}`}>
              {/* Play/Pause Button */}
              <div
                className={`absolute left-1/2 top-1/2 z-10 h-32 w-32 -translate-x-1/2 -translate-y-1/2 transform cursor-pointer transition-opacity duration-300 ${
                  videoStatus
                    ? 'opacity-100'
                    : 'opacity-0 group-hover:opacity-100'
                }`}
                onClick={pausePlayVideo}>
                {videoStatus ? <PlayIcon /> : <PauseIcon />}
              </div>

              {/* Video */}
              <video
                ref={videoRef}
                className="h-[250px] w-full rounded-[20px] object-cover object-center md:h-[400px] md:w-[600px]"
                width="600"
                height="400"
                muted
                loop
                playsInline>
                {' '}
                {/* Removed autoPlay */}
                <source
                  src="https://ia903405.us.archive.org/27/items/archive-video-files/test.mp4"
                  // src="https://prod-trendsapio-media.s3.us-east-2.amazonaws.com/prod_videos/how-it-works-video.mp4"
                  // TODO: THIS VIDEO IS NOT WORKING DUE TO AUTHENTICATION.
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksHeroSection;