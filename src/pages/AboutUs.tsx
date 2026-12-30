
// import ProductImage from "@/components/ui/ProductImage";
// import { Link } from "react-router-dom";
// import React, { useEffect, useState } from "react";
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Award,
//   CheckCircle2,
//   ChevronLeft,
//   ChevronRight,
//   Heart,
//   Leaf,
//   Milk,
//   ShieldCheck,
//   Users,
// } from "lucide-react";

// const HERO_IMAGES = [
//   "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA1.webp",
//   "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA2.webp",
//   "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA3.webp",
//   "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA4.webp",
//   "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA5.webp",
//   "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA6.webp",
// ];

// const MEDIA = {
//   images: [
//     "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA1.jpeg",
//     "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA2.jpeg",
//     "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA3.jpeg",
//   ],
//   videos: [
//     "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDV1.mp4",
//     "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDV2.mp4",
//   ],
// };

// const stats = [
//   { value: "25+", label: "Years of family trust", icon: Award },
//   { value: "10K+", label: "Happy families", icon: Users },
//   { value: "100%", label: "Batch-wise lab tested", icon: ShieldCheck },
//   { value: "0%", label: "Palm or vegetable oil", icon: Leaf },
// ];

// const values = [
//   {
//     number: "01",
//     icon: Heart,
//     title: "Science over hype",
//     description:
//       "Every batch is tested in our quality lab for adulterants, urea, starch, and foreign fats before packing.",
//   },
//   {
//     number: "02",
//     icon: Leaf,
//     title: "Purity without compromise",
//     description:
//       "Our products use real milk fat, never palm oil, vanaspati, or analogue substitutes.",
//   },
//   {
//     number: "03",
//     icon: Milk,
//     title: "Quality for every home",
//     description:
//       "Automated efficiency and direct procurement help keep quality dairy products affordable.",
//   },
// ];

// const AboutUs: React.FC = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   // Automatic slideshow: continues even after manual navigation.
//   useEffect(() => {
//     const interval = window.setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
//     }, 4000);

//     return () => window.clearInterval(interval);
//   }, []);

//   // Manual navigation
//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide(
//       (prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length,
//     );
//   };

//   return (
 
// <main className="bg-[#F8FAFC] text-[#111827] overflow-hidden">
//   {/* HERO */}
//   <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 md:pt-44 md:pb-28 px-5 md:px-10">
//     <div className="max-w-7xl mx-auto">
//       <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-12 items-center">

//         {/* HERO CONTENT */}
//         <div className="space-y-8 min-w-0">
//           <div className="inline-flex items-center gap-3 text-blue-600">
//             <span className="w-10 h-px bg-blue-600" />
//             <span className="text-xs tracking-[0.3em] uppercase font-semibold">
//               The Vyshnavi Story
//             </span>
//           </div>

//           <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight">
//             Goodness that
//             <br />
//             begins with
//             <span className="block italic text-blue-600">purity.</span>
//           </h1>

//           <p className="text-slate-500 text-base md:text-lg leading-8 max-w-lg">
//             For over 25 years, we have believed that pure, honest dairy
//             should be a part of every family's everyday life.
//           </p>

//           <a
//             href="#our-story"
//             className="inline-flex items-center gap-4 bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 group shadow-lg shadow-blue-600/20"
//           >
//             Discover our story
//             <ArrowDownIcon />
//           </a>
//         </div>

//         {/* RESPONSIVE HERO SLIDESHOW */}
//         <div className="relative w-full min-w-0 block">
//       <div className="relative w-full min-w-0 overflow-hidden rounded-2xl md:rounded-[24px] border border-blue-100 shadow-xl bg-white">
//   <div className="relative h-[280px] min-[400px]:h-[320px] sm:h-[400px] md:h-[480px] lg:h-[480px] xl:h-[540px]">
//     {HERO_IMAGES.map((image, index) => (
//       <img
//         key={image}
//         src={image}
//         alt={`Vyshnavi Dairy gallery image ${index + 1}`}
//         className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
//           currentSlide === index
//             ? "opacity-100 z-[1]"
//             : "opacity-0 z-0"
//         }`}
//         loading={index === 0 ? "eager" : "lazy"}
//       />
//     ))}

//     {/* Image overlay */}
//     <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

//     {/* Previous button */}
//     <button
//       onClick={prevSlide}
//       className="absolute left-5 top-1/2 -translate-y-1/2 z-[3] w-12 h-12 rounded-full bg-white/95 hover:bg-white shadow-lg flex items-center justify-center transition-all"
//       aria-label="Previous image"
//     >
//       <ChevronLeft className="w-6 h-6 text-blue-900" />
//     </button>

//     {/* Next button */}
//     <button
//       onClick={nextSlide}
//       className="absolute right-5 top-1/2 -translate-y-1/2 z-[3] w-12 h-12 rounded-full bg-white/95 hover:bg-white shadow-lg flex items-center justify-center transition-all"
//       aria-label="Next image"
//     >
//       <ChevronRight className="w-6 h-6 text-blue-900" />
//     </button>

//     {/* Slide counter */}
//     <div className="absolute top-5 right-5 z-[3] px-4 py-2 rounded-full bg-slate-900/60 backdrop-blur-md text-white text-sm font-semibold">
//       {String(currentSlide + 1).padStart(2, "0")} /{" "}
//       {String(HERO_IMAGES.length).padStart(2, "0")}
//     </div>

//     {/* Indicators inside image */}
//     <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[3] flex items-center gap-2">
//       {HERO_IMAGES.map((_, index) => (
//         <button
//           key={index}
//           onClick={() => setCurrentSlide(index)}
//           aria-label={`Go to slide ${index + 1}`}
//           className={`h-2.5 rounded-full transition-all duration-300 ${
//             currentSlide === index
//               ? "w-9 bg-blue-600"
//               : "w-2.5 bg-white/70 hover:bg-white"
//           }`}
//         />
//       ))}
//     </div>
//   </div>
// </div>
//         </div>

//       </div>
//     </div>
//   </section>



//       {/* STATISTICS */}
//       <section className="bg-[#1E40AF] text-white py-16 md:py-20 mt-12">
//         <div className="max-w-7xl mx-auto px-5 md:px-10">
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12">
//             {stats.map((stat, index) => {
//               const Icon = stat.icon;

//               return (
//                 <div
//                   key={stat.label}
//                   className={`px-5 ${
//                     index !== 0 ? "lg:border-l border-white/20" : ""
//                   }`}
//                 >
//                   <Icon size={26} className="text-blue-200 mb-5" />
//                   <h3 className="font-serif text-4xl md:text-5xl mb-3">
//                     {stat.value}
//                   </h3>
//                   <p className="text-white/70 text-sm tracking-wide">
//                     {stat.label}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* OUR STORY */}

//       <section id="our-story" className="py-24 md:py-32 px-5 md:px-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
//             {/* Wider image */}
//             <div className="relative w-full min-w-0">
//               <div className="rounded-2xl overflow-hidden shadow-xl border border-blue-100 bg-white">
//                 <ProductImage
//                   src="https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA2.webp"
//                   alt="Vyshnavi Dairy"
//                   className="block w-full h-auto object-contain object-center"
//                   loading="lazy"
//                 />
//               </div>
//             </div>

//             {/* Content */}
//             <div className="space-y-8 lg:pl-4">
//               <div className="flex items-center gap-3 text-blue-600">
//                 <span className="w-10 h-px bg-blue-600" />
//                 <span className="text-xs tracking-[0.25em] uppercase">
//                   Who we are
//                 </span>
//               </div>

//               <h2 className="font-serif text-4xl md:text-6xl leading-tight">
//                 More than dairy.
//                 <br />
//                 <span className="italic text-blue-600">It's our promise.</span>
//               </h2>

//               <p className="text-slate-500 leading-8 text-base md:text-lg">
//                 For over 25 years, Sri Vyshnavi Foods Pvt. Ltd. has stood by one
//                 simple belief: safe, unadulterated dairy is a daily right, not a
//                 luxury product.
//               </p>

//               <p className="text-slate-500 leading-8">
//                 What began as a family-run dairy enterprise in Khammam has grown
//                 into an ISO 22000:2018 certified automated processing plant
//                 serving households, caterers, and retailers across Khammam,
//                 Kothagudem, Warangal, Karimnagar, and Hyderabad.
//               </p>

//               <p className="text-slate-500 leading-8">
//                 By combining verified procurement centres, strict batch-wise
//                 laboratory testing, and automated machinery, we deliver dairy
//                 products and traditional sweets at honest everyday prices.
//               </p>

//               <Link
//                 to="/products"
//                 className="inline-flex items-center gap-3 border-b border-blue-600 pb-2 text-blue-700 font-semibold hover:gap-5 transition-all"
//               >
//                 Explore our products
//                 <ArrowUpRight size={18} />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* OUR VALUES */}
//       <section className="bg-[#EFF6FF] py-24 md:py-28 px-5 md:px-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="max-w-2xl mx-auto text-center mb-16">
//             <span className="text-xs tracking-[0.3em] uppercase text-blue-600 font-semibold">
//               What we believe in
//             </span>

//             <h2 className="font-serif text-4xl md:text-6xl mt-5">
//               The values behind
//               <span className="italic text-blue-600"> every drop.</span>
//             </h2>

//             <p className="text-slate-500 mt-6 leading-7">
//               Everything we do is guided by a simple commitment to quality,
//               trust, and everyday goodness.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-6">
//             {values.map((value) => {
//               const Icon = value.icon;

//               return (
//                 <div
//                   key={value.number}
//                   className="bg-white border border-blue-100 p-8 md:p-10 rounded-2xl group hover:bg-blue-700 hover:border-blue-700 hover:shadow-xl hover:shadow-blue-700/15 transition-all duration-500"
//                 >
//                   <div className="flex justify-between items-start mb-12">
//                     <Icon
//                       size={32}
//                       className="text-blue-600 group-hover:text-blue-100 transition-colors"
//                     />
//                     <span className="text-sm text-blue-300 group-hover:text-white/50">
//                       {value.number}
//                     </span>
//                   </div>

//                   <h3 className="font-serif text-2xl md:text-3xl mb-5 group-hover:text-white transition-colors">
//                     {value.title}
//                   </h3>

//                   <p className="text-slate-500 leading-7 group-hover:text-white/75 transition-colors">
//                     {value.description}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* DAIRY VISUAL */}
//       <section className="py-24 md:py-32 px-5 md:px-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid lg:grid-cols-12 gap-10 items-center">
//             <div className="lg:col-span-5">
//               <span className="text-xs tracking-[0.3em] uppercase text-blue-600 font-semibold">
//                 The people behind the promise
//               </span>

//               <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight">
//                 Tradition meets
//                 <span className="italic text-blue-600"> modern care.</span>
//               </h2>

//               <p className="text-slate-500 leading-8 mt-6">
//                 From procurement to processing, our focus remains on maintaining
//                 quality at every stage. We combine the trust of traditional
//                 dairy with modern processing practices.
//               </p>

//               <div className="space-y-4 mt-8">
//                 {[
//                   "Verified procurement centres",
//                   "Batch-wise laboratory testing",
//                   "Automated processing",
//                 ].map((item) => (
//                   <div key={item} className="flex items-center gap-3">
//                     <CheckCircle2
//                       size={19}
//                       className="text-blue-600 shrink-0"
//                     />
//                     <span className="text-slate-600">{item}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="lg:col-span-7">
//               <div className="rounded-2xl overflow-hidden border border-blue-100 shadow-xl">
//                 <ProductImage
//                   src={MEDIA.images[2]}
//                   alt="Sri Vyshnavi Foods dairy operations"
//                   className="w-full h-auto aspect-[4/3] md:aspect-auto md:h-[550px] object-cover object-center"
//                   loading="lazy"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* VIDEO SECTION */}
//       <section className="bg-[#172554] text-white py-24 md:py-28 px-5 md:px-10">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center max-w-2xl mx-auto mb-16">
//             <span className="text-xs tracking-[0.3em] uppercase text-blue-200">
//               A closer look
//             </span>

//             <h2 className="font-serif text-4xl md:text-6xl mt-5">
//               Behind every
//               <span className="italic text-blue-300"> promise.</span>
//             </h2>

//             <p className="text-white/65 leading-7 mt-6">
//               Discover more about the world of Vyshnavi Diary through our visual
//               stories.
//             </p>
//           </div>

//           <div className="grid md:grid-cols-2 gap-8">
//             {MEDIA.videos.map((video, index) => (
//               <div key={video} className="group">
//                 <div className="relative overflow-hidden rounded-2xl bg-black border border-white/10 shadow-2xl">
//                   <video
//                     className="w-full aspect-video object-cover"
//                     controls
//                     playsInline
//                     preload="metadata"
//                     controlsList="nodownload"
//                   >
//                     <source src={video} type="video/mp4" />
//                     Your browser does not support video playback.
//                   </video>
//                 </div>

//                 <div className="flex items-center justify-between mt-6">
//                   <div>
//                     <h3 className="font-serif text-2xl mt-2">
//                       {index === 0
//                         ? "A glimpse into our world"
//                         : "The goodness behind our name"}
//                     </h3>
//                   </div>

//                   <div className="w-11 h-11 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-blue-950 transition-all">
//                     <ArrowUpRight size={20} />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA */}
//       <section className="py-24 md:py-32 px-5 md:px-10">
//         <div className="max-w-7xl mx-auto bg-blue-50 border border-blue-100 rounded-[28px] p-10 md:p-20 text-center">
//           <div className="flex justify-center mb-6">
//             <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
//               <Milk size={27} className="text-white" />
//             </div>
//           </div>

//           <span className="text-xs tracking-[0.3em] uppercase text-blue-600 font-semibold">
//             Sri Vyshnavi Foods Pvt. Ltd.
//           </span>

//           <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight max-w-3xl mx-auto">
//             Bringing goodness
//             <span className="italic text-blue-600"> to every home.</span>
//           </h2>

//           <p className="text-slate-500 max-w-xl mx-auto mt-6 leading-7">
//             Experience the products and values that make Vyshnavi Diary a part
//             of everyday family life.
//           </p>

//           <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
//             <Link
//               to="/products"
//               className="inline-flex justify-center items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
//             >
//               Explore products
//               <ArrowRight size={18} />
//             </Link>

//             <Link
//               to="/contact-us"
//               className="inline-flex justify-center items-center gap-3 border border-blue-600 text-blue-700 px-8 py-4 rounded-full hover:bg-blue-600 hover:text-white transition-all"
//             >
//               Get in touch
//               <ArrowUpRight size={18} />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// };

// const ArrowDownIcon = () => (
//   <svg
//     width="18"
//     height="18"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     aria-hidden="true"
//   >
//     <path d="M7 10l5 5 5-5" />
//   </svg>
// );

// export default AboutUs;


// // export default AboutUs;














import ProductImage from "@/components/ui/ProductImage";
import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  Leaf,
  Milk,
  ShieldCheck,
  Users,
} from "lucide-react";

const HERO_IMAGES = [
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA1.webp",
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA2.webp",
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA3.webp",
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA4.webp",
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA5.webp",
  "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA6.webp",
];

const MEDIA = {
  images: [
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA1.jpeg",
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA2.jpeg",
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA3.jpeg",
  ],
  videos: [
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DairyVL2.mp4",
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDV1.mp4",
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDV2.mp4",
  ],
};

const stats = [
  { value: "25+", label: "Years of family trust", icon: Award },
  { value: "10K+", label: "Happy families", icon: Users },
  { value: "100%", label: "Batch-wise lab tested", icon: ShieldCheck },
  { value: "0%", label: "Palm or vegetable oil", icon: Leaf },
];

const values = [
  {
    number: "01",
    icon: Heart,
    title: "Science over hype",
    description:
      "Every batch is tested in our quality lab for adulterants, urea, starch, and foreign fats before packing.",
  },
  {
    number: "02",
    icon: Leaf,
    title: "Purity without compromise",
    description:
      "Our products use real milk fat, never palm oil, vanaspati, or analogue substitutes.",
  },
  {
    number: "03",
    icon: Milk,
    title: "Quality for every home",
    description:
      "Automated efficiency and direct procurement help keep quality dairy products affordable.",
  },
];

const AboutUs: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Automatic slideshow: continues even after manual navigation.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  // Manual navigation
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length,
    );
  };

  return (
    <main className="bg-[#F8FAFC] text-[#111827] overflow-hidden">
      {/* HERO */}

      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 md:pt-44 md:pb-28 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-12 items-center">
            {/* HERO CONTENT */}
            <div className="space-y-8 min-w-0">
              <div className="inline-flex items-center gap-3 text-blue-600">
                <span className="w-10 h-px bg-blue-600" />
                <span className="text-xs tracking-[0.3em] uppercase font-semibold">
                  The Vyshnavi Story
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight">
                Goodness that
                <br />
                begins with
                <span className="block italic text-blue-600">purity.</span>
              </h1>

              <p className="text-slate-500 text-base md:text-lg leading-8 max-w-lg">
                For over 25 years, we have believed that pure, honest dairy
                should be a part of every family's everyday life.
              </p>

              <a
                href="#our-story"
                className="inline-flex items-center gap-4 bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all duration-300 group shadow-lg shadow-blue-600/20"
              >
                Discover our story
                <ArrowDownIcon />
              </a>
            </div>

            {/* RESPONSIVE HERO SLIDESHOW */}
            <div className="relative w-full min-w-0 block">
              <div className="relative w-full min-w-0 overflow-hidden rounded-2xl md:rounded-[24px] border border-blue-100 shadow-xl bg-white">
                <div className="relative h-[280px] min-[400px]:h-[320px] sm:h-[400px] md:h-[480px] lg:h-[480px] xl:h-[540px]">
                  {HERO_IMAGES.map((image, index) => (
                    <img
                      key={image}
                      src={image}
                      alt={`Vyshnavi Dairy gallery image ${index + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                        currentSlide === index
                          ? "opacity-100 z-[1]"
                          : "opacity-0 z-0"
                      }`}
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  ))}

                  {/* Image overlay */}
                  <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

                  {/* Previous button */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-5 top-1/2 -translate-y-1/2 z-[3] w-12 h-12 rounded-full bg-white/95 hover:bg-white shadow-lg flex items-center justify-center transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6 text-blue-900" />
                  </button>

                  {/* Next button */}
                  <button
                    onClick={nextSlide}
                    className="absolute right-5 top-1/2 -translate-y-1/2 z-[3] w-12 h-12 rounded-full bg-white/95 hover:bg-white shadow-lg flex items-center justify-center transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6 text-blue-900" />
                  </button>

                  {/* Slide counter */}
                  <div className="absolute top-5 right-5 z-[3] px-4 py-2 rounded-full bg-slate-900/60 backdrop-blur-md text-white text-sm font-semibold">
                    {String(currentSlide + 1).padStart(2, "0")} /{" "}
                    {String(HERO_IMAGES.length).padStart(2, "0")}
                  </div>

                  {/* Indicators inside image */}
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-[3] flex items-center gap-2">
                    {HERO_IMAGES.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          currentSlide === index
                            ? "w-9 bg-blue-600"
                            : "w-2.5 bg-white/70 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="bg-[#1E40AF] text-white py-16 md:py-20 mt-12">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className={`px-5 ${
                    index !== 0 ? "lg:border-l border-white/20" : ""
                  }`}
                >
                  <Icon size={26} className="text-blue-200 mb-5" />
                  <h3 className="font-serif text-4xl md:text-5xl mb-3">
                    {stat.value}
                  </h3>
                  <p className="text-white/70 text-sm tracking-wide">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR STORY */}

      <section id="our-story" className="py-24 md:py-32 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
            {/* Wider image */}
            <div className="relative w-full min-w-0">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-blue-100 bg-white">
                <ProductImage
                  src="https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/DA2.webp"
                  alt="Vyshnavi Dairy"
                  className="block w-full h-auto object-contain object-center"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8 lg:pl-4">
              <div className="flex items-center gap-3 text-blue-600">
                <span className="w-10 h-px bg-blue-600" />
                <span className="text-xs tracking-[0.25em] uppercase">
                  Who we are
                </span>
              </div>

              <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                More than dairy.
                <br />
                <span className="italic text-blue-600">It's our promise.</span>
              </h2>

              <p className="text-slate-500 leading-8 text-base md:text-lg">
                For over 25 years, Sri Vyshnavi Foods Pvt. Ltd. has stood by one
                simple belief: safe, unadulterated dairy is a daily right, not a
                luxury product.
              </p>

              <p className="text-slate-500 leading-8">
                What began as a family-run dairy enterprise in Khammam has grown
                into an ISO 22000:2018 certified automated processing plant
                serving households, caterers, and retailers across Khammam,
                Kothagudem, Warangal, Karimnagar, and Hyderabad.
              </p>

              <p className="text-slate-500 leading-8">
                By combining verified procurement centres, strict batch-wise
                laboratory testing, and automated machinery, we deliver dairy
                products and traditional sweets at honest everyday prices.
              </p>

              <Link
                to="/products"
                className="inline-flex items-center gap-3 border-b border-blue-600 pb-2 text-blue-700 font-semibold hover:gap-5 transition-all"
              >
                Explore our products
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-[#EFF6FF] py-24 md:py-28 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-blue-600 font-semibold">
              What we believe in
            </span>

            <h2 className="font-serif text-4xl md:text-6xl mt-5">
              The values behind
              <span className="italic text-blue-600"> every drop.</span>
            </h2>

            <p className="text-slate-500 mt-6 leading-7">
              Everything we do is guided by a simple commitment to quality,
              trust, and everyday goodness.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.number}
                  className="bg-white border border-blue-100 p-8 md:p-10 rounded-2xl group hover:bg-blue-700 hover:border-blue-700 hover:shadow-xl hover:shadow-blue-700/15 transition-all duration-500"
                >
                  <div className="flex justify-between items-start mb-12">
                    <Icon
                      size={32}
                      className="text-blue-600 group-hover:text-blue-100 transition-colors"
                    />
                    <span className="text-sm text-blue-300 group-hover:text-white/50">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl mb-5 group-hover:text-white transition-colors">
                    {value.title}
                  </h3>

                  <p className="text-slate-500 leading-7 group-hover:text-white/75 transition-colors">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DAIRY VISUAL */}
      <section className="py-24 md:py-32 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs tracking-[0.3em] uppercase text-blue-600 font-semibold">
                The people behind the promise
              </span>

              <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight">
                Tradition meets
                <span className="italic text-blue-600"> modern care.</span>
              </h2>

              <p className="text-slate-500 leading-8 mt-6">
                From procurement to processing, our focus remains on maintaining
                quality at every stage. We combine the trust of traditional
                dairy with modern processing practices.
              </p>

              <div className="space-y-4 mt-8">
                {[
                  "Verified procurement centres",
                  "Batch-wise laboratory testing",
                  "Automated processing",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-blue-600 shrink-0"
                    />
                    <span className="text-slate-600">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-blue-100 shadow-xl">
                <ProductImage
                  src={MEDIA.images[2]}
                  alt="Sri Vyshnavi Foods dairy operations"
                  className="w-full h-auto aspect-[4/3] md:aspect-auto md:h-[550px] object-cover object-center"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO SECTION */}

      <section className="bg-[#172554] text-white py-24 md:py-28 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* SECTION HEADER */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-blue-200">
              A closer look
            </span>

            <h2 className="font-serif text-4xl md:text-6xl mt-5">
              Behind every
              <span className="italic text-blue-300"> promise.</span>
            </h2>

            <p className="text-white/65 leading-7 mt-6">
              Discover more about the world of Vyshnavi Diary through our visual
              stories.
            </p>
          </div>

          {/* VIDEO GALLERY */}
          <div className="w-full max-w-7xl mx-auto space-y-12">
            {/* FIRST ROW - LARGE VIDEO */}
            <div className="group">
              <div className="relative overflow-hidden rounded-2xl bg-black border border-white/10 shadow-2xl">
                <video
                  className="w-full aspect-video object-cover"
                  controls
                  playsInline
                  preload="metadata"
                  controlsList="nodownload"
                >
                  <source src={MEDIA.videos[0]} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              </div>

              <div className="flex items-center justify-between mt-6">
                <h3 className="font-serif text-2xl">
                  A glimpse into our world
                </h3>

                <div className="w-11 h-11 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-blue-950 transition-all">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>

            {/* SECOND ROW - TWO VIDEOS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {MEDIA.videos.slice(1, 3).map((video, index) => (
                <div key={video} className="group min-w-0">
                  <div className="relative overflow-hidden rounded-2xl bg-black border border-white/10 shadow-2xl">
                    <video
                      className="w-full aspect-video object-cover"
                      controls
                      playsInline
                      preload="metadata"
                      controlsList="nodownload"
                    >
                      <source src={video} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                  </div>

                  <div className="flex items-center justify-between mt-6 gap-3">
                    <h3 className="font-serif text-xl md:text-2xl">
                      {index === 0
                        ? "The goodness behind our name"
                        : "Our journey and story"}
                    </h3>

                    <div className="shrink-0 w-11 h-11 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-blue-950 transition-all">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-32 px-5 md:px-10">
        <div className="max-w-7xl mx-auto bg-blue-50 border border-blue-100 rounded-[28px] p-10 md:p-20 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Milk size={27} className="text-white" />
            </div>
          </div>

          <span className="text-xs tracking-[0.3em] uppercase text-blue-600 font-semibold">
            Sri Vyshnavi Foods Pvt. Ltd.
          </span>

          <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight max-w-3xl mx-auto">
            Bringing goodness
            <span className="italic text-blue-600"> to every home.</span>
          </h2>

          <p className="text-slate-500 max-w-xl mx-auto mt-6 leading-7">
            Experience the products and values that make Vyshnavi Diary a part
            of everyday family life.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <Link
              to="/products"
              className="inline-flex justify-center items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Explore products
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/contact-us"
              className="inline-flex justify-center items-center gap-3 border border-blue-600 text-blue-700 px-8 py-4 rounded-full hover:bg-blue-600 hover:text-white transition-all"
            >
              Get in touch
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

const ArrowDownIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 10l5 5 5-5" />
  </svg>
);

export default AboutUs;

