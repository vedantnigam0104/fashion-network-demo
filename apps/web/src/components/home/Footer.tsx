import AppStoreImage from '@/src/assets/app-store-new.png';
import PlayStoreImage from '@/src/assets/play-store-new.png';
import TrendsapioFullLogo from '@/src/assets/svg/TrendsapioFullLogo';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaLinkedinIn, FaPinterestP } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="border-t bg-primary-white px-4 py-8 md:px-6 md:py-14">
      <div className="container mx-auto flex flex-col items-start justify-between gap-8 md:flex-row md:items-start md:justify-around md:gap-0">
        {/* Left Logo & Copyright */}
        <div className="text-left">
          <div className="flex items-center justify-start gap-2 invert dark:invert-0">
            <TrendsapioFullLogo />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            © 2025 THREADWIRE Inc. All rights reserved.
          </p>
        </div>

        {/* Middle Links */}
        <div className="grid grid-cols-1 text-left text-sm font-semibold text-foreground">
          <Link
            href="/user-agreement"
            className="mb-[10px] hover:underline dark:text-white">
            User Agreement
          </Link>
          <Link
            href="/terms-and-conditions"
            className="mb-[10px] hover:underline dark:text-white">
            Terms and Conditions
          </Link>
          <Link
            href="/privacy-policy"
            className="mb-[10px] hover:underline dark:text-white">
            Privacy Policy
          </Link>
          <Link
            href="/contact-us"
            className="mb-[10px] hover:underline dark:text-white">
            Contact Us
          </Link>
        </div>

        <div className="flex flex-col items-start gap-3">
          <h4 className="text-lg font-semibold md:text-xl">Available on</h4>
          <div className="flex h-9 items-center gap-3">
            <a
              href="https://play.google.com/store/apps/details?id=com.trendsapio.app&pli=1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get THREADWIRE on Google Play"
              className="inline-block">
              <Image
                src={PlayStoreImage}
                alt="Get it on Google Play"
                className="h-9 cursor-pointer"
              />
            </a>

            <a
              href="https://apps.apple.com/th/app/trendsapio/id1597870014"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download THREADWIRE on the App Store"
              className="inline-block">
              <Image
                src={AppStoreImage}
                alt="Download on the App Store"
                className="h-9 cursor-pointer"
              />
            </a>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-start md:mt-4 lg:mt-0">
          <a
            href="https://www.facebook.com/trendsapio"
            className="mx-3 dark:text-white md:ml-0 md:mr-6">
            <FaFacebookF className="h-5 w-5" />
          </a>
          <a
            href="https://www.pinterest.com/trendsapio"
            className="mx-3 dark:text-white md:ml-0 md:mr-6">
            <FaPinterestP className="h-5 w-5" />
          </a>
          <a
            href="https://www.instagram.com/trendsapio"
            className="mx-3 dark:text-white md:ml-0 md:mr-6">
            <FaInstagram className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/company/thetrendsapio"
            className="mx-3 dark:text-white md:ml-0 md:mr-6">
            <FaLinkedinIn className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
