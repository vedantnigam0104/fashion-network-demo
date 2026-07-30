import Image from 'next/image';
import type { StaticImageData } from 'next/image';
import type { ReactNode } from 'react';

type Variant = 'default' | 'be-discovered' | 'find-opportunities' | 'border';

interface CreateYourProfileProps {
  title: string;
  description: ReactNode;
  image: string | StaticImageData;
  alt: string;
  reverse?: boolean;
  variant?: Variant;
  bgImage?: string | StaticImageData;
}

const CreateYourProfile = ({
  title,
  description,
  image,
  alt,
  reverse,
  variant = 'default',
  bgImage,
}: CreateYourProfileProps) => {
  const variantClasses = {
    default: 'bg-transparent text-primary',
    'be-discovered':
      'bg-[var(--surface-background)] text-[var(--primary-text)]',
    'find-opportunities': 'text-white', // ❌ remove hardcoded bg
  };

  const bg =
    typeof bgImage === 'string'
      ? bgImage
      : bgImage && 'src' in bgImage
        ? bgImage.src
        : undefined;

  return (
    <section
      style={{
        backgroundImage: bg ? `url(${bg})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className={`relative overflow-hidden py-20 ${
        variant in variantClasses
          ? variantClasses[variant as keyof typeof variantClasses]
          : variantClasses.default
      }`}>
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:grid-cols-2">
        {/* Text Side */}
        <div className={`section-content md:pr-20`}>
          <h2 className="font-heading mb-5 text-[39px] font-bold">{title}</h2>
          <p className="!text-[clamp(1rem,0.526vw+0.901rem,1.25rem)] font-light !leading-[1.7] text-[var(--secondary-text)] md:text-base">
            {description}
          </p>
        </div>

        {/* Image Side */}
        <div className="flex justify-center">
          <div
            className={`overflow-hidden rounded-2xl shadow-lg ${
              variant === 'be-discovered' ? 'mr-[-50%]' : ''
            } ${
              variant === 'border' || variant === 'find-opportunities'
                ? 'mr-[-50%] rounded-2xl border border-[#CED0D4] p-2'
                : ''
            } ${variant === 'border' || variant === 'find-opportunities' ? 'pr-[60px]' : ''} `}>
            <Image
              src={image}
              alt={alt}
              width={819}
              height={507}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreateYourProfile;
