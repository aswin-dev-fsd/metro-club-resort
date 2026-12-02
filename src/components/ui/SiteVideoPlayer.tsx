import React from "react";
import type { SiteVideo } from "@/data/packages";

// preload="none": nothing but the poster image downloads until the visitor presses play.
export function SiteVideoPlayer({ video, className = "" }: { video: SiteVideo; className?: string }) {
  const portrait = video.orientation === "portrait";
  return (
    <figure className={`w-full ${portrait ? "mx-auto max-w-sm" : ""} ${className}`}>
      <div
        className={`overflow-hidden rounded-3xl border border-[#E8E3D9] bg-[#112d22] shadow-lg ${
          portrait ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        <video
          className="h-full w-full object-cover"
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
