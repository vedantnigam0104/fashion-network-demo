'use client';
import CareerSectionWave from '@/src/assets/how-it-works/career-section-waves.svg';
const TrendsapioMarquee = () => {
  const marqueeItems = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];

  return (
    <div className="w-full">
      {/* Divider */}
      <hr className="mx-auto mb-0 h-[2px] w-[95%] border-0 bg-[#CED0D4] dark:bg-gray-700" />

      {/* Marquee Section */}
      <div className="relative w-full overflow-y-hidden px-0 py-12">
        <div className="flex w-[6160px] animate-[scroll_100s_linear_infinite] overflow-hidden">
          {marqueeItems.map((number, index) => (
            <div key={index} className="flex min-w-[440px] items-center">
              <span className="text-[clamp(2.625rem,0.702vw+2.493rem,3.125rem)] font-bold leading-[1.2] text-gray-900 [text-shadow:_-1px_1px_0_#E4E6EB,_1px_1px_0_#E4E6EB,_1px_-1px_0_#E4E6EB,_-1px_-1px_0_#E4E6EB] dark:text-gray-100 dark:[text-shadow:_-1px_1px_0_#E4E6EB,_1px_1px_0_#E4E6EB,_1px_-1px_0_#E4E6EB,_-1px_-1px_0_#E4E6EB]">
                Trendsapio
              </span>
              <svg
                width="58"
                height="64"
                viewBox="0 0 58 64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative -top-1.5 mx-5 max-w-10">
                <path
                  d="M34.0349 62.6102C34.0811 56.8093 32.4689 51.3873 30.421 46.401C28.5792 50.435 27.1223 54.515 26.8114 59.294L23.8498 57.935C24.4446 52.1651 26.5406 47.3075 28.7932 42.6829C28.2288 41.4563 27.6561 40.2599 27.0959 39.0961C24.9586 34.653 24.0299 30.4237 24.2268 26.6375C20.5404 26.8232 16.8648 26.1056 13.5331 24.5492C10.4088 22.9955 7.76809 20.6483 5.887 17.7531C2.70626 13.0097 1.53083 7.45654 0.87 4.33314C0.793489 3.97361 0.723767 3.64549 0.659596 3.35545L0 0.400019L18.8099 8.90979C22.7462 10.4868 26.3891 12.6907 29.5911 15.4322C30.7536 14.2807 32.1796 13.4173 33.7511 12.9136C36.5202 11.9601 42.5178 12.9299 48.0148 21.644C48.1518 21.7448 48.298 21.8525 48.451 21.966C51.0006 23.8501 55.6324 27.3494 56.7747 28.5034C53.7663 26.7971 50.517 25.5358 47.1318 24.7608C44.2842 24.1745 39.229 23.2748 37.4816 25.5832C37.4816 34.1031 33.9738 39.0792 33.9738 39.0792C33.5247 40.0109 33.0718 40.9251 32.6243 41.8309C32.4742 42.1327 32.3251 42.4349 32.177 42.7373C34.9233 48.8845 37.4532 56.0987 37.0632 64L34.0349 62.6102ZM46.9307 15.2684C48.2942 13.7291 49.4865 12.0519 50.4871 10.2651C51.561 8.382 52.5043 6.43027 53.3107 4.42317C52.6751 4.60445 52.0088 4.80325 51.3257 5.0093C47.1658 6.26193 42.7274 7.76714 40.4944 8.98895C39.9564 9.28322 39.3462 9.64094 38.6964 10.0609C37.1384 9.62331 35.4984 9.54267 33.9034 9.82523C35.4779 8.507 37.1818 7.34476 38.9902 6.35559C42.4992 4.43525 50.1089 2.16627 54.5632 0.925723C56.6167 0.353491 58 0 58 0C57.7264 1.14891 57.3878 2.28204 56.9857 3.39412C55.5048 7.60458 52.6949 13.6466 48.9286 17.6002C48.306 16.788 47.6386 16.0095 46.9293 15.2684H46.9307Z"
                  fill="currentColor"
                  className="text-gray-800 dark:text-gray-200"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>

      <section
        className="career-potential-waves relative py-[100px] text-center text-white"
        style={{
          backgroundImage: `url(${CareerSectionWave.src})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
        <div className="container mx-auto">
          <div className="row justify-center">
            <div className="col-md-8">
              <h2 className="heading text-[clamp(2.429rem,0.526vw+2.316rem,2.857rem)] font-[var(--heading-font)] font-bold">
                Expand Your Career Potential with Trendsapio
              </h2>
              <p className="sub-heading mt-5 text-[clamp(1.143rem,0.351vw+1.068rem,1.429rem)] font-light">
                Discover how easy it is to get connected with collaborators
              </p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-450px * 7));
          }
        }
      `}</style>
    </div>
  );
};

export default TrendsapioMarquee;
