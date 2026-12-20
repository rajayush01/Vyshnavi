// import React, { useEffect, useRef, useState } from "react";
// import { Milk, Award, Heart, Leaf, Users, TrendingUp } from "lucide-react";
// import cow1 from "../assets/cowa.jpg";

// const AboutUs = () => {
//   const [scrollY, setScrollY] = useState(0);
//   const heroRef = useRef<HTMLDivElement | null>(null);
//   const statsRef = useRef<HTMLDivElement | null>(null);
//   const [statsVisible, setStatsVisible] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollY(window.scrollY);

//       if (statsRef.current) {
//         const rect = statsRef.current.getBoundingClientRect();
//         if (rect.top < window.innerHeight * 0.8 && !statsVisible) {
//           setStatsVisible(true);
//         }
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [statsVisible]);

//   const stats = [
//     { value: "25+", label: "Years of Family Trust", icon: Award },
//     { value: "10K+", label: "Happy Families", icon: Users },
//     { value: "100%", label: "Batch-Wise Lab Tested", icon: Leaf },
//     { value: "0%", label: "Palm or Vegetable Oil", icon: TrendingUp },
//   ];

//   const values = [
//     {
//       icon: Heart,
//       title: "Science Over Hype",
//       description:
//         "Every batch is tested in our quality lab for adulterants, urea, starch, and foreign fats before packing — no buzzwords, just verified food safety.",
//     },
//     {
//       icon: Leaf,
//       title: "Zero Palm Oil, Ever",
//       description:
//         "Across our Cow & Buffalo Ghee, Malai Paneer, and Mysore Pak, we use 100% real milk fat — never palm oil, vanaspati, or analogue substitutes.",
//     },
//     {
//       icon: Milk,
//       title: "Purity at Everyday Prices",
//       description:
//         "Automated efficiency and direct procurement keep purity affordable for every middle-class kitchen across Telangana.",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden mt-28">
//       {/* Animated Background Elements */}
//       <div className="fixed inset-0 overflow-hidden pointer-events-none">
//         <div
//           className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"
//           style={{ transform: `translateY(${scrollY * 0.1}px)` }}
//         />
//         <div
//           className="absolute top-40 right-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"
//           style={{ transform: `translateY(${scrollY * 0.15}px)` }}
//         />
//         <div
//           className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"
//           style={{ transform: `translateY(${scrollY * 0.05}px)` }}
//         />
//       </div>

//       {/* Hero Section */}
//       <section
//         ref={heroRef}
//         className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
//       >
//         <div className="max-w-7xl mx-auto text-center z-10">
//           <div
//             className="inline-block mb-6 transform transition-all duration-1000 ease-out"
//             style={{
//               opacity: Math.min(1, 1 - scrollY / 500),
//               transform: `translateY(${scrollY * 0.3}px) scale(${Math.max(0.8, 1 - scrollY / 1000)})`,
//             }}
//           >
//             <Milk className="w-20 h-20 text-blue-600 mx-auto mb-4 animate-bounce" />
//             <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
//               Our <span className="text-blue-600">Story</span>
//             </h1>
//             <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
//               A legacy of honest purity — serving Telangana families for over 25
//               years
//             </p>
//           </div>

//           {/* Hero Image */}
//           <div
//             className="mt-12 relative"
//             style={{
//               opacity: Math.min(1, 1 - scrollY / 600),
//               transform: `translateY(${scrollY * 0.2}px)`,
//             }}
//           >
//             <div className="relative mx-auto max-w-4xl rounded-3xl overflow-hidden shadow-2xl">
//               <img
//                 src="https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?w=1200&h=600&fit=crop"
//                 alt="Dairy Farm"
//                 className="w-full h-96 object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section ref={statsRef} className="relative py-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
//             {stats.map((stat, index) => (
//               <div
//                 key={index}
//                 className={`text-center transform transition-all duration-700 delay-${index * 100}`}
//                 style={{
//                   opacity: statsVisible ? 1 : 0,
//                   transform: statsVisible
//                     ? "translateY(0)"
//                     : "translateY(30px)",
//                   transitionDelay: `${index * 150}ms`,
//                 }}
//               >
//                 <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300">
//                   <stat.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
//                   <h3 className="text-4xl font-bold text-gray-900 mb-2">
//                     {stat.value}
//                   </h3>
//                   <p className="text-gray-600 font-medium">{stat.label}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Story Section */}
//       <section className="relative py-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid md:grid-cols-2 gap-12 items-center">
//             <div className="space-y-6">
//               <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
//                 A Legacy of <span className="text-blue-600">Honest Purity</span>
//               </h2>
//               <p className="text-lg text-gray-700 leading-relaxed">
//                 For over 25 years, Sri Vyshnavi Foods Pvt. Ltd. has stood by one
//                 simple belief: safe, unadulterated dairy is a daily right, not a
//                 luxury product. What began as a family-run dairy enterprise in
//                 Khammam has grown into an ISO 22000:2018 certified automated
//                 processing plant serving households, caterers, and retailers
//                 across Khammam, Kothagudem, Warangal, Karimnagar, and Hyderabad.
//               </p>
//               <p className="text-lg text-gray-700 leading-relaxed">
//                 Today, Indian families are stuck between two extremes —
//                 unverified loose or palm-oil blended products on one side, and
//                 overpriced boutique jars on the other. We exist to bridge that
//                 gap. By combining verified procurement centers, strict
//                 batch-wise laboratory testing, and 100% contactless automated
//                 machinery, we deliver pure milk, curd, malai paneer, cow and
//                 buffalo ghee, khova, and traditional sweets at honest everyday
//                 prices.
//               </p>
//               <div className="flex gap-4 pt-4">
//                 <a
//                   href="/products"
//                   className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
//                 >
//                   Explore Our Products
//                 </a>
//                 <a
//                   href="/contact-us"
//                   className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-300"
//                 >
//                   Bulk &amp; Distributor Enquiry
//                 </a>
//               </div>
//             </div>

// <div className="relative">
//   <div className="relative rounded-3xl overflow-hidden shadow-2xl">
//     <img
//       src={cow1}
//       alt="Dairy Cows"
//       className="w-full h-96 object-cover"
//     />
//   </div>
//   <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-600 rounded-3xl -z-10" />
// </div>

//           </div>
//         </div>
//       </section>

//       {/* Values Section */}
//       <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="text-center mb-16">
//             <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
//               Our <span className="text-blue-600">Values</span>
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               The principles that guide everything we do
//             </p>
//           </div>

//           <div className="grid md:grid-cols-3 gap-8">
//             {values.map((value, index) => (
//               <div
//                 key={index}
//                 className="group relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
//               >
//                 <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//                 <div className="relative z-10">
//                   <value.icon className="w-14 h-14 text-blue-600 group-hover:text-white transition-colors duration-300 mb-4" />
//                   <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white transition-colors duration-300 mb-3">
//                     {value.title}
//                   </h3>
//                   <p className="text-gray-700 group-hover:text-white transition-colors duration-300 leading-relaxed">
//                     {value.description}
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Team Section */}
//       <section className="relative py-20 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto text-center">
//           <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
//             Meet Our <span className="text-blue-600">Team</span>
//           </h2>
//           <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
//             Dedicated people working every day to bring you the best
//           </p>

//           <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-5xl mx-auto">
//             <img
//               src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=500&fit=crop"
//               alt="Our Team"
//               className="w-full h-96 object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
//             <div className="absolute bottom-8 left-8 right-8 text-white">
//               <p className="text-2xl font-semibold">
//                 Passionate. Dedicated. Family.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       <style>{`
//         @keyframes blob {
//           0%, 100% { transform: translate(0, 0) scale(1); }
//           25% { transform: translate(20px, -50px) scale(1.1); }
//           50% { transform: translate(-20px, 20px) scale(0.9); }
//           75% { transform: translate(50px, 50px) scale(1.05); }
//         }
//         .animate-blob {
//           animation: blob 7s infinite;
//         }
//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }
//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default AboutUs;

















import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Heart,
  Leaf,
  Milk,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const MEDIA = {
  images: [
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA1.jpeg",
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA2.jpeg",
    "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/VyshnaviDiary-Media-Assets/VDA3.jpeg",
  ],
  videos: [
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
  return (
    <main className="bg-[#F8FAFC] text-[#111827] overflow-hidden">

      {/* HERO */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 px-5 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <div className="space-y-8">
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
                <span className="block italic text-blue-600">
                  purity.
                </span>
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

            <div className="relative">
              <div className="relative overflow-hidden rounded-[180px_180px_24px_24px] border border-blue-100 shadow-xl">
                <img
                  src={MEDIA.images[0]}
                  alt="Vyshnavi Dairy"
                  className="w-full h-[450px] md:h-[620px] object-cover hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/25 to-transparent" />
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
      <section
        id="our-story"
        className="py-24 md:py-32 px-5 md:px-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-blue-100">
                <img
                  src={MEDIA.images[1]}
                  alt="Our dairy story"
                  className="w-full h-[480px] md:h-[600px] object-cover"
                  loading="lazy"
                />
              </div>

           
            </div>

            <div className="space-y-8 lg:pl-8">
              <div className="flex items-center gap-3 text-blue-600">
                <span className="w-10 h-px bg-blue-600" />
                <span className="text-xs tracking-[0.25em] uppercase">
                  Who we are
                </span>
              </div>

              <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                More than dairy.
                <br />
                <span className="italic text-blue-600">
                  It's our promise.
                </span>
              </h2>

              <p className="text-slate-500 leading-8 text-base md:text-lg">
                For over 25 years, Sri Vyshnavi Foods Pvt. Ltd. has stood
                by one simple belief: safe, unadulterated dairy is a daily
                right, not a luxury product.
              </p>

              <p className="text-slate-500 leading-8">
                What began as a family-run dairy enterprise in Khammam
                has grown into an ISO 22000:2018 certified automated
                processing plant serving households, caterers, and
                retailers across Khammam, Kothagudem, Warangal,
                Karimnagar, and Hyderabad.
              </p>

              <p className="text-slate-500 leading-8">
                By combining verified procurement centres, strict
                batch-wise laboratory testing, and automated machinery,
                we deliver dairy products and traditional sweets at
                honest everyday prices.
              </p>

              <a
                href="/products"
                className="inline-flex items-center gap-3 border-b border-blue-600 pb-2 text-blue-700 font-semibold hover:gap-5 transition-all"
              >
                Explore our products
                <ArrowUpRight size={18} />
              </a>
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
              Everything we do is guided by a simple commitment to
              quality, trust, and everyday goodness.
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
                From procurement to processing, our focus remains on
                maintaining quality at every stage. We combine the
                trust of traditional dairy with modern processing
                practices.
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
                <img
                  src={MEDIA.images[2]}
                  alt="Sri Vyshnavi Foods dairy operations"
                  className="w-full h-[420px] md:h-[550px] object-cover"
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

          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs tracking-[0.3em] uppercase text-blue-200">
              A closer look
            </span>

            <h2 className="font-serif text-4xl md:text-6xl mt-5">
              Behind every
              <span className="italic text-blue-300"> promise.</span>
            </h2>

            <p className="text-white/65 leading-7 mt-6">
              Discover more about the world of Vyshnavi Diary
              through our visual stories.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {MEDIA.videos.map((video, index) => (
              <div key={video} className="group">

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

                <div className="flex items-center justify-between mt-6">
                  <div>
                    {/* <p className="text-xs uppercase tracking-[0.2em] text-blue-300">
                      Visual story 0{index + 1}
                    </p> */}

                    <h3 className="font-serif text-2xl mt-2">
                      {index === 0
                        ? "A glimpse into our world"
                        : "The goodness behind our name"}
                    </h3>
                  </div>

                  <div className="w-11 h-11 border border-white/30 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-blue-950 transition-all">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

              </div>
            ))}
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
            Experience the products and values that make Vyshnavi
            Diary a part of everyday family life.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
            <a
              href="/products"
              className="inline-flex justify-center items-center gap-3 bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Explore products
              <ArrowRight size={18} />
            </a>

            <a
              href="/contact-us"
              className="inline-flex justify-center items-center gap-3 border border-blue-600 text-blue-700 px-8 py-4 rounded-full hover:bg-blue-600 hover:text-white transition-all"
            >
              Get in touch
              <ArrowUpRight size={18} />
            </a>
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
