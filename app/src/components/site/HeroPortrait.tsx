"use client";

import type { SiteContent } from "@/lib/content-types";
import { assetUrl } from "@/lib/utils";

// Bubble portrait: the photo sits in a slowly morphing blob, with glossy
// "soap bubbles" carrying top skills floating around it.
// Positions are % of the square stage; sizes are rem.
const SPOTS = [
  { top: "4%", left: "2%", size: 5.2, delay: 0 },
  { top: "0%", left: "70%", size: 4.4, delay: 1.2 },
  { top: "40%", left: "-4%", size: 3.8, delay: 2.1 },
  { top: "44%", left: "80%", size: 5, delay: 0.6 },
  { top: "80%", left: "6%", size: 4.6, delay: 1.7 },
  { top: "82%", left: "72%", size: 4, delay: 2.6 },
];

export function HeroPortrait({ content }: { content: SiteContent }) {
  const { profile, skills } = content;
  const photo = assetUrl(profile.photo);
  if (!photo) return null;

  // one headline skill per group first, then fill with the rest
  const firsts = skills.map((g) => g.items[0]?.name).filter(Boolean) as string[];
  const rest = skills.flatMap((g) => g.items.slice(1).map((i) => i.name));
  const labels = [...new Set([...firsts, ...rest])].slice(0, SPOTS.length);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-[22rem] lg:max-w-[26rem]">
      {/* glow + rotating dashed orbit */}
      <div className="bubble-glow absolute inset-[-8%] -z-10" aria-hidden />
      <div className="bubble-orbit absolute inset-[-4%] rounded-full" aria-hidden />

      <div className="bubble-blob absolute inset-[8%] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt={`${profile.name}, ${profile.role}`}
          width={640}
          height={704}
          fetchPriority="high"
          className="size-full object-cover object-top"
        />
        <span className="bubble-shine pointer-events-none absolute inset-0" aria-hidden />
      </div>

      <ul aria-label="Core skills">
        {labels.map((label, i) => {
          const s = SPOTS[i];
          return (
            <li
              key={label}
              className="bubble absolute grid place-items-center rounded-full px-2 text-center text-[0.7rem] font-semibold leading-tight sm:text-xs"
              style={{ top: s.top, left: s.left, width: `${s.size}rem`, height: `${s.size}rem`, animationDelay: `-${s.delay}s` }}
            >
              {label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
