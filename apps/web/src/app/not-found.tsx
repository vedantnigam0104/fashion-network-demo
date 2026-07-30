// app/not-found.tsx
import Link from 'next/link';
import Image from 'next/image';
import ErrorBG from 'public/images/error-bg.png';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({ subsets: ['latin'] });

export default function NotFound() {
  return (
    <div
      className={`relative flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 ${montserrat.className}`}>
      <div className="absolute inset-x-0 bottom-0 z-0">
        <Image
          src={ErrorBG}
          alt="Background illustration of buildings and trees"
          width={1500}
          layout="responsive"
          objectFit="contain"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-3xl font-bold text-gray-800 md:text-4xl">
          This page isn&apos;t available
        </h2>
        <p className="mt-4 max-w-md text-base text-gray-600 md:text-lg">
          The link may be broken, or the page doesn&apos;t exists. Please
          recheck the link you are trying to open.
        </p>
        <Link
          href="/home"
          className="mt-8 inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2">
          Go to Home
        </Link>
      </div>
    </div>
  );
}
