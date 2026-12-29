import type { PhotoCredit as Credit } from "@/types/geo";

/** Attribution overlaid on a photo; the parent must be positioned. */
export const PhotoCredit = ({ credit }: { credit: Credit }) => (
  <a
    href={credit.url}
    target="_blank"
    rel="noreferrer"
    className="absolute right-1.5 bottom-1.5 max-w-[calc(100%-0.75rem)] truncate rounded-full bg-black/55 px-2 py-0.5 text-[10px] !text-white/90 hover:underline"
  >
    {credit.author} / {credit.license}
  </a>
);
