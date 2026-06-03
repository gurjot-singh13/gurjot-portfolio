"use client";

import Image from "next/image";
import { useCallback, useState } from "react";

export type Screenshot = {
  src: string;
  alt: string;
};

type ProjectScreenshotGalleryProps = {
  screenshots: Screenshot[];
  projectTitle: string;
};

export default function ProjectScreenshotGallery({
  screenshots,
  projectTitle,
}: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const selectScreenshot = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  if (screenshots.length === 0) {
    return null;
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-inner ring-1 ring-white/5">
        <div className="relative aspect-[16/10] w-full">
          {screenshots.map((screenshot, index) => (
            <Image
              key={screenshot.src}
              src={screenshot.src}
              alt={screenshot.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover object-top transition-opacity duration-300 ease-in-out ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="tablist"
        aria-label={`${projectTitle} screenshots`}
      >
        {screenshots.map((screenshot, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={screenshot.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View screenshot ${index + 1} of ${screenshots.length}`}
              onClick={() => selectScreenshot(index)}
              className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                isActive
                  ? "border-violet-400/70 shadow-[0_0_16px_rgba(139,92,246,0.35)] ring-1 ring-violet-400/20"
                  : "border-zinc-800 opacity-60 hover:border-zinc-700 hover:opacity-100"
              }`}
            >
              <Image
                src={screenshot.src}
                alt=""
                width={112}
                height={70}
                className="block h-[52px] w-[84px] object-cover object-top sm:h-[70px] sm:w-[112px]"
                aria-hidden
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
