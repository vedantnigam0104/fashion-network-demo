import { tCustomServer } from '@/src/lib/tCustomServer';
import { Button } from '@shared/ui/Button';

const ShareWork = () => {
  return (
    <section className="w-full bg-primary-white px-4 py-12 md:px-8 lg:px-16 xl:px-[218px] xl:py-[60px]">
      <div className="container">
        <div className="flex flex-col items-center justify-between gap-8 px-2 md:flex-row md:gap-14">
          {/* Text */}
          <h2 className="font-helveticaNeue text-[24px] font-medium leading-[34px] text-foreground md:text-left md:text-2xl md:leading-tight lg:text-3xl lg:leading-[45px]">
            {tCustomServer('landingPage.shareWork.title')}
          </h2>

          {/* Button */}
          <Button
            height="48px"
            variant="secondary"
            className="w-[50%] md:w-auto">
            {tCustomServer('landingPage.shareWork.cta.shareYourWork')}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ShareWork;