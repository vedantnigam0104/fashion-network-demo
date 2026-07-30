import React from 'react';
import Image from 'next/image';

const Gallery = ({
  images,
  onOpen,
}: {
  images: string[];
  onOpen: (index: number) => void;
}) => {
  if (!images || images.length === 0) {
    return null;
  }
  const main: string = images[0] ?? '/logo.svg';
  const thumbs = images.slice(1, 4); // show 3 thumbs like screenshots

  return (
    <div className="grid w-full grid-cols-1 gap-4 md:max-h-[390px] md:grid-cols-12">
      <div className="overflow-hidden rounded-lg bg-muted/40 md:col-span-7">
        {/* large image */}
        <button
          onClick={() => onOpen(0)}
          className="group relative block w-full focus:outline-none">
          <Image
            src={main}
            alt="venue main"
            width={1200}
            height={800}
            className="max-h-[390px] w-full rounded-lg object-cover group-focus:ring-2 group-focus:ring-ring"
          />
        </button>
      </div>

      <div className="grid gap-4 md:col-span-5">
        <div className="grid grid-cols-2 gap-4">
          {thumbs.slice(0, 2).map((src, idx) => (
            <button
              key={idx}
              onClick={() => onOpen(idx + 1)}
              className="overflow-hidden rounded-md">
              <Image
                src={src}
                alt={`thumb-${idx}`}
                width={600}
                height={400}
                className="w-full rounded-md object-cover md:h-32"
              />
            </button>
          ))}
          <div className="relative col-span-2 overflow-hidden rounded-md">
            <button onClick={() => onOpen(3)} className="block w-full">
              <Image
                src={images[3] ?? images[1] ?? images[0] ?? '/logo.svg'}
                alt="thumb-3"
                width={600}
                height={400}
                className="h-44 w-full rounded-md object-cover md:h-64"
              />
              <div className="absolute bottom-3 right-3 rounded-md bg-black/70 px-3 py-2 text-xs text-white">
                Show all {images.length} photos
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
