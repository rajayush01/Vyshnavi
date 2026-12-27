
import React, { useEffect, useRef, useState } from "react";
import {
  Heart,
  MessageCircle,
  VolumeX,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Play,
} from "lucide-react";

const VIDEO_BASE =
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/";

const SAMPLE_VIDEOS = Array.from({ length: 11 }, (_, index) => {
  const number = index + 3;

  return {
    id: number,
    url: `${VIDEO_BASE}VDV${number}.mp4`,
    username: "@vyshnavi_dairy",
    caption:
      "Sahi Jaanega India 🫙 — Discover the quality and goodness of Vyshnavi Dairy.",
  };
});



function VideoWithLoader({
  src,
  muted,
}: {
  src: string;
  muted: boolean;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full h-full bg-gray-950">
      {/* LOADER */}
      {isLoading && !hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gray-950">
          <div className="w-10 h-10 border-4 border-white/20 border-t-blue-500 rounded-full animate-spin" />

          <span className="text-white/70 text-xs font-medium">
            Loading video...
          </span>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {hasError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-gray-950 px-4 text-center">
          <Play size={28} className="text-white/50" />
          <p className="text-white/70 text-xs">
            Unable to load this video
          </p>
        </div>
      )}

      <video
        src={src}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoading || hasError ? "opacity-0" : "opacity-100"
        }`}
        loop
        muted={muted}
        playsInline
        autoPlay
        preload="metadata"
        onLoadedData={() => {
          setIsLoading(false);
          setHasError(false);
        }}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
      />
    </div>
  );
}

export default function InstaReelsGrid() {
  const [muted, setMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);

  // Move carousel by one card
  const scrollNext = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 24;

    const isAtEnd =
      slider.scrollLeft + slider.clientWidth >=
      slider.scrollWidth - 10;

    if (isAtEnd) {
      slider.scrollTo({
        left: 0,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: cardWidth + gap,
        behavior: "smooth",
      });
    }
  };

  // Move carousel backwards
  const scrollPrev = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;
    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;
    const gap = 24;

    if (slider.scrollLeft <= 10) {
      slider.scrollTo({
        left: slider.scrollWidth - slider.clientWidth,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: -(cardWidth + gap),
        behavior: "smooth",
      });
    }
  };

  // Automatic carousel movement
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      scrollNext();
    }, 4500);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Pause automatic scrolling when user interacts
  const toggleMute = () => {
    setMuted((previous) => !previous);
  };

  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC]">

      <div className="max-w-[1440px] mx-auto">

        {/* HEADER */}
{/* HEADER */}
<div className="mb-8">

  <div className="min-w-0">
    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-blue-100 shadow-sm mb-4 max-w-full">
      <Droplets size={15} className="text-blue-600 shrink-0" />

      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-blue-700">
        @VYSHNAVI_DAIRY • SAHI JAANEGA INDIA
      </span>
    </div>

    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
      See Our Quality & Transparency
    </h2>

    <p className="text-slate-500 mt-3 text-sm md:text-base">
      A closer look at the goodness behind every Vyshnavi product.
    </p>
  </div>

  {/* NAVIGATION ARROWS */}
  <div className="flex items-center justify-end gap-2 mt-5">

    <button
      onClick={scrollPrev}
      aria-label="Previous videos"
      className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-full border border-blue-200 bg-white text-blue-700 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm"
    >
      <ChevronLeft size={20} />
    </button>

    <button
      onClick={scrollNext}
      aria-label="Next videos"
      className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all shadow-lg"
    >
      <ChevronRight size={20} />
    </button>

  </div>

</div>

        {/* VIDEO CAROUSEL */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 scrollbar-hide"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >

            {SAMPLE_VIDEOS.map((video) => (

              <div
                key={video.id}
                className="group flex-none w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)] snap-start"
              >

                {/* VIDEO CARD */}
                <div className="bg-white rounded-2xl overflow-hidden border border-blue-100 shadow-[0_15px_35px_-18px_rgba(37,99,235,0.35)] hover:shadow-[0_25px_50px_-15px_rgba(37,99,235,0.45)] hover:-translate-y-1.5 transition-all duration-500">

                  {/* VIDEO */}
                  <div className="relative aspect-[9/16] bg-gray-950 overflow-hidden">
<VideoWithLoader
  src={video.url}
  muted={muted}
/>

                    {/* TOP GRADIENT */}
                    <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />

                    {/* VIDEO NUMBER */}
                    <div className="absolute top-3 left-3 z-10">
                      <span className="bg-black/45 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider px-3 py-1.5 rounded-full">
                        REEL {String(video.id).padStart(2, "0")}
                      </span>
                    </div>

                    {/* MUTE BUTTON */}
                    <button
                      onClick={toggleMute}
                      aria-label={muted ? "Unmute videos" : "Mute videos"}
                      className="absolute top-3 right-3 z-20 bg-black/50 backdrop-blur-md p-2 rounded-full text-white hover:bg-blue-600 transition-all"
                    >
                      {muted ? (
                        <VolumeX size={17} />
                      ) : (
                        <Volume2 size={17} />
                      )}
                    </button>

                    {/* BOTTOM GRADIENT */}
                    <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                    {/* VIDEO INFORMATION */}
                    <div className="absolute bottom-4 left-3 right-3 z-10">

                      <div className="flex items-center gap-2 mb-3">

                        <div className="w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center shrink-0">
                          <Droplets size={15} className="text-white" />
                        </div>

                        <span className="text-white text-xs font-semibold truncate">
                          {video.username}
                        </span>

                        <span className="ml-auto text-white/80">
                          <Play size={15} fill="white" />
                        </span>

                      </div>

                      <p className="text-white text-xs leading-5 line-clamp-3">
                        {video.caption}
                      </p>

                    </div>

                  </div>

                  {/* CARD FOOTER */}
                  <div className="px-4 py-3 flex items-center justify-between">

                    <span className="text-xs font-semibold text-blue-700">
                      Vyshnavi Dairy
                    </span>

                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Heart size={14} />
                      <MessageCircle size={14} />
                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* FOOTER */}
    

      </div>

    </section>
  );
}
