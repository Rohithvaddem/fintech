import * as React from "react";

interface BrandLogoProps {
  name?: string;
  tagline?: string;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  name = "Kairo",
  tagline,
  size = "md",
}: BrandLogoProps) {
  const boxSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-12 w-12" : "h-10 w-10";

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-md shadow-zinc-900/20`}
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
              id="kairoBgBrand"
              x1="4"
              y1="4"
              x2="60"
              y2="60"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#18181b" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
            <linearGradient
              id="kairoPrismBrand"
              x1="24"
              y1="15"
              x2="47"
              y2="49"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#fb923c" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="18"
            fill="url(#kairoBgBrand)"
          />
          <rect
            x="3"
            y="3"
            width="58"
            height="58"
            rx="17"
            stroke="#ffffff"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />
          <rect
            x="19"
            y="16"
            width="6.5"
            height="32"
            rx="3.25"
            fill="#ffffff"
          />
          <path
            d="M29 33L43.5 18.5"
            stroke="url(#kairoPrismBrand)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M31.5 31L44 45.5"
            stroke="url(#kairoPrismBrand)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <circle cx="46.5" cy="17.5" r="3" fill="#fb923c" />
        </svg>
      </span>
      <span className="text-left">
        <span className="block text-[17px] font-bold tracking-[-0.025em] text-zinc-950">
          {name}
        </span>
        {tagline ? (
          <span className="mt-0.5 hidden sm:block text-[11px] font-medium text-zinc-600">
            {tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
