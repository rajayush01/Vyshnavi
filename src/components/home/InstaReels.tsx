

// import React, { useState, useRef, useEffect } from 'react';
// import { Heart, MessageCircle, VolumeX, Volume2 } from 'lucide-react';

// const SAMPLE_VIDEOS = [
//   {
//     id: 1,
//     url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
//     thumbnail: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=600&fit=crop',
//     username: '@vyshnavi_dairy',
//     caption: 'Sahi Jaanega India 🫙 — How to spot palm oil & vanaspati adulteration in ghee. We test every batch so you don\'t have to guess.',
//     likes: '—',
//     comments: '—',
//     avatar: 'https://i.pravatar.cc/150?img=1',
//   },
//   {
//     id: 2,
//     url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
//     thumbnail: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=600&fit=crop',
//     username: '@vyshnavi_dairy',
//     caption: 'Sahi Jaanega India 🧀 — Real Milk Malai Paneer vs. Analogue Paneer. What to check on the label before you buy.',
//     likes: '—',
//     comments: '—',
//     avatar: 'https://i.pravatar.cc/150?img=2',
//   },
//   {
//     id: 3,
//     url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
//     thumbnail: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&h=600&fit=crop',
//     username: '@vyshnavi_dairy',
//     caption: 'Sahi Jaanega India 🏭 — Inside our ISO 22000:2018 certified plant in Khammam. From procurement center to sealed pack.',
//     likes: '—',
//     comments: '—',
//     avatar: 'https://i.pravatar.cc/150?img=3',
//   },
//   {
//     id: 4,
//     url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
//     thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=600&fit=crop',
//     username: '@vyshnavi_dairy',
//     caption: 'Sahi Jaanega India 💰 — Why pure dairy should not cost ₹2,000 a litre. 25+ years of honest pricing for every kitchen.',
//     likes: '—',
//     comments: '—',
//     avatar: 'https://i.pravatar.cc/150?img=4',
//   },
// ];

// export default function InstaReelsGrid() {
//   const [muted, setMuted] = useState(true);
//   const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});

//   useEffect(() => {
//     Object.values(videoRefs.current).forEach(video => {
//       if (video) {
//         video.play().catch(err => {
//           console.log('Autoplay prevented:', err);
//         });
//       }
//     });
//   }, []);

//   const toggleMute = (e: React.MouseEvent) => {
//     e.stopPropagation();
//     setMuted(!muted);
//   };

//   return (
//     <div className="py-14 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-[1440px] mx-auto">
//         <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-3 px-1">
//           <div>
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-blue-100 mb-4">
//               <svg width="9" height="11" viewBox="0 0 32 40" fill="none">
//                 <path d="M16 2 C22 14 28 20 28 28 C28 34.6 22.6 40 16 40 C9.4 40 4 34.6 4 28 C4 20 10 14 16 2 Z" fill="#2563eb" />
//               </svg>
//               <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-700">
//                 @VYSHNAVI_DAIRY • SAHI JAANEGA INDIA
//               </span>
//             </div>
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
//               See Our Quality & Transparency in Action
//             </h2>
//           </div>
//         </div>

//         {/* Responsive Grid distributing cards end-to-end */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
//           {SAMPLE_VIDEOS.map((video) => (
//             <div
//               key={video.id}
//               className="bg-white rounded-2xl overflow-hidden shadow-[0_15px_35px_-18px_rgba(37,99,235,0.4)] hover:shadow-[0_25px_50px_-15px_rgba(37,99,235,0.5)] hover:-translate-y-1.5 transition-all duration-500 ease-out border border-white w-full"
//             >
//               <div className="relative aspect-[9/16] bg-gray-900 w-full">
//                 <video
//                   ref={el => { videoRefs.current[video.id] = el; }}
//                   src={video.url}
//                   className="w-full h-full object-cover"
//                   loop
//                   muted={muted}
//                   playsInline
//                   autoPlay
//                 />

//                 <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-black/60 to-transparent z-10" />

//                 <button
//                   onClick={toggleMute}
//                   className="absolute top-3 right-3 z-20 bg-black/50 backdrop-blur-sm p-1.5 rounded-full text-white"
//                 >
//                   {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
//                 </button>

//                 <div className="absolute top-3 left-3 z-20 flex items-center gap-2">
//                   {video.likes !== '—' && (
//                     <div className="flex items-center gap-1 text-white text-xs font-semibold bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
//                       <Heart size={12} />
//                       <span>{video.likes}</span>
//                     </div>
//                   )}
//                   {video.comments !== '—' && (
//                     <div className="flex items-center gap-1 text-white text-xs font-semibold bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full">
//                       <MessageCircle size={12} />
//                       <span>{video.comments}</span>
//                     </div>
//                   )}
//                 </div>

//                 <div className="absolute bottom-3 left-3 right-3 z-20">
//                   <div className="flex items-center gap-2 mb-2">
//                     <div className="w-6 h-6 rounded-full overflow-hidden border border-white flex-shrink-0">
//                       <img src={video.avatar} alt={video.username} className="w-full h-full object-cover" />
//                     </div>
//                     <span className="text-white text-xs font-semibold truncate">{video.username}</span>
//                   </div>
//                   <p className="text-white text-xs line-clamp-2">{video.caption}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }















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
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 gap-6">

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm mb-5">

              <Droplets size={15} className="text-blue-600" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-700">
                @VYSHNAVI_DAIRY • SAHI JAANEGA INDIA
              </span>

            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              See Our Quality & Transparency
            </h2>

            <p className="text-slate-500 mt-3 text-sm md:text-base">
              A closer look at the goodness behind every Vyshnavi product.
            </p>
          </div>

          {/* NAVIGATION ARROWS */}
          <div className="flex items-center gap-3">

            <button
              onClick={scrollPrev}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-label="Previous videos"
              className="w-12 h-12 rounded-full border border-blue-200 bg-white text-blue-700 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300 shadow-sm"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={scrollNext}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-label="Next videos"
              className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-600/20"
            >
              <ChevronRight size={24} />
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
