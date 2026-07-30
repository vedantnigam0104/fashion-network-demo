import React from 'react';
import Model4 from '@/src/assets/trendsetters/model-4.jpg';
import Model5 from '@/src/assets/trendsetters/model-5.jpg';
import Model6 from '@/src/assets/trendsetters/model-6.jpg';
import Model7 from '@/src/assets/trendsetters/model-7.jpg';
import Model8 from '@/src/assets/trendsetters/model-8.jpg';
import Model9 from '@/src/assets/trendsetters/model-9.jpg';
import Model14 from '@/src/assets/trendsetters/model-14.jpg';
import Avatar from '@/src/assets/common-avatar.png';
import Image from 'next/image';
import { montserrat } from './Explore';
import { tCustomServer } from '@/src/lib/tCustomServer';

const users = [
  { name: 'Sggaha Hshshs', image: Model4, role: 'Actor . Fashionista' },
  { name: 'Testportal Tester', image: Model5, role: 'Actor . Fashionista' },
  { name: 'Gshshhss Bsbbsbsbs', image: Model6, role: 'Actor . Fashionista' },
  { name: 'Ashish P', image: Model7, role: 'Actor . Fashionista' },
  { name: 'Sggaha Hshshs', image: Model8, role: 'Actor . Fashionista' },
  { name: 'Testportal Tester', image: Model9, role: 'Actor . Fashionista' },
  { name: 'Gshshhss Bsbbsbsbs', image: Model14, role: 'Actor . Fashionista' },
];

const Featured = () => {
  return (
    <div className="h-auto w-full overflow-x-hidden bg-background py-[100px]">
      <h2
        className={`font-heading mb-8 px-8 text-center text-[24px] font-bold leading-[29px] text-foreground md:text-[40px] md:leading-[48px] ${montserrat.className}`}>
        {tCustomServer(`landingPage.featured.title`)}
      </h2>

      <div className="relative mt-36 h-full w-full">
        <div className="animate-carousel flex whitespace-nowrap will-change-transform">
          {users.concat(users).map((user, idx) => (
            <div
              key={idx}
              className={`relative mx-4 mb-4 max-h-[360px] w-80 shrink-0 overflow-hidden rounded-xl shadow-md ${
                idx % 2 === 0 ? 'mb-[-50px]' : 'mt-[-50px]'
              }`}>
              <Image
                src={user.image}
                alt={user.name}
                className="w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl bg-[#00000033] p-4 text-sm text-white backdrop-blur-xl">
                <div className="h-10 w-10 rounded-full">
                  <Image src={Avatar} alt="avatar" className="rounded-full" />
                </div>
                <div>
                  <p className="text-sm font-medium">{user.name}</p>
                  {user.role && (
                    <p className="text-[10px] font-normal">{user.role}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Featured;