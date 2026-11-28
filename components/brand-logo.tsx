import * as React from "react";

interface BrandLogoProps {
  name?: string;
  tagline?: string;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  name = "DhanSaathi",
  tagline,
  size = "md",
}: BrandLogoProps) {
  const boxSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-md shadow-teal-600/20`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="brandDsGrad"
              x1="6"
              y1="6"
              x2="58"
              y2="58"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="50%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient
              id="brandDsPetal"
              x1="20"
              y1="12"
              x2="46"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="18"
            fill="url(#brandDsGrad)"
          />
          <path
            d="M32 13C26.5 21 24 27 24 33C24 38.5 27.5 43 32 45C36.5 43 40 38.5 40 33C40 27 37.5 21 32 13Z"
            fill="url(#brandDsPetal)"
            fillOpacity="0.96"
          />
          <path
            d="M17 24C16.5 31.5 19.5 38 25.5 41.5C22.5 36 22 30.5 23.5 25.5C21.5 24.5 19.2 24 17 24Z"
            fill="#fef08a"
            fillOpacity="0.92"
          />
          <path
            d="M47 24C47.5 31.5 44.5 38 38.5 41.5C41.5 36 42 30.5 40.5 25.5C42.5 24.5 44.8 24 47 24Z"
            fill="#bae6fd"
            fillOpacity="0.92"
          />
          <path
            d="M27.5 26H36.5M27.5 30H36.5M30 26C32.8 26 34.5 27.3 34.5 29.6C34.5 31.8 32.8 33.2 29.8 33.2H27.8L34.8 39.5"
            stroke="#065f46"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="48" cy="16" r="3.2" fill="#fde047" />
        </svg>
      </span>
      <span className="text-left">
        <span className="block bg-gradient-to-r from-emerald-800 via-teal-700 to-cyan-700 bg-clip-text text-base font-extrabold tracking-tight text-transparent">
          {name}
        </span>
        {tagline ? (
          <span className="mt-0.5 hidden sm:block text-[11px] font-medium text-teal-800/80">
            {tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
