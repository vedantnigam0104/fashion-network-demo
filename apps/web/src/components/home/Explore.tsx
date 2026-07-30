import { tCustomArray, tCustomServer } from '@/src/lib/tCustomServer';
import { Button } from '@shared/ui/Button';
import { Montserrat } from 'next/font/google';

export const montserrat = Montserrat({ subsets: ['latin'] });

const Explore = () => {
  const categories = tCustomArray(`landingPage.explore.categories`);
  return (
    <section className="world-trendsetters relative min-h-[1080px] w-full bg-cover !bg-bottom py-[80px]">
      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <div className="mb-11">
          <h2
            className={`text-[clamp(1.143rem,0.351vw+1.068rem,1.429rem)] font-bold leading-6 text-foreground ${montserrat.className}`}>
            {tCustomServer('landingPage.explore.title')}
          </h2>
          <p
            className={`text-inter mt-3 text-[clamp(1.143rem,0.351vw+1.068rem,1.429rem)] font-normal leading-9 text-foreground`}>
            {tCustomServer('landingPage.explore.description')}
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-nowrap overflow-x-auto px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:flex-wrap md:justify-center md:px-16 [&::-webkit-scrollbar]:hidden">
          {categories.map((category: string) => (
            <Button
              key={category}
              variant="ghost"
              className="mx-1 my-2 min-h-14 flex-shrink-0 rounded-full bg-background px-7 py-4 font-helveticaNeue font-medium leading-7 text-foreground shadow-md transition hover:bg-background hover:text-foreground">
              {category}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Explore;
