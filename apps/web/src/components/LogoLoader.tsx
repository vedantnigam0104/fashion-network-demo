'use client';
import React from 'react';

const LogoLoader = ({ keyProp }: { keyProp?: number }) => {
  return (
    <div className="flex h-full w-full items-center justify-center bg-transparent invert-0 dark:invert">
      <svg
        width="180"
        height="40"
        viewBox="0 0 230 40"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="THREADWIRE loader">
        <defs>
          <mask id="logo-mask">
            <g fill="white">
              <text
                x="0"
                y="28"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="700"
                fontSize="26"
                letterSpacing="0.5">
                THREADWIRE
              </text>

              <path d="M19.9515 37.1748C19.9786 33.7305 19.0335 30.5112 17.833 27.5506C16.7533 29.9458 15.8993 32.3683 15.717 35.2058L13.9809 34.3989C14.3296 30.973 15.5583 28.0888 16.8788 25.343C16.5479 24.6147 16.2122 23.9043 15.8838 23.2133C14.6309 20.5752 14.0865 18.0641 14.2019 15.816C12.0409 15.9263 9.88626 15.5002 7.93321 14.5761C6.10172 13.6536 4.55371 12.2599 3.451 10.5409C1.58643 7.7245 0.897383 4.42732 0.51 2.5728C0.465149 2.35933 0.424277 2.16451 0.38666 1.9923L0 0.237511L11.0265 5.29019C13.334 6.22655 15.4695 7.5351 17.3465 9.16284C18.028 8.47915 18.8639 7.96651 19.7851 7.66745C21.4084 7.1013 24.9242 7.67714 28.1466 12.8511C28.2269 12.911 28.3126 12.9749 28.4023 13.0423C29.8969 14.161 32.6121 16.2387 33.2817 16.9239C31.5182 15.9108 29.6134 15.1619 27.629 14.7017C25.9597 14.3536 22.9963 13.8194 21.972 15.19C21.972 20.2487 19.9157 23.2033 19.9157 23.2033C19.6524 23.7565 19.3869 24.2993 19.1246 24.8371C19.0366 25.0163 18.9492 25.1957 18.8624 25.3753C20.4723 29.0252 21.9553 33.3086 21.7267 38L19.9515 37.1748Z" />
            </g>
          </mask>

          <mask id="wave-mask">
            <rect width="230" height="40" fill="black" />
            <g>
              <g>
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  from="-230 0"
                  to="230 0"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
                <rect x="-230" y="0" width="230" height="42" fill="white" />
                <g fill="black" transform="translate(-230,-40)">
                  <path d="M0 40 L0 30 C15 22 45 38 60 30 L60 40 Z" />
                  <use href="#w" />
                </g>
              </g>
            </g>
            <g id="w" visibility="hidden">
              <path d="M0 40 L0 30 C15 22 45 38 60 30 L60 40 Z" />
              <use href="#w1" />
            </g>
            <g id="w1" visibility="hidden" transform="translate(60,0)">
              <path d="M0 40 L0 30 C15 22 45 38 60 30 L60 40 Z" />
              <use href="#w2" />
            </g>
            <g id="w2" visibility="hidden" transform="translate(120,0)">
              <path d="M0 40 L0 30 C15 22 45 38 60 30 L60 40 Z" />
              <use href="#w3" />
            </g>
            <g id="w3" visibility="hidden" transform="translate(180,0)">
              <path d="M0 40 L0 30 C15 22 45 38 60 30 L60 40 Z" />
            </g>
          </mask>
        </defs>

        <rect
          width="230"
          height="40"
          fill="rgba(0,0,0,0.12)"
          mask="url(#logo-mask)"
        />

        <g mask="url(#logo-mask)">
          <rect width="230" height="40" fill="#333" mask="url(#wave-mask)" />
        </g>
      </svg>
    </div>
  );
};

export default LogoLoader;
