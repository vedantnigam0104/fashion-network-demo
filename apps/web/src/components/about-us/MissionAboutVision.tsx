'use client';

import { Button } from '@shared/ui/Button';
import Image from 'next/image';
import Vision2 from 'public/images/about-us/about-us-2.jpg';
import DotImage from 'public/images/about-us/dots-bg.png';
import Vision1 from 'public/images/about-us/our-mission-2.jpg';
import Vision3 from 'public/images/about-us/our-vision-2.jpg';

const MissionAboutVision = () => {
  // Hard-coded core values for testing
  const coreValues = [
    {
      title: 'Reshaping Industry with Integrity',
      description:
        "Doing the right thing, right way, even when it's hard and acting with strong ethics is our highest priority.",
    },
    {
      title: 'Safety and Security',
      description:
        'We aim to build an authentic and impactful community network while providing safe and secure environment for every artist and business to make choices',
    },
    {
      title: 'Productive and Creative Excellence',
      description:
        'We are passionate about our product quality and new standards that can be bold and innovative, so artists feel inspired, motivated, and encouraged to reach their highest aspirations.',
    },
    {
      title: 'Power of Collaboration & Economic Independence',
      description:
        'Our tools and technology give power and economic freedom back to the artists. We exist to help artists connect with right resources with less friction, so they can thrive.',
    },
    {
      title: 'Foster Equity, Diversity and Inclusion',
      description:
        'Every artist deserves a fair chance. We support artists regardless of their background or circumstance and ensure every member feels valued and accepted.',
    },
    {
      title: 'Compassion and Commitment',
      description:
        'We care deeply, act responsibly and embrace opportunities to contribute towards every member of our community.',
    },
  ];

  const handleSignUpNow = () => {
    console.log('Sign up now clicked');
  };

  return (
    <>
      {/* Mission About Vision Section */}
      <section className="relative overflow-hidden pb-[350px] pt-0">
        <div className="container relative z-10 mx-auto max-w-[1240px] px-4">
          <div className="flex flex-wrap items-start justify-center">
            {/* Our Mission - First Column */}
            <div className="mb-[80px] w-full px-2 md:w-1/3 xl:mb-0">
              <div className="relative">
                <Image
                  src={Vision1}
                  alt="our-mission"
                  width={400}
                  height={300}
                  className="h-auto w-full rounded-[10px]"
                />
                <div className="absolute -bottom-[50px] left-[20px] right-[20px] rounded-[10px] border border-gray-200 bg-white/90 px-[25px] py-[40px] backdrop-blur-[20px] dark:border-0 dark:bg-[#242526]">
                  <h2 className="m-0 mb-5 text-[25px] font-bold">
                    Our Mission
                  </h2>
                  <p className="m-0 p-0 text-[14px] font-normal leading-[24px]">
                    Provide a platform for artists, creatives, and entrepreneurs
                    to connect and collaborate.
                  </p>
                </div>
              </div>
            </div>

            {/* About Us - Second Column */}
            <div className="mb-[160px] mt-0 w-full px-2 md:mt-[120px] md:w-1/3 xl:mb-0">
              <div className="relative">
                <Image
                  src={Vision2}
                  alt="about-us"
                  width={400}
                  height={300}
                  className="h-auto w-full rounded-[10px]"
                />

                <div className="absolute -bottom-[130px] left-[20px] right-[20px] rounded-[10px] border border-gray-200 bg-white/90 px-[25px] py-[40px] backdrop-blur-[20px] dark:border-0 dark:bg-[#242526] xl:-bottom-[50px]">
                  <h2 className="m-0 mb-5 text-[25px] font-bold">About Us</h2>
                  <p className="m-0 p-0 text-[14px] font-normal leading-[24px]">
                    Trendsapio is a creative marketplace designed to provide
                    opportunities for aspiring, new, and established artists in
                    the fashion, fitness, film and fine arts industries.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Vision - Third Column */}
            <div className="mt-0 w-full px-2 md:mt-[300px] md:w-1/3">
              <div className="relative">
                <Image
                  src={Vision3}
                  alt="our-vision"
                  width={400}
                  height={300}
                  className="h-auto w-full rounded-[10px]"
                />

                <div className="absolute -bottom-[50px] left-[20px] right-[20px] rounded-[10px] border border-gray-200 bg-white/90 px-[25px] py-[40px] backdrop-blur-[20px] dark:border-0 dark:bg-[#242526]">
                  <h2 className="m-0 mb-5 text-[25px] font-bold">Our Vision</h2>
                  <p className="m-0 p-0 text-[14px] font-normal leading-[24px]">
                    Reinvent the creative and fashion industry with integrity
                    and bring economic independence for every artist.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Circles Graphic */}
        <div className="circles-graphic pointer-events-none absolute inset-0 -left-[50px] right-5 top-[500px] opacity-40">
          <svg
            width="380"
            height="380"
            viewBox="0 0 380 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M380 63.917C380 95.605 356.941 121.906 326.686 126.959C356.941 132.011 380 158.313 380 190C380 221.687 356.941 247.989 326.686 253.041C356.941 258.094 380 284.396 380 316.083C380 351.383 351.383 380 316.083 380C284.396 380 258.094 356.941 253.041 326.686C247.989 356.941 221.687 380 190 380C158.313 380 132.011 356.941 126.959 326.686C121.906 356.941 95.605 380 63.917 380C28.6166 380 0 351.383 0 316.083C0 284.396 23.0594 258.094 53.313 253.041C23.0594 247.989 0 221.687 0 190C0 158.313 23.0594 132.011 53.313 126.959C23.0594 121.906 0 95.605 0 63.917C0 28.6166 28.6166 0 63.917 0C95.605 0 121.906 23.0594 126.959 53.313C132.011 23.0594 158.313 0 190 0C221.687 0 247.989 23.0594 253.041 53.313C258.094 23.0594 284.396 0 316.083 0C351.383 0 380 28.6166 380 63.917ZM126.959 74.5211C122.483 101.326 101.326 122.483 74.5211 126.959C101.326 131.434 122.483 152.592 126.959 179.397C131.434 152.592 152.592 131.434 179.397 126.959C152.592 122.483 131.434 101.326 126.959 74.5211ZM200.603 126.959C227.408 122.483 248.566 101.326 253.041 74.5211C257.517 101.326 278.675 122.483 305.48 126.959C278.675 131.434 257.517 152.592 253.041 179.397C248.566 152.592 227.408 131.434 200.603 126.959ZM253.041 305.48C257.517 278.675 278.675 257.517 305.48 253.041C278.675 248.566 257.517 227.408 253.041 200.603C248.566 227.408 227.408 248.566 200.603 253.041C227.408 257.517 248.566 278.675 253.041 305.48ZM126.959 200.603C131.434 227.408 152.592 248.566 179.397 253.041C152.592 257.517 131.434 278.675 126.959 305.48C122.483 278.675 101.326 257.517 74.5211 253.041C101.326 248.566 122.483 227.408 126.959 200.603Z"
              fill="currentColor"
              className="fill-gray-400 dark:fill-gray-500"
            />
          </svg>
        </div>

        {/* Loop Background */}
        <div className="loop-bg pointer-events-none absolute right-[-200px] top-[180px] z-0 opacity-30">
          <svg
            width="1252"
            height="1582"
            viewBox="0 0 1252 1582"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="max-w-none">
            <path
              d="M778.579 2.16773C669.281 11.4082 559.982 65.5309 462.42 156.615C287.835 320.303 149.194 590.916 49.431 897.171C23.7568 975.054 0.283199 1059.54 1.01675 1149.3C2.48385 1332.79 102.247 1464.8 199.809 1521.56C361.19 1616.61 540.909 1592.84 700.09 1484.6C893.013 1353.91 1259.79 952.614 1250.99 516.993C1246.58 308.422 1142.42 147.375 1033.85 72.1309C952.431 16.6883 865.872 -4.43259 778.579 2.16773Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M1189.37 546.036C1185.7 357.267 1091.8 213.38 994.242 144.736C920.887 94.5739 842.397 74.773 764.641 80.0533C666.345 87.9736 567.316 136.816 480.023 219.98C322.31 367.827 197.607 612.039 107.38 886.612C84.6401 956.576 63.3672 1031.82 63.3672 1113.66C64.1007 1279.99 154.327 1397.48 242.353 1448.96C388.33 1534.76 549.711 1512.32 692.753 1415.96C866.604 1299.79 1196.7 938.095 1189.37 546.036Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M1127.02 573.754C1123.35 406.106 1040.46 276.74 953.164 217.337C887.878 172.455 818.191 155.295 748.503 160.575C660.477 167.175 573.185 212.057 495.429 284.661C355.321 415.347 244.555 633.157 164.598 877.369C144.058 939.412 124.986 1006.74 125.72 1079.34C126.453 1227.19 207.144 1332.79 284.9 1377.67C414.738 1454.24 558.514 1434.44 686.152 1348.63C840.931 1244.35 1134.35 923.571 1127.02 573.754Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M1065.4 601.48C1062.46 454.953 989.107 341.428 913.552 288.625C856.335 249.023 795.45 233.182 734.566 238.462C657.543 245.063 581.254 283.345 513.034 346.708C390.531 461.553 292.969 651.642 223.282 865.493C205.676 919.615 188.805 979.018 188.805 1042.38C189.538 1171.75 259.959 1264.15 328.179 1303.75C441.879 1371.08 567.316 1353.92 679.549 1278.67C814.523 1188.91 1072 907.735 1065.4 601.48Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M1003.78 629.198C1001.58 503.792 938.495 406.107 873.21 361.225C824.062 326.904 771.98 313.703 719.164 317.663C653.145 322.943 587.125 355.945 528.441 411.387C423.544 510.392 339.919 674.08 279.768 857.569C264.363 903.771 250.426 955.254 250.426 1009.38C251.159 1120.26 311.31 1199.47 369.994 1233.79C467.557 1291.87 575.388 1276.03 671.483 1211.35C788.851 1133.46 1009.65 891.891 1003.78 629.198Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M942.16 656.917C939.959 551.312 887.877 470.788 832.861 432.506C791.782 404.785 748.502 392.904 704.489 396.865C649.473 400.825 594.457 428.546 545.309 474.748C457.283 556.592 387.596 693.879 337.715 847.006C325.244 886.608 312.774 928.85 313.507 973.732C314.241 1066.14 364.856 1132.14 413.27 1161.18C494.694 1208.7 584.921 1196.82 664.878 1142.7C762.44 1078.02 946.561 876.048 942.16 656.917Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M880.542 684.64C879.075 600.156 836.529 535.473 793.25 505.112C760.24 482.671 725.03 473.43 690.553 476.07C646.54 480.03 602.527 501.151 562.915 538.113C492.495 604.116 436.745 713.682 396.4 836.448C386.13 868.129 376.594 902.451 376.594 938.092C377.327 1012.02 417.673 1066.14 456.551 1088.58C521.837 1126.86 594.458 1117.62 658.277 1074.06C736.767 1022.58 884.21 860.209 880.542 684.64Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M818.924 712.36C817.457 648.997 785.914 600.155 752.905 576.394C727.964 559.233 701.556 552.633 675.148 555.273C642.139 557.913 608.395 575.074 579.053 602.795C526.238 652.958 483.692 734.802 453.616 828.526C445.547 852.287 438.945 877.368 438.945 905.09C438.945 960.532 469.754 1001.45 499.096 1018.62C548.244 1047.66 603.26 1039.74 651.675 1008.05C710.359 967.133 821.858 845.687 818.924 712.36Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M757.306 740.082C756.572 697.84 735.299 664.839 712.559 648.998C695.688 637.117 678.082 633.157 660.477 634.477C637.737 635.797 615.731 647.678 595.925 666.158C559.981 699.16 532.106 755.923 511.567 817.966C506.432 833.806 501.297 850.968 501.297 869.449C501.297 907.73 521.836 934.132 541.642 946.012C574.652 965.813 611.329 960.533 644.339 938.092C683.951 911.69 759.506 829.846 757.306 740.082Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M645.806 713.682C634.069 715.002 623.066 720.282 612.063 729.523C593.724 746.683 579.053 775.725 568.783 807.406C565.849 815.327 563.648 824.567 563.648 833.808C563.648 853.608 574.652 866.809 584.921 873.409C601.793 883.97 620.865 881.33 637.737 869.449C658.276 856.249 697.154 812.686 695.687 767.804C694.954 745.363 683.951 728.202 672.947 720.282C664.145 715.002 655.342 713.682 645.806 713.682Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
          </svg>
        </div>
      </section>

      {/* Our Core Values Section */}
      <div
        className="relative py-[150px] pb-[60px]"
        style={{ backgroundImage: `url(${DotImage.src})` }}>
        {/* Headings */}
        <div className="absolute -top-[250px] left-0 right-0 mx-auto w-[1240px] xl:-top-[150px]">
          <div className="w-[25%] rounded-[19%] border border-[#CED0D4] bg-white p-[50px] dark:border-[#3E4042] dark:bg-[#242526] xs:w-[35%] md:w-[62%]">
            <div>
              <h2 className="heading text-[35px] font-bold">Our Core Values</h2>
              <p className="mt-5 text-[17.5px] font-light leading-[30px]">
                Our fundamental values define our work that we are known for.{' '}
                <br />
                They are our topmost priorities that define our working
                principles and leadership
              </p>
            </div>
          </div>
        </div>

        {/* Core Values Content */}
        <div className="core-values-content mt-[50px]">
          <div className="container">
            <div className="row -mx-4 flex flex-wrap">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="col-md-4 mb-10 w-full px-4 md:w-1/3">
                  <div className="core-value pr-[30px]">
                    <h3 className="mb-5 text-[21px] font-medium leading-[27.3px]">
                      {value.title}
                    </h3>
                    <p className="text-[16px] font-normal leading-[26px] text-[#999999]">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Our Purpose Section */}
      <section className="relative bg-white pb-[40px] pt-[80px] dark:bg-gray-800">
        {/* Vertical Dots */}
        <span className="absolute right-[100px] top-[-110px] hidden h-[222px] w-[78px] md:block">
          <svg
            width="78"
            height="222"
            viewBox="0 0 78 222"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M38.9545 221.318C18.1869 221.318 1 204.48 1 183.344V38.9735C1 18.1956 17.8289 1 38.9545 1C59.7221 1 76.909 17.8373 76.909 38.9735V183.344C76.909 204.48 60.0801 221.318 38.9545 221.318Z"
              stroke="currentColor"
              strokeWidth="0.5"
              strokeMiterlimit="10"
              className="stroke-gray-400 dark:stroke-gray-500"
            />
            <path
              d="M38.9548 66.9161C54.5772 66.9161 67.2417 54.2454 67.2417 38.6152C67.2417 22.985 54.5772 10.3142 38.9548 10.3142C23.3324 10.3142 10.668 22.985 10.668 38.6152C10.668 54.2454 23.3324 66.9161 38.9548 66.9161Z"
              className="fill-gray-400 dark:fill-gray-500"
              fillOpacity="0.5"
            />
            <path
              d="M38.9548 139.602C54.5772 139.602 67.2417 126.931 67.2417 111.301C67.2417 95.6708 54.5772 83 38.9548 83C23.3324 83 10.668 95.6708 10.668 111.301C10.668 126.931 23.3324 139.602 38.9548 139.602Z"
              className="fill-gray-400 dark:fill-gray-500"
              fillOpacity="0.5"
            />
            <path
              d="M38.9548 212.602C54.5772 212.602 67.2417 199.931 67.2417 184.301C67.2417 168.671 54.5772 156 38.9548 156C23.3324 156 10.668 168.671 10.668 184.301C10.668 199.931 23.3324 212.602 38.9548 212.602Z"
              className="fill-gray-400 dark:fill-gray-500"
              fillOpacity="0.5"
            />
          </svg>
        </span>

        <div className="container mx-auto max-w-[1240px] px-4">
          <div className="flex flex-wrap">
            <div className="w-full px-2 md:w-3/4">
              <h2 className="text-[35px] font-bold leading-[42px]">
                Our Purpose
              </h2>
              <p className="mt-5 text-[18px] font-light">
                We've been socially connected for a while, now is the time to
                connect for passion and build a community that shows up on the
                ability to make progress.
              </p>
              <p className="mb-[42px] mt-5 text-[18px] font-light">
                Our purpose is to bring artists from streets to runways and big
                screens and support the health and well-being of every artist
                who lives here.
              </p>

              {/* <button
                onClick={handleSignUpNow}
                className="mt-5 rounded border-2 border-blue-600 bg-transparent px-6 py-3 text-blue-600 transition-colors hover:bg-blue-600 hover:text-white dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-400 dark:hover:text-gray-900">
                Join Us Now
              </button> */}
              <Button variant="secondary" height="48px">
                Join Us Now
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MissionAboutVision;