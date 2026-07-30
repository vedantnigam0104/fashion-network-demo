import HireOnDemandImage from '@/src/assets/hire-on-demand.svg';
import { tCustomServer } from '@/src/lib/tCustomServer';
import { Button } from '@shared/ui/Button';
import Image from 'next/image';
import { montserrat } from './Explore';

const Hire = () => {
  return (
    <div className="container flex min-h-[90vh] w-full flex-col items-center justify-between px-4 py-0 md:my-14 md:flex-row md:px-5 md:py-12">
      {/* Text content */}
      <div className="col-md-6 order-1 w-full p-4 text-left md:order-2 md:p-20">
        <h2
          className={`mt-6 text-2xl font-bold leading-tight text-foreground md:text-3xl lg:text-[34px] lg:leading-[51px] ${montserrat.className}`}>
          {tCustomServer(`landingPage.hire.title`)}
        </h2>
        <p className="mb-7 mt-5 text-base font-normal text-foreground md:text-lg">
          {tCustomServer(`landingPage.hire.subtitle`)}
        </p>
        <Button variant="secondary" height="48px" className="w-[40%] xs:w-auto">
          {tCustomServer(`landingPage.hire.cta.startHiring`)}
        </Button>
      </div>

      {/* Illustration */}
      <div className="col-md-6 order-2 flex w-full justify-center md:order-1">
        <Image
          src={HireOnDemandImage}
          alt="Hire Illustration"
          className="h-[300px] w-[400px] max-w-full md:h-[452px] md:w-[604px]"
          priority
        />
      </div>
    </div>
  );
};

export default Hire;