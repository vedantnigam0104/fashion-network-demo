import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Montserrat } from 'next/font/google';

export const montserrat = Montserrat({ subsets: ['latin'] });

export default function EventHero({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        `vector-background relative w-full dark:bg-neutral-900 ${montserrat.className}`,
        className,
      )}>
      {/* Container */}
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-8 px-6 py-10 md:grid-cols-[1fr,480px] md:py-14 lg:px-0 lg:py-16">
        <div className="vector-background relative">
          <div className="py-6 md:py-10 lg:py-14">
            <h2 className="text-[32px] font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-[40px] md:text-[52px]">
              The Global Stage Awaits
              <br />
              You!
            </h2>

            <p className="mt-5 text-base text-neutral-700 dark:text-neutral-300 sm:text-lg">
              Collaborate • Create • Showcase
            </p>
          </div>
        </div>

        {/* Right: image */}
        <div className="flex w-full items-start sm:justify-center lg:justify-end">
          <div className="relative h-[360px] w-[360px] sm:h-[420px] sm:w-[420px] md:h-[460px] md:w-[460px]">
            <Image
              src="/images/events/events-banner-image.jpg"
              alt="Hero side visual"
              fill
              priority
              className="rounded-md object-cover shadow-md"
              sizes="(max-width: 768px) 360px, (max-width: 1024px) 420px, 460px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
