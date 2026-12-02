import React from "react";
import type { SiteVideo } from "@/data/packages";

// preload="none": nothing but the poster image downloads until the visitor presses play.
//
// Portrait videos: on phones they fill the width in a tall 9:16 frame. From the `sm` breakpoint up
// they sit in the middle of a wide 16:9 frame whose sides show a blurred, darkened copy of the
// poster, so a tall video doesn't leave empty page space on both sides or run taller than the screen.
export function SiteVideoPlayer({ video, className = "" }: { video: SiteVideo; className?: string }) {
  const portrait = video.orientation === "portrait";
  return (
    <figure className={`w-full ${portrait ? "mx-auto max-w-sm sm:max-w-4xl" : ""} ${className}`}>
      <div
        className={`relative overflow-hidden rounded-3xl border border-[#E8E3D9] bg-[#112d22] shadow-lg ${
          portrait ? "aspect-[9/16] sm:aspect-video" : "aspect-video"
        }`}
      >
        {portrait && (
          <div
            aria-hidden
            className="absolute inset-0 hidden scale-110 bg-cover bg-center blur-2xl brightness-50 sm:block"
            style={{ backgroundImage: `url(${video.poster})` }}
          />
        )}
        <video
          className={
            portrait
              ? "relative mx-auto block h-full w-full object-cover sm:aspect-[9/16] sm:w-auto"
              : "h-full w-full object-cover"
          }
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="none"
          aria-label={video.title}
        />
      </div>
      <figcaption className="mt-3 text-center text-sm font-sans text-[#5e6660]">{video.title}</figcaption>
    </figure>
  );
}
