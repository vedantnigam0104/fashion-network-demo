import GreyLogo from '@/src/assets/stories/grey-journal-logo-dark.png';
import StoryThumbnail1 from '@/src/assets/stories/story-thumbnail-2.jpg';
import StoryThumbnail from '@/src/assets/stories/story-thumbnail.jpg';
import Trendsapio from '@/src/assets/stories/Trendsapio-1.jpg';

import { tCustomServer } from '@/src/lib/tCustomServer';
import Image from 'next/image';
import { FaRegClock } from 'react-icons/fa6';

const StoryList = () => {
  const StoriesList = [
    {
      title:
        'The Founder Rebuilding Creative And Fashion Industries Helping Artists Transcend Boundaries',
      description:
        'We got the opportunity to sit down and meet the founder of Trendsapio, the FIRST EVER GLOBAL STAGE FOR ARTISTS AND CREATORS.',
      link: 'https://greyjournal.net/greygang/founder-1-on-1/the-founder-rebuilding-creative-and-fashion-industries-helping-artists-transcend-boundaries/',
      dateTime: '3 Months Ago',
      source: 'Grey Journal',
      srcLogo: GreyLogo,
      image: StoryThumbnail,
    },
    {
      title: 'Top 10 Early Stage Startups You Should Look Out For In 2023',
      description:
        'Startups are unmatched in their role as disruptors, and providers of innovative, progressive development that drives much-needed change.',
      link: 'https://greyjournal.net/hustle/inspire/top-10-early-stage-startups-you-should-look-out-for-in-2023/',
      dateTime: '1 Month Ago',
      source: 'Grey Journal',
      srcLogo: GreyLogo,
      image: Trendsapio,
    },
    {
      title:
        'Introducing Trendsapio: The Platform That Makes It Easy For Creatives To Network',
      description:
        'Theres a new website out there, and its called Trendsapio. Trendsapio makes it easy to get connected with other creatives, because it shouldnt be hard, to communicate and network with other creatives.',
      link: 'https://greyjournal.net/work/work-business/introducing-trendsapio-the-platform-that-makes-it-easy-for-creatives-to-network/',
      dateTime: '2 Weeks Ago',
      source: 'Grey Journal',
      srcLogo: GreyLogo,
      image: StoryThumbnail1,
    },
  ];

  return (
    <div className="px-4 py-[100px] sm:px-[15px] sm:py-[50px] md:px-0 md:py-[100px]">
      <div className="container mx-auto max-w-[1240px]">
        <h2 className="m-0 mb-[40px] px-5 text-[33px] font-semibold">
          {tCustomServer('mediaCoverage.stories.allStories')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {StoriesList.map((story, index) => (
            <div key={index} className="mb-[25px] px-5 last:mb-0 md:mb-0">
              <div className="bg-surface-background dark:bg-[#242526] text-primary-text group relative h-full overflow-hidden rounded-[10px] shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                {/* Block Link */}
                <a
                  href={story.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-0 left-0 right-0 top-0 z-10 h-full w-full rounded-[10px]"
                  aria-label={story.title}
                />

                {/* Story Thumbnail */}
                <div className="story-thumbnail">
                  <Image
                    src={story.image}
                    alt={story.title}
                    width={400}
                    height={290}
                    className="h-[290px] w-full object-cover"
                  />
                </div>

                {/* Story Details */}
                <div className="p-5">
                  {/* Source Logo */}
                  <div className="my-[10px] mb-[25px]">
                    <Image
                      src={story.srcLogo}
                      alt={story.source}
                      width={150}
                      height={40}
                      className="duration-400 max-w-[150px] opacity-50 grayscale transition-all group-hover:opacity-80 group-hover:grayscale-0"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-[20px] font-bold leading-[1.4]">
                    {story.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-0 mt-3 text-[14px] leading-[1.6]">
                    {story.description}
                  </p>

                  {/* Date Time */}
                  <div className="my-[15px]">
                    <div className="flex items-center">
                      <div className="relative mr-[6px] h-6 w-6 opacity-60">
                        <span className="material-symbols-outline text-xl">
                          <FaRegClock />
                        </span>
                      </div>
                      <span className="text-[0.9rem] leading-none opacity-50">
                        {story.dateTime}
                      </span>
                    </div>
                  </div>

                  {/* Read More Link */}
                  <a
                    href={story.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-20 inline-flex items-center text-sm text-[#D80101] hover:underline">
                    {tCustomServer('mediaCoverage.stories.readMore')}
                    <svg
                      width="24"
                      height="12"
                      viewBox="0 0 24 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="ml-[5px]">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M23.9872 6.01534C20.856 4.87987 18.3088 3.00714 16.3741 0.551178C16.4046 2.02486 16.9571 3.52896 17.7554 5.06348H0.0124512V6.84388H17.7554C17.0191 8.10223 16.5579 9.60638 16.4351 11.4173C18.6146 8.93103 21.0085 6.9354 23.9862 6.01526L23.9872 6.01534Z"
                        fill="#D80101"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryList;
