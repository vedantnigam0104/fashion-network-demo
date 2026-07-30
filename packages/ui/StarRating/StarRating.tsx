// components/StarRating.tsx
import React from 'react';
import { Star, StarHalf } from 'lucide-react';

type StarRatingProps = {
  rating?: number; // 0..5 (can be fractional)
  size?: number; // px size for each star (default 18)
  showNumber?: boolean; // show numeric rating text after stars
  className?: string;
};

export default function StarRating({
  rating = 0,
  size = 18,
  showNumber = false,
  className = '',
}: StarRatingProps) {
  // clamp rating
  const r = Math.max(0, Math.min(5, Number(rating) || 0));

  // Determine how many full / half / empty stars we should display.
  // Half is shown only when fractional part >= 0.5
  const fullStars = Math.floor(r);
  const hasHalf = r - fullStars >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - hasHalf;

  const starSize = size;

  return (
    <div
      role="img"
      aria-label={`${Number(r).toFixed(1)} out of 5 stars`}
      className={['flex items-center gap-2', className].join(' ')}>
      <div className="flex items-center gap-1">
        {/* full stars */}
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star
            key={`full-${i}`}
            size={starSize}
            className="text-yellow-400"
            fill="currentColor"
            stroke="none"
            aria-hidden
          />
        ))}

        {/* optional half star */}
        {hasHalf === 1 ? (
          <StarHalf
            key="half"
            size={starSize}
            className="text-yellow-400"
            fill="currentColor"
            aria-hidden
          />
        ) : null}

        {/* empty stars */}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star
            key={`empty-${i}`}
            size={starSize}
            className="text-muted-foreground"
            aria-hidden
          />
        ))}
      </div>

      {showNumber ? (
        <span className="text-sm font-semibold text-foreground/90">
          {Number(r).toFixed(1)}
        </span>
      ) : null}
    </div>
  );
}
