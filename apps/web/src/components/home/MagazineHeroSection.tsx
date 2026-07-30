import MagazineImg from '@/src/assets/magazine/trendsap-magazine.png';
import Image from 'next/image';

const MagazineHeroSection = () => {
  return (
    <div className="about-us-hero-section bg-[#ffffff] !pb-0 xl:!pb-[100px] dark:bg-[#242526]">
      <div className="container">
        <div className="row">
          <div className="xl:w-9/12">
            <div className="main-heading 1770:max-w-[90%] xl:max-w-[75%]">
              <h1 className="container !mt-0 !text-[35px] font-bold leading-[49px] !mx-0 !px-0">
                Anyone can be a model. Being a trendsapio takes more than just
                looks infront of the camera. A Trensapio is fashionable, fit,
                intelleactual, compassionate and radiates with positive energy.
              </h1>
              <h3 className="mt-5 max-w-[80%] text-[20px] font-medium leading-[1.4] text-[#888]">
                We will notify you about our magazine’s first global edition
                launch featuring Trendsapios around the world!
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center xl:absolute xl:right-0 xl:top-[30px]">
        <Image
          src={MagazineImg.src}
          alt="trendsap-magazine"
          width={750}
          height={400}
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
};

export default MagazineHeroSection;
