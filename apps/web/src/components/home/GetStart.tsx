import { tCustomServer } from '@/src/lib/tCustomServer';
import { Button } from '@shared/ui/Button';
import { montserrat } from './Explore';

const GetStart = () => {
  return (
    <section className="w-full bg-background py-12 md:py-[120px]">
      <div className="container relative mx-auto">
        <div className="flex flex-col items-center justify-between gap-10 px-6 md:flex-row md:px-10">
          {/* Left Content */}
          <div className="max-w-[1000px]">
            <h2
              className={`text-4xl font-bold leading-tight text-foreground md:text-[61.25px] ${montserrat.className}`}>
              {tCustomServer(`common.getStarted.title`)}
            </h2>
            <p className="my-6 text-base leading-relaxed text-foreground">
              {tCustomServer(`common.getStarted.subtitle`)}
            </p>
            <Button variant="secondary" height="48px">
              {tCustomServer(`common.getStarted.cta.getStarted`)}
            </Button>
          </div>

          {/* Right Arrow Graphic */}
          <div className="absolute bottom-0 right-0 hidden md:block">
            <svg
              width="197"
              height="197"
              viewBox="0 0 197 197"
              fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M137.7 131.324C123.522 90.7975 99.2931 74.8762 81.4651 68.6575C62.1784 61.9283 46.0957 64.7565 45.9384 64.7826L45.4124 61.8971C46.0998 61.7721 62.423 58.9023 82.439 65.8867C100.866 72.319 125.908 88.7307 140.47 130.356L137.7 131.324Z"
                fill="#929395"
              />
              <path
                d="M62.533 74.7722L40.7263 63.5796L59.049 49.8716L60.8042 52.2205L46.2469 63.1164L63.8722 72.1633L62.533 74.7722Z"
                fill="#929395"
              />
              <circle
                cx="142.217"
                cy="140.184"
                r="2.5"
                transform="rotate(-135 142.217 140.184)"
                fill="#929395"
              />
              <circle
                cx="145.045"
                cy="152.912"
                r="2.5"
                transform="rotate(-135 145.045 152.912)"
                fill="#929395"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStart;