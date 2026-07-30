import StoryImg from '@/src/assets/stories/stories-image.jpg';
import Image from 'next/image';

const MediaCoverageHeroSection = () => {
  return (
    <div className="about-us-hero-section">
      <div className="container">
        <div className="row">
          <div className="xl:w-9/12">
            <div className="main-heading">
              <h1 className="text-md !max-w-full lg:!text-[clamp(3rem,calc(1.404vw+2.737rem),3.5rem)] lg:leading-[67.2px] xl:!max-w-[75%] 2xl:!max-w-[80%]">
                View latest press releases and media coverage of Trendsapio to
                check the latest updates and stories.
              </h1>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="xl:absolute xl:right-0 xl:top-[30px]"> */}
      <div className="right-0 top-[30px] pt-5 xl:absolute xl:flex xl:items-center xl:justify-end xl:p-0">
        <Image
          src={StoryImg.src}
          alt="trendsap-magazine"
          width={600}
          height={400}
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
};

export default MediaCoverageHeroSection;