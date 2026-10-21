"use client";

import Link from "next/link";

// Dancing Queen Shoes discount promo shown at the very top of the page.
const PROMO_URL = "https://www.dancing-queens.com/michioli15";

export default function PromoBanner() {
  return (
    <div className="fixed top-0 left-0 w-full z-[60] h-12 flex items-center bg-bm-main text-white">
      <div className="max-w-[1024px] mx-auto flex items-center justify-center gap-3 sm:gap-4 px-3 w-full text-center">
        <p className="text-xs sm:text-base font-medium leading-tight">
          Sichere dir 15% Rabatt auf die Tanzsneaker von Dancing Queen Shoes
        </p>
        <Link
          href={PROMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-xs sm:btn-sm bg-white text-bm-main hover:bg-white/90 border-none whitespace-nowrap"
        >
          Jetzt sichern
        </Link>
      </div>
    </div>
  );
}
