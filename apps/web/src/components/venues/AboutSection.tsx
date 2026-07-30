import React, { useState } from 'react';
import { FaFacebookF, FaInstagram, FaPinterestP } from 'react-icons/fa';

export type VenueAbout = {
  about: string;
  featuresList: string[];
};

export function AboutSection({ v }: { v: VenueAbout }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="mt-8">
      <h3 className="text-xl font-semibold">About this space</h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-900 dark:text-neutral-100">
        {expanded ? (
          <>
            {v.about}
            <div className="mt-4 text-sm">
              <strong className="mb-4 block">
                The Surry Rooftop features:
              </strong>
              <ul className="list-disc space-y-1 pl-5">
                {v.featuresList.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => setExpanded(false)}
              className="mt-4 text-xs underline">
              - Show less
            </button>
          </>
        ) : (
          <>
            {v.about}
            <button
              onClick={() => setExpanded(true)}
              className="mt-1 block text-xs text-neutral-900 underline dark:text-neutral-100">
              + Show more
            </button>
          </>
        )}
      </p>

      <div className="mt-5">
        <div className="mb-2 text-sm font-bold text-neutral-900 dark:text-neutral-100">
          Follow on:
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 text-sm text-neutral-900 dark:text-neutral-100">
            <FaFacebookF className="h-4 w-4" /> Facebook
          </button>
          <button className="flex items-center gap-2 text-sm text-neutral-900 dark:text-neutral-100">
            <FaInstagram className="h-4 w-4" /> Pinterest
          </button>
          <button className="flex items-center gap-2 text-sm text-neutral-900 dark:text-neutral-100">
            <FaPinterestP className="h-4 w-4" /> Instagram
          </button>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
