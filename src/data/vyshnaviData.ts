// // ============================================================
// //  VYSHNAVI DAIRY PRODUCTS — Single Source of Truth
// //  All components import images + data from HERE. No local
// //  IMAGE_MAP dictionaries anywhere else.
// // ============================================================



// import cowghee200ml1 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 1.png";
// import cowghee200ml2 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 2.png";
// import cowghee200ml3 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 3.png";
// import cowghee200ml4 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 4.png";
// import cowghee200ml5 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 5.png";
// // --------------- TYPE DEFINITIONS ---------------

// export interface ProductVariant {
//   size: string;
//   price?: number;
//   perUnit?: string;
//   discount?: string;
//   originalPrice?: number;
//   packType?: string;
//   images?: string[];
// }

// export interface ProductItem {
//   id: number;
//   name: string;
//   image: string;
//   description: string;
//   content: string;
//   variants: ProductVariant[];
//   gallery: string[];
//   tag?: "Best Seller" | "New Launch";
//   rating?: number;
//   reviews?: number;
// }

// export interface ProductCategory {
//   key: string;
//   name: string;
//   color: string;
//   accentHex: string;
//   tagline: string;
//   subtitle: string;
//   items: ProductItem[];
// }

// export interface CategoryShowcase {
//   images?: string[];
//   href?: string;
//   badge?: string;
//   eyebrow?: string;
//   title?: string;
//   description?: string;
//   ctaLabel?: string;
// }


// // --------------- CATEGORY DATA ---------------

// export const CATEGORIES: ProductCategory[] = [
//   {
//     key: "milk",
//     name: "Milk",
//     color: "bg-blue-50",
//     accentHex: "#1d4ed8",
//     tagline: "LAB-TESTED & NUTRITIOUS",
//     subtitle: " MAHA GOLD, GOLD RICH & TAAZA TONED",
//     items: [
//       {
//         id: 101,
//         name: "Mahagold Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM1.png",
//         description: "Premium full-cream",
//         content:
//           "Mahagold is our flagship full-cream milk, rich in natural fat and brimming with farm-fresh flavour. Sourced from hand-selected herds and chilled within hours of milking.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM4.png"],
//         tag: "Best Seller",
//         rating: 4.9,
//         reviews: 312,
//       },
//       // {
//       //   id: 102,
//       //   name: "Super Gold Milk",
//       //   image: PH,
//       //   description: "Superior standardised",
//       //   content:
//       //     "Standardised to consistent fat levels so every sip delivers the same creamy taste your family depends on. Perfect for tea, coffee, and everyday cooking.",
//       //   variants: [{ size: "500 ml", packType: "pouch", price: 28 }],
//       //   gallery: [],
//       //   rating: 4.8,
//       //   reviews: 198,
//       // },
//       {
//         id: 103,
//         name: "Gold Rich (Purple)",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP1.png",
//         description: "Bite-sized & wholesome",
//         content:
//           "Available in handy 125 ml and 500 ml packs, Gold Plus is ideal for on-the-go freshness without compromising on nutrition.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP4.png"],
//       },
//       // {
//       //   id: 104,
//       //   name: "Gold Milk",
//       //   image: PH,
//       //   description: "Everyday goodness",
//       //   content:
//       //     "A trusted household staple with balanced fat content and a naturally sweet flavour profile. Gold Milk is the everyday choice for millions of families.",
//       //   variants: [{ size: "500 ml", packType: "pouch", price: 25 }],
//       //   gallery: [],
//       // },
//       // {
//       //   id: 105,
//       //   name: "Standardised Milk",
//       //   image: PH,
//       //   description: "Consistent, reliable",
//       //   content:
//       //     "Standardised for uniform fat and SNF levels. Available in two pack sizes to suit both small households and larger families.",
//       //   variants: [
//       //     { size: "500 ml", packType: "pouch", price: 27 },
//       //     { size: "1000 ml", packType: "pouch", price: 53 },
//       //   ],
//       //   gallery: [],
//       // },
//       {
//         id: 106,
//         name: "Taaza Toned Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT1.png",
//         description: "Light & refreshing",
//         content:
//           "Toned for a lighter feel while retaining full nutritional value. Taaza is the go-to choice for health-conscious households who want freshness without heaviness.",
//         variants: [
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT4.png"],
//       },
//       // {
//       //   id: 107,
//       //   name: "Active Toned Milk",
//       //   image: PH,
//       //   description: "Fuel your day",
//       //   content:
//       //     "Fortified toned milk designed for active lifestyles. Lower fat, same great taste — the smart choice before or after your workout.",
//       //   variants: [{ size: "500 ml", packType: "pouch", price: 25 }],
//       //   gallery: [],
//       // },
//       {
//         id: 108,
//         name: "Double Toned Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT1.png",
//         description: "Lightest of all",
//         content:
//           "Double-toned for the lowest fat content in our milk range. Ideal for calorie-watchers and those on medically advised low-fat diets.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT4.png"],
//       },
//       {
//         id: 109,
//         name: "Chai Special Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS1.png",
//         description: "Straight from the cow",
//         content:
//           "Pure, unadulterated cow milk with its characteristic golden tinge and naturally occurring A2 proteins. Closest to what leaves the udder.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS4.png"],
//         tag: "New Launch",
//       },
//     ],
//   },

//   {
//     key: "curd",
//     name: "Curd",
//     color: "bg-green-50",
//     accentHex: "#15803d",
//     tagline: " POUCHES & BUCKETS",
//     subtitle: "HYGIENICALLY SET DAILY",
//     items: [
//       {
//         id: 201,
//         name: "2 Mini Curd Pouch",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp1.png",
//         description: "Live-culture classic",
//         content:
//           "Set fresh every morning from our own toned milk. Rich in live probiotics, it supports gut health and makes the creamiest lassi or raita.",
//         variants: [
//           // { size: "80 g", packType: "pouch", price: 10 },
//           // { size: "120 g", packType: "pouch", price: 15 },
//           // { size: "170 g", packType: "pouch", price: 20 },
//           // { size: "100 g", packType: "cup", price: 12 },
//           // { size: "450 g", packType: "pouch", price: 45 },
//           // { size: "900 g", packType: "pouch", price: 85 },
//           // { size: "1 kg", packType: "bucket", price: 95 },
//           // { size: "5 kg", packType: "bucket", price: 460 },
//           // { size: "10 kg", packType: "bucket", price: 900 },
//         ],
//         gallery: [
//           "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp1.png",
//           "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp2.png",
//           "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp3.png",
//         ],
//         tag: "Best Seller",
//         rating: 4.8,
//         reviews: 540,
//       },
//       {
//         id: 202,
//         name: "Curd Pouch",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP1.png",
//         description: "Light & tangy",
//         content:
//           "All the probiotic benefit of our classic curd, made from double-toned milk for a lighter texture and lower calorie count. Perfect for diet-conscious families.",
//         variants: [
        
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP3.png"],
//       },
//       {
//         id: 203,
//         name: "Healthy Curd boc",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC1.png",
//         description: "Thick & wholesome",
//         content:
//           "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC3.png"],
//       },
//       {
//         id: 204,
//         name: "Healthy Curd Pouch",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP1.png",
//         description: "Thick & wholesome",
//         content:
//           "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP3.png"],
//       },
//       {
//         id: 205,
//         name: "Mini Curd Pouch",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp1.png",
//         description: "Thick & wholesome",
//         content:
//           "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp3.png"],
//       },
//       {
//         id: 206,
//         name: "Nutrilicious Curd",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/NC1.png",
//         description: "Thick & wholesome",
//         content:
//           "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/NC1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/NC2.png"],
//       },
//     ],
//   },

//   {
//     key: "beverages",
//     name: "Beverages",
//     color: "bg-purple-50",
//     accentHex: "#7e22ce",
//     tagline: "REFRESHING & NATURAL",
//     subtitle: "SIPPED SINCE DAWN",
//     items: [
//       {
//         id: 301,
//         name: "Buttermilk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM1.png",
//         description: "Cooling classic",
//         content:
//           "Traditionally churned and lightly spiced, our buttermilk is the ultimate summer cooler. Packed with electrolytes and live cultures to refresh and restore.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM4.png"],
//         tag: "Best Seller",
//         rating: 4.7,
//         reviews: 280,
//       },
//       {
//         id: 302,
//         name: "Lassi",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l1.png",
//         description: "Sweet & dreamy",
//         content:
//           "Thick, cold, and sweetened with real vanilla. Our Vanilla Lassi is a dessert disguised as a drink — perfect with or after a meal.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l4.png"],
//       },
//       // {
//       //   id: 303,
//       //   name: "Mango Lassi",
//       //   image: PH,
//       //   description: "Tropical delight",
//       //   content:
//       //     "Made with Alphonso mango pulp blended into thick curd. A seasonal favourite that's available year-round thanks to our cold-chain technology.",
//       //   variants: [{ size: "200 ml", packType: "glass", price: 30 }],
//       //   gallery: [lassi1, lassi2, lassi3, lassi4],
//       //   tag: "New Launch",
//       // },
//       {
//         id: 304,
//         name: "Badam Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM2 (1).png",
//         description: "Nutty & nourishing",
//         content:
//           "Premium Badam Milk enriched with saffron and cardamom. Each bottle is a traditional recipe made modern — indulgent, yet wholesome.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM1 (1).png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM2 (1).png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM3 (1).png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM4 (1).png"],
//         tag: "Best Seller",
//         rating: 4.9,
//         reviews: 175,
//       },
//       {
//         id: 305,
//         name: "Special Badam Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM2.png",
//         description: "Everyday almond boost",
//         content:
//           "Classic almond-flavoured milk with real almond pieces. An everyday energy boost that children and adults love equally.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM4.png"],
//       },
//       {
//         id: 306,
//         name: "Chocolate Milk",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM2.png",
//         description: "Rich cocoa pleasure",
//         content:
//           "Real cocoa blended with fresh whole milk. No artificial colours, no synthetic flavours — just pure chocolate bliss in a bottle.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM4.png"],
//       },
//       // {
//       //   id: 307,
//       //   name: "Pineapple Milk",
//       //   image: PH,
//       //   description: "Tropical freshness",
//       //   content:
//       //     "A unique tropical twist — pineapple essence meets the creaminess of fresh milk. Surprising, refreshing, and unmistakably Vyshnavi.",
//       //   variants: [{ size: "200 ml", packType: "glass", price: 25 }],
//       //   gallery: [],
//       // },
//       // {
//       //   id: 308,
//       //   name: "Pista Milk",
//       //   image: PH,
//       //   description: "Luxuriously green",
//       //   content:
//       //     "Pistachio-flavoured milk with a distinctly rich and nutty character. A premium pick for those who appreciate the finer flavours of dairy.",
//       //   variants: [{ size: "200 ml", packType: "glass", price: 35 }],
//       //   gallery: [],
//       // },
//     ],
//   },

//   {
//     key: "paneer",
//     name: "Malai Paneer",
//     color: "bg-orange-50",
//     accentHex: "#c2410c",
//     tagline: "FRESH & SOFT",
//     subtitle: "PRESSED TO PERFECTION",
//     items: [
//       {
//         id: 401,
//         name: "Malai Paneer(500gms)",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m3.png",
//         description: "Velvety & rich",
//         content:
//           "Full-fat malai paneer pressed from fresh whole milk. Holds shape during cooking, soaks up masalas beautifully, and melts in the mouth. The chef's first choice.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m5.png"],
//         tag: "Best Seller",
//         rating: 4.9,
//         reviews: 412,
//       },
//       {
//         id: 402,
//         name: "Malai Paneer(1000gms)",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png",
//         description: "Guilt-free protein",
//         content:
//           "All the protein of traditional paneer, at a fraction of the fat. Made from toned milk and cold-pressed for a firm, satisfying texture.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp101.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp102.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp104.png"],
//         tag: "New Launch",
//       },
//       {
//         id: 403,
//         name: "Malai Paneer (Puffed) 200gms",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m3.png",
//         description: "Guilt-free protein",
//         content:
//           "All the protein of traditional paneer, at a fraction of the fat. Made from toned milk and cold-pressed for a firm, satisfying texture.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m5.png"],
//         tag: "New Launch",
//       },
//       {
//         id: 404,
//         name: "Malai Paneer (Puffed) 1000gms",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png",
//         description: "Guilt-free protein",
//         content:
//           "All the protein of traditional paneer, at a fraction of the fat. Made from toned milk and cold-pressed for a firm, satisfying texture.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp101.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp102.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp104.png"],
//         tag: "New Launch",
//       },
//       {
//         id: 405,
//         name: "Malai Paneer (Puffed) 500gms",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P1.png",
//         description: "Guilt-free protein",
//         content:
//           "All the protein of traditional paneer, at a fraction of the fat. Made from toned milk and cold-pressed for a firm, satisfying texture.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P5.png"],
//         tag: "New Launch",
//       },
//       {
//         id: 406,
//         name: "Malai Paneer(200gms)",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P1.png",
//         description: "Guilt-free protein",
//         content:
//           "All the protein of traditional paneer, at a fraction of the fat. Made from toned milk and cold-pressed for a firm, satisfying texture.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P5.png"],
//         tag: "New Launch",
//       },
//     ],
//   },

//   {
//     key: "butter",
//     name: "Butter",
//     color: "bg-yellow-50",
//     accentHex: "#a16207",
//     tagline: "CHURNED TO GOLD",
//     subtitle: "TRADITIONAL MAKHAN",
//     items: [
//       {
//         id: 501,
//         name: "Butter 200 g",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Butter.png",
//         description: "Table-ready gold",
//         content:
//           "Slow-churned from fresh cream. Spreads effortlessly straight from the fridge and brings a rich, grassy flavour to everything from toast to tadka.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Butter.png"],
//         tag: "Best Seller",
//         rating: 4.8,
//         reviews: 320,
//       },
//       // {
//       //   id: 502,
//       //   name: "Butter 500 g",
//       //   image: m1,
//       //   description: "Baker's favourite",
//       //   content:
//       //     "The go-to for avid bakers and professional kitchens. 500 g of the same premium churned butter in a value pack that lasts.",
//       //   variants: [{ size: "500 g", price: 290 }],
//       //   gallery: [m1],
//       // },
//     ],
//   },

//   {
//     key: "khova",
//     name: "Khova",
//     color: "bg-brown-50",
//     accentHex: "#964B00",
//     tagline: "CHURNED TO GOLD",
//     subtitle: "TRADITIONAL MAKHAN",
//     items: [
//       {
//         id: 801,
//         name: "Khova 1000 g",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k102.png",
//         description: "Table-ready gold",
//         content:
//           "Slow-churned from fresh cream. Spreads effortlessly straight from the fridge and brings a rich, grassy flavour to everything from toast to tadka.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k101.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k102.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k103.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k104.png"],
//         tag: "Best Seller",
//         rating: 4.8,
//         reviews: 320,
//       },
//       {
//         id: 802,
//         name: "Khova 500 g",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k502.png",
//         description: "Baker's favourite",
//         content:
//           "The go-to for avid bakers and professional kitchens. 500 g of the same premium churned butter in a value pack that lasts.",
//         variants: [],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k501.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k502.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k503.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k504.png"],
//       },
//     ],
//   },

//   {
//     key: "ghee",
//     name: "LAB-TESTED GHEE ",
//     color: "bg-amber-50",
//     accentHex: "#b45309",
//     tagline: "LIQUID GOLD",
//     subtitle: "BILONA CHURNED",
//     items: [
//       {
//         id: 601,
//         name: "Cow Ghee",
//         // image: cow1l_1, // default hero shot
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m1.png",
//         description: "Golden granular texture & homemade aroma • Zero palm or vegetable oil ",
//         content:
//           "Made from the milk of indigenous desi cows via the traditional bilona method. Rich in A2 beta-casein proteins, butyric acid, and a divine aroma that fills the kitchen.",
//         variants: [
//           {
//             size: "50 ml",
//             packType: "pouch/Jar",
//             price: 95,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m1.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m2.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m3.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m4.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m5.png",
//             ],
//           },
//           {
//             size: "100 ml",
//             packType: "Jar/Pouch",
//             price: 165,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun1.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun2.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun3.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun4.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun5.png",
//             ],
//           },
//           {
//             size: "200 ml",
//             packType: "Jar/Pouch",
//             price: 315,
//             images: [
//               cowghee200ml1,
//               cowghee200ml2,
//               cowghee200ml3,
//               cowghee200ml4,
//               cowghee200ml5,
//             ],
//           },
//           {
//             size: "500 ml",
//             packType: "Jar/Pouch",
//             price: 730,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m1.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m2.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m3.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m4.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m5.png",
//             ],
//           },
//           {
//             size: "1 liter",
//             packType: "Jar/Pouch",
//             price: 1380,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG103.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG101.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG102.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG104.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG105.png",
//             ],
//           },
//           {
//             size: "5 liters",
//             packType: "jar",
//             price: 6650,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG501.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG502.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG503.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG504.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG505.png",
//             ],
//           },
//         ],
//         gallery: [
          
//         ],
//         // gallery: [cow1l_1, cow1l_2, cow1l_3, cow1l_4], // legacy field, mirrors default variant
//         tag: "Best Seller",
//         rating: 4.9,
//         reviews: 876,
//       },
//       {
//         id: 602,
//         name: "Buffalo Ghee",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m1.png",
//         description: "Rich, dense & aromatic for rotis and mithai • Zero vanaspati or palm oil ",
//         content:
//           "Crafted from buffalo cream, this ghee has a higher fat content and a deeply rich, nutty aroma. Ideal for festive cooking and traditional sweets.",
//         variants: [
//           {
//             size: "200 ml",
//             packType: "Jar/Pouch",
//             price: 285,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m1.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m2.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m3.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m4.png",
//             ],
//           },
//           {
//             size: "500 ml",
//             packType: "Jar/Pouch",
//             price: 660,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m2.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m1.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m3.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m4.png",
//             ],
//           },
//           {
//             size: "1 liter",
//             packType: "Jar/Pouch",
//             price: 1230,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG102.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG101.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG103.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG104.png",
//             ],
//           },
//           {
//             size: "5 liters",
//             packType: "jar",
//             price: 5900,
//             images: [
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG501.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG502.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG503.png",
//               "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG504.png",
//             ],
//           },
//         ],
//         gallery: [],
//         // gallery: [buf1l_1, buf1l_2, buf1l_3, buf1l_4],
//       },

//     ],
//   },

//   {
//     key: "sweets",
//     name: "Sweets Boxes",
//     color: "bg-pink-50",
//     accentHex: "#be185d",
//     tagline: "HANDCRAFTED MITHAIS",
//     subtitle: "MADE WITH LOVE",
//     items: [
//       {
//         id: 701,
//         name: "Sweet Box 300gm",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/sweet3m1.png",
//         description: "Slow-simmered silk",
//         content:
//           "Rich condensed milk dessert simmered for hours with saffron, cardamom, and crushed nuts. A festive classic, made fresh every batch — never from concentrate.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/sweet3m1.png"],
//         tag: "Best Seller",
//         rating: 4.9,
//         reviews: 203,
//       },
//       // {
//       //   id: 702,
//       //   name: "Khova",
//       //   image: PH,
//       //   description: "Mawa magic",
//       //   content:
//       //     "Pure evaporated milk solids, traditionally called mawa. The building block of Indian sweets — used in halwa, barfis, and gulab jamun. Fresh, never frozen.",
//       //   variants: [
          
//       //   ],
//       //   gallery: [],
//       // },
//       {
//         id: 703,
//         name: "Sweet Box 1000gm",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Sweet101.png",
//         description: "Melt-in-mouth rounds",
//         content:
//           "Soft, cardamom-scented milk pedas made from fresh khova. Each piece is hand-shaped and lightly dusted with pistachio for a celebratory finish.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Sweet101.png"],
//       },
//       // {
//       //   id: 704,
//       //   name: "Ajmeri Kalakand",
//       //   image: PH,
//       //   description: "Grainy & indulgent",
//       //   content:
//       //     "The iconic Ajmeri-style kalakand with a distinctive coarse-grained texture. Made from fresh chhena and cooked down with sugar and rose water until perfectly set.",
//       //   variants: [
//       //     { size: "250 g", price: 200 },
//       //     { size: "500 g", price: 380 },
//       //   ],
//       //   gallery: [],
//       //   tag: "New Launch",
//       // },
//     ],
//   },

//   {
//     key: "water",
//     name: "Water Bottle",
//     color: "bg-pink-50",
//     accentHex: "#be185d",
//     tagline: "HANDCRAFTED MITHAIS",
//     subtitle: "MADE WITH LOVE",
//     items: [
//       {
//         id: 901,
//         name: "Water Botle 300ml",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water3m1.png",
//         description: "Slow-simmered silk",
//         content:
//           "Rich condensed milk dessert simmered for hours with saffron, cardamom, and crushed nuts. A festive classic, made fresh every batch — never from concentrate.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water3m1.png"],
//         tag: "Best Seller",
//         rating: 4.9,
//         reviews: 203,
//       },
//       {
//         id: 902,
//         name: "Water Bottle 500ml",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Water5m1.png",
//         description: "Mawa magic",
//         content:
//           "Pure evaporated milk solids, traditionally called mawa. The building block of Indian sweets — used in halwa, barfis, and gulab jamun. Fresh, never frozen.",
//         variants: [
//           // { size: "200 g", price: 120 },
//           // { size: "500 g", price: 280 },
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Water5m1.png"],
//       },
//       {
//         id: 903,
//         name: "Water Bottle 1liter",
//         image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water101.png",
//         description: "Melt-in-mouth rounds",
//         content:
//           "Soft, cardamom-scented milk pedas made from fresh khova. Each piece is hand-shaped and lightly dusted with pistachio for a celebratory finish.",
//         variants: [
          
//         ],
//         gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water101.png"],
//       },
//     ],
//   },
// ];

// // --------------- LOOKUP HELPERS ---------------

// export const getCategoryByKey = (key: string): ProductCategory | undefined =>
//   CATEGORIES.find((c) => c.key === key);

// export const getAllProducts = (): ProductItem[] =>
//   CATEGORIES.flatMap((c) => c.items);

// export const getProductById = (id: number): ProductItem | undefined =>
//   getAllProducts().find((p) => p.id === id);

// export const CATEGORY_KEYS = CATEGORIES.map((c) => c.key);

// export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
//   CATEGORIES.map((c) => [c.key, c.name]),
// );


// ============================================================
//  VYSHNAVI DAIRY PRODUCTS — Single Source of Truth
//  All components import images + data from HERE. No local
//  IMAGE_MAP dictionaries anywhere else.
// ============================================================



import cowghee200ml1 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 1.png";
import cowghee200ml2 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 2.png";
import cowghee200ml3 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 3.png";
import cowghee200ml4 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 4.png";
import cowghee200ml5 from "../assets/Cow ghee/Cow ghee/200 ml/Copy of 5.png";
// --------------- TYPE DEFINITIONS ---------------

export interface ProductVariant {
  size: string;
  price?: number;
  perUnit?: string;
  discount?: string;
  originalPrice?: number;
  packType?: string;
  images?: string[];
}

export interface NutritionEntry {
  label: string;   // e.g. "Fat", "SNF", "Vitamins"
  value: string;   // e.g. "6.5%", "8.5%", "A, D, E, K, K2"
}

export interface ProductIngredients {
  main: string[];          // primary ingredients list
  freeFrom?: string[];     // "free from" claims (preservatives, palm oil, etc.)
}

export interface ProductStorage {
  temp?: string;           // e.g. "Store below 4°C"
  shelfLife?: string;      // e.g. "Consume within 5 days of opening"
  serving?: string;        // serving suggestion
  note?: string;           // any extra note (granularity, winter texture, etc.)
}

export interface ProductItem {
  id: number;
  name: string;
  image: string;
  description: string;
  content: string;
  variants: ProductVariant[];
  gallery: string[];
  tag?: "Best Seller" | "New Launch";
  rating?: number;
  reviews?: number;
  nutrition?: NutritionEntry[];        // confirmed values only — empty = show qualitative block
  qualitativeNutrition?: string[];     // bullet lines shown when nutrition[] is empty or alongside it
  ingredients?: ProductIngredients;
  storage?: ProductStorage;
}

export interface CategoryShowcase {
  badge?: string;        // e.g. "5 VARIANTS", "NEW RANGE", "FROM ₹95"
  eyebrow?: string;      // small line above the title
  title?: string;        // card heading
  description?: string;  // line under the heading
  ctaLabel?: string;     // button text
  href?: string;         // override the default route
  images?: string[];     // override the cycling images
}

export interface ProductCategory {
  key: string;
  name: string;
  color: string;
  accentHex: string;
  tagline: string;
  subtitle: string;
  items: ProductItem[];
  showcase?: CategoryShowcase;
}


// --------------- CATEGORY DATA ---------------

export const CATEGORIES: ProductCategory[] = [
  {
    key: "milk",
    name: "Milk",
    color: "bg-blue-50",
    accentHex: "#1d4ed8",
    tagline: "LAB-TESTED & NUTRITIOUS",
    subtitle: " MAHA GOLD, GOLD RICH & TAAZA TONED",
    showcase: {
      badge: "5 VARIANTS",
      eyebrow: "LAB-TESTED & NUTRITIOUS",
      title: "Milk",
      description: "Maha Gold, Gold Rich & Taaza Toned",
      ctaLabel: "Explore Milk",
    },
    items: [
      {
        id: 101,
        name: "Mahagold Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM1.png",
        description: "Premium full-cream",
        content:
          "Mahagold is our flagship full-cream milk — 6.5% fat, lab-tested every batch. Rich in protein, calcium, and vitamins. Sourced through verified procurement centers and chilled below 4°C within hours of collection.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MGM4.png"],
        tag: "Best Seller",
        rating: 4.9,
        reviews: 312,
        nutrition: [
          { label: "Fat", value: "6.5%" },
        ],
        qualitativeNutrition: [
          "Good source of protein and calcium",
          "Contains essential vitamins",
          "Zero adulteration — lab-tested every batch",
        ],
        ingredients: {
          main: ["Fresh cow's milk"],
          freeFrom: ["No preservatives", "No added water", "No vegetable fat or palm oil"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Ideal for drinking, tea, coffee, and curd setting",
        },
      },
      // {
      //   id: 102,
      //   name: "Super Gold Milk",
      //   image: PH,
      //   description: "Superior standardised",
      //   content:
      //     "Standardised to consistent fat levels so every sip delivers the same creamy taste your family depends on. Perfect for tea, coffee, and everyday cooking.",
      //   variants: [{ size: "500 ml", packType: "pouch", price: 28 }],
      //   gallery: [],
      //   rating: 4.8,
      //   reviews: 198,
      // },
      {
        id: 103,
        name: "Gold Rich (Purple)",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP1.png",
        description: "Consistent creaminess daily",
        content:
          "Available in convenient everyday packs, Gold Rich delivers consistent creaminess and full nutrition for tea, curd setting, and daily family use.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/GRP4.png"],
        nutrition: [
          { label: "Fat", value: "4.5%" },
        ],
        qualitativeNutrition: [
          "Retains essential nutrients and natural enzymes",
          "Supports protein intake for daily family meals",
          "Zero adulteration — lab-tested every batch",
        ],
        ingredients: {
          main: ["Standardised cow's milk"],
          freeFrom: ["No preservatives", "No added water", "No vegetable fat or palm oil"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Ideal for tea, coffee, curd setting, and daily cooking",
        },
      },
      // {
      //   id: 104,
      //   name: "Gold Milk",
      //   image: PH,
      //   description: "Everyday goodness",
      //   content:
      //     "A trusted household staple with balanced fat content and a naturally sweet flavour profile. Gold Milk is the everyday choice for millions of families.",
      //   variants: [{ size: "500 ml", packType: "pouch", price: 25 }],
      //   gallery: [],
      // },
      // {
      //   id: 105,
      //   name: "Standardised Milk",
      //   image: PH,
      //   description: "Consistent, reliable",
      //   content:
      //     "Standardised for uniform fat and SNF levels. Available in two pack sizes to suit both small households and larger families.",
      //   variants: [
      //     { size: "500 ml", packType: "pouch", price: 27 },
      //     { size: "1000 ml", packType: "pouch", price: 53 },
      //   ],
      //   gallery: [],
      // },
      {
        id: 106,
        name: "Taaza Toned Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT1.png",
        description: "Light & refreshing",
        content:
          "Toned for a lighter feel while retaining full nutritional value. Taaza is the go-to choice for health-conscious households who want freshness without heaviness.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/TT4.png"],
        nutrition: [
          { label: "Fat", value: "~3%" },
        ],
        qualitativeNutrition: [
          "Rich in protein, calcium, essential vitamins and minerals",
          "Lower in calories — suitable for weight-conscious diets",
          "Zero adulteration — lab-tested every batch",
        ],
        ingredients: {
          main: ["Toned cow's milk"],
          freeFrom: ["No preservatives", "No added water", "No vegetable fat or palm oil"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Ideal for drinking, tea, and low-calorie cooking",
        },
      },
      // {
      //   id: 107,
      //   name: "Active Toned Milk",
      //   image: PH,
      //   description: "Fuel your day",
      //   content:
      //     "Fortified toned milk designed for active lifestyles. Lower fat, same great taste — the smart choice before or after your workout.",
      //   variants: [{ size: "500 ml", packType: "pouch", price: 25 }],
      //   gallery: [],
      // },
      {
        id: 108,
        name: "Double Toned Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT1.png",
        description: "Lightest of all",
        content:
          "Double-toned for the lowest fat content in our milk range. Retains essential milk solids, calcium, protein, and Vitamins A, D, and B-complex. Ideal for calorie-watchers and those on medically advised low-fat diets.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/DT4.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Low / reduced fat — lightest in our milk range",
          "Retains calcium, high-quality protein (with essential amino acids)",
          "Contains Vitamins A, D, and B-complex",
          "Zero adulteration — lab-tested every batch",
        ],
        ingredients: {
          main: ["Double toned cow's milk"],
          freeFrom: ["No preservatives", "No added water", "No vegetable fat or palm oil"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Recommended for low-fat diets, weight management, and medically advised low-calorie intake",
        },
      },
      {
        id: 109,
        name: "Chai Special Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS1.png",
        description: "Rich & thick for strong chai",
        content:
          "Rich, thick, lab-tested milk specially standardised for strong, creamy tea and coffee. 5.5% fat and 8.5% SNF for high cup yield without splitting — zero adulterants or preservatives.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CS4.png"],
        tag: "New Launch",
        nutrition: [
          { label: "Fat", value: "5.5%" },
          { label: "SNF", value: "8.5%" },
        ],
        qualitativeNutrition: [
          "High cup yield — does not split in hot tea or coffee",
          "Zero adulterants and zero preservatives",
          "Lab-tested every batch in our ISO 22000:2018 plant",
        ],
        ingredients: {
          main: ["Standardised full-cream cow's milk"],
          freeFrom: ["No preservatives", "No added water", "No vegetable fat or palm oil"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best suited for strong tea and coffee — use in place of regular milk for a creamier cup",
        },
      },
    ],
  },

  {
    key: "curd",
    name: "Curd",
    color: "bg-green-50",
    accentHex: "#15803d",
    tagline: "CREAMY & PROBIOTIC",
    subtitle: "SET FRESH DAILY",
    showcase: {
      badge: "POUCHES & BUCKETS ",
      eyebrow: "THICK & CREAMY",
      title: "Curd",
      description: "HYGIENICALLY SET DAILY",
      ctaLabel: "Shop Curd",
    },
    items: [
      {
        id: 201,
        name: "Mini Curd Pouch",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp1.png",
        description: "Twin-pack probiotic pouch",
        content:
          "Set fresh every morning from our own toned milk. Rich in live probiotics, it supports gut health and makes the creamiest lassi or raita. Sold as a convenient twin pouch pack.",
        variants: [],
        gallery: [
          "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp1.png",
          "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp2.png",
          "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/2mcp3.png",
        ],
        tag: "Best Seller",
        rating: 4.8,
        reviews: 540,
        nutrition: [],
        qualitativeNutrition: [
          "Rich in live probiotic cultures — aids digestion and gut health",
          "Good source of protein and calcium",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Toned cow's milk", "Live curd culture"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Use for raita, lassi, or as a standalone probiotic snack.",
        },
      },
      {
        id: 202,
        name: "Curd Pouch",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP1.png",
        description: "Light & tangy",
        content:
          "All the probiotic benefit of our classic curd, made from double-toned milk for a lighter texture and lower calorie count. Perfect for diet-conscious families.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CP3.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Made from toned milk — creamy texture, balanced fat",
          "High-quality protein and calcium for bone health",
          "Live probiotic cultures from specially selected curd — gut health and immunity",
          "Natural enzymes preserved through gentle pasteurisation",
          "No preservatives or unwanted additives",
        ],
        ingredients: {
          main: ["Toned cow's milk", "Live curd culture"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Use for raita, lassi, or as a standalone probiotic snack.",
        },
      },
      {
        id: 203,
        name: "Healthy Curd Bucket",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC1.png",
        description: "Thick & wholesome bucket",
        content:
          "Set from standardised milk for a consistently rich texture. Packed in a resealable bucket format — a reliable staple for large families, daily cooking, and raita.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HC3.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Made from double toned milk — heart-friendly, supports cholesterol regulation",
          "Excellent source of protein and calcium — bone strength and muscle development",
          "Live probiotic cultures — digestion, metabolism, gut microbiome",
          "Reduced lactose through fermentation — easier to digest",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Double toned cow's milk", "Live curd culture"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 3 days of opening",
          serving: "Use for raita, lassi, gravies, or as a probiotic side dish.",
        },
      },
      {
        id: 204,
        name: "Healthy Curd Pouch",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP1.png",
        description: "Thick & wholesome",
        content:
          "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/HCP3.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Made from toned milk — creamy, balanced fat for a healthy lifestyle",
          "High-quality protein and calcium — bone health and physical wellbeing",
          "Live probiotic cultures — digestion, gut flora, immunity",
          "Natural enzymes preserved through gentle pasteurisation",
          "No preservatives or unwanted additives",
        ],
        ingredients: {
          main: ["Toned cow's milk", "Live curd culture"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Use for raita, lassi, or as a standalone probiotic snack.",
        },
      },
      {
        id: 205,
        name: "Mini Curd Pouch",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp1.png",
        description: "Thick & wholesome",
        content:
          "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mcp3.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Rich in live probiotic cultures — gut health and digestion",
          "Good source of protein and calcium",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Standardised cow's milk", "Live curd culture"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled.",
        },
      },
      {
        id: 206,
        name: "Nutrilicious Curd",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/NC1.png",
        description: "Thick & wholesome",
        content:
          "Set from standardised milk for a consistently rich texture. A reliable staple for everyday meals — thick enough to cut with a spoon.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/NC1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/NC2.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Rich in live probiotic cultures — gut health and digestion",
          "Good source of protein and calcium",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Standardised cow's milk", "Live curd culture"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled.",
        },
      },
    ],
  },

  {
    key: "beverages",
    name: "Beverages",
    color: "bg-purple-50",
    accentHex: "#7e22ce",
    tagline: "REFRESHING & NATURAL",
    subtitle: "SIPPED SINCE DAWN",
    showcase: {
      badge: "COOL & ENERGISING",
      eyebrow: "GREAT TASTE",
      title: "Beverages",
      description: "BADAM MILK, LASSI & BUTTERMILK",
      ctaLabel: "Shop Beverages",
    },
    items: [
      {
        id: 301,
        name: "Buttermilk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM1.png",
        description: "Cooling classic",
        content:
          "Traditionally churned and lightly spiced, our buttermilk is the ultimate summer cooler. Low in fat and calories — packed with electrolytes, live cultures, and ginger and green chilli extracts to aid digestion.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM4.png"],
        tag: "Best Seller",
        rating: 4.7,
        reviews: 280,
        nutrition: [],
        qualitativeNutrition: [
          "Low in fat and calories — supports weight management",
          "Rich in electrolytes and minerals — replenishes hydration",
          "Live probiotic cultures — gut health, digestion, immunity",
          "Lactic acid — nourishes skin and promotes natural glow",
          "Infused with ginger and green chilli extracts — aids digestion, prevents bloating",
        ],
        ingredients: {
          main: ["Fresh churned curd (from cow's milk)", "Water", "Ginger extract", "Green chilli extract", "Salt", "Spices"],
          freeFrom: ["No preservatives", "No artificial flavours"],
        },
        storage: {
          temp: "Store at 4°C",
          shelfLife: "Consume within 5 days of opening",
          serving: "Best served chilled. Shake well before use.",
        },
      },
      {
        id: 302,
        name: "Lassi",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l1.png",
        description: "Thick & chilled sweet lassi",
        content:
          "Thick, chilled sweet lassi made from fresh probiotic curd. Homogenised and pasteurised to maintain texture, freshness, and probiotic value. No artificial flavours, no preservatives.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/l4.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Loaded with calcium — bone health",
          "Good source of protein — nutritional support",
          "Live probiotics from naturally fermented curd — gut health and digestion",
          "Touch of sugar and natural vanilla — quick energy and instant hydration",
          "Homogenised and pasteurised — consistent texture and freshness retained",
        ],
        ingredients: {
          main: ["Churned curd (from cow's milk)", "Fresh milk", "Sugar", "Natural vanilla flavour"],
          freeFrom: ["No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Available in 180 ml polypack and 200 ml glass bottle.",
        },
      },
      // {
      //   id: 303,
      //   name: "Mango Lassi",
      //   image: PH,
      //   description: "Tropical delight",
      //   content:
      //     "Made with Alphonso mango pulp blended into thick curd. A seasonal favourite that's available year-round thanks to our cold-chain technology.",
      //   variants: [{ size: "200 ml", packType: "glass", price: 30 }],
      //   gallery: [lassi1, lassi2, lassi3, lassi4],
      //   tag: "New Launch",
      // },
      {
        id: 304,
        name: "Badam Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM2 (1).png",
        description: "Nutty & nourishing",
        content:
          "Premium Badam Milk made from Vyshnavi Double Toned Milk, enriched with natural identical almond, saffron, and cardamom flavours. A nourishing, low-fat beverage with natural sweetness.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM1 (1).png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM2 (1).png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM3 (1).png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BM4 (1).png"],
        tag: "Best Seller",
        rating: 4.9,
        reviews: 175,
        nutrition: [],
        qualitativeNutrition: [
          "Made on a Vyshnavi Double Toned Milk base — low in fat",
          "Natural identical almond, saffron, and cardamom flavours",
          "Nourishing and nutritious — no artificial additives",
        ],
        ingredients: {
          main: ["Vyshnavi Double Toned Milk", "Sugar", "Food-grade natural identical almond flavour", "Food-grade natural identical saffron flavour", "Food-grade natural identical cardamom flavour", "Food-grade colour"],
          freeFrom: ["No artificial preservatives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Available in 200 ml glass bottle.",
        },
      },
      {
        id: 305,
        name: "Special Badam Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM2.png",
        description: "Everyday almond boost",
        content:
          "Classic almond-flavoured milk made from Vyshnavi Double Toned Milk. Food-grade natural identical flavours and colours. An everyday nourishing energy boost that children and adults love equally.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/SBM4.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Made on a Vyshnavi Double Toned Milk base — low in fat",
          "Natural identical almond flavour and colour",
          "Nourishing — no artificial additives",
        ],
        ingredients: {
          main: ["Vyshnavi Double Toned Milk", "Sugar", "Food-grade natural identical almond flavour", "Food-grade colour"],
          freeFrom: ["No artificial preservatives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Available in 200 ml glass bottle.",
        },
      },
      {
        id: 306,
        name: "Chocolate Milk",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM2.png",
        description: "Rich cocoa pleasure",
        content:
          "Made from Vyshnavi Double Toned Milk with food-grade natural identical chocolate flavours and colours. A nutritious alternative to regular soft drinks — no artificial additives or preservatives.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CM4.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Made on a Vyshnavi Double Toned Milk base — low in fat",
          "Natural identical chocolate flavour and colour",
          "Nutritious alternative to carbonated soft drinks",
          "No artificial additives or preservatives",
        ],
        ingredients: {
          main: ["Vyshnavi Double Toned Milk", "Sugar", "Food-grade natural identical chocolate flavour", "Food-grade colour"],
          freeFrom: ["No artificial preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store below 4°C",
          shelfLife: "Consume within 2 days of opening",
          serving: "Best served chilled. Available in 200 ml glass bottle.",
        },
      },
      // {
      //   id: 307,
      //   name: "Pineapple Milk",
      //   image: PH,
      //   description: "Tropical freshness",
      //   content:
      //     "A unique tropical twist — pineapple essence meets the creaminess of fresh milk. Surprising, refreshing, and unmistakably Vyshnavi.",
      //   variants: [{ size: "200 ml", packType: "glass", price: 25 }],
      //   gallery: [],
      // },
      // {
      //   id: 308,
      //   name: "Pista Milk",
      //   image: PH,
      //   description: "Luxuriously green",
      //   content:
      //     "Pistachio-flavoured milk with a distinctly rich and nutty character. A premium pick for those who appreciate the finer flavours of dairy.",
      //   variants: [{ size: "200 ml", packType: "glass", price: 35 }],
      //   gallery: [],
      // },
    ],
  },

  {
    key: "paneer",
    name: "Malai Paneer",
    color: "bg-orange-50",
    accentHex: "#c2410c",
    tagline: "FRESH & SOFT",
    subtitle: "PRESSED TO PERFECTION",
    showcase: {
      badge: "REAL MILK PROTEIN",
      eyebrow: "NO ANALOGUE / NO VEGETABLE FAT",
      title: "Malai Paneer",
      description: "SOFT & FRESH",
      ctaLabel: "Shop Paneer",
    },
    items: [
      {
        id: 401,
        name: "Malai Paneer(500gms)",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m3.png",
        description: "Velvety & rich",
        content:
          "Full-fat malai paneer pressed from fresh whole milk. Holds shape during cooking, soaks up masalas beautifully, and melts in the mouth. 100% real milk — never palm-oil analogue or vegetable-fat substitutes.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp5m5.png"],
        tag: "Best Seller",
        rating: 4.9,
        reviews: 412,
        nutrition: [],
        qualitativeNutrition: [
          "High-quality protein and essential amino acids — muscle growth and tissue repair",
          "Rich in calcium and phosphorus — strong bones and teeth",
          "Contains zinc and selenium — immune defence",
          "CLA (conjugated linoleic acid) — supports healthy fat management",
          "Low in carbohydrates",
          "Probiotics and healthy enzymes — digestion support",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Full-fat cow's milk", "Food-grade acidulant (citric acid or lactic acid)"],
          freeFrom: ["No preservatives", "No artificial additives", "No vegetable fat or palm oil analogue"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ideal for paneer butter masala, tikka, bhurji, and grilling. Holds shape in gravies.",
          note: "Vacuum-packed for freshness. Do not freeze.",
        },
      },
      {
        id: 402,
        name: "Malai Paneer(1000gms)",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png",
        description: "Rich 1 kg block for caterers",
        content:
          "Soft, rich Malai Paneer made strictly from 100% real milk — never palm-oil analogue or vegetable-fat substitutes. Holds shape perfectly in gravies and tikkas.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp101.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp102.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp104.png"],
        tag: "New Launch",
        nutrition: [],
        qualitativeNutrition: [
          "High-quality protein and essential amino acids — muscle growth and tissue repair",
          "Rich in calcium and phosphorus — strong bones and teeth",
          "CLA — supports healthy fat management; low carbohydrates",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Full-fat cow's milk", "Food-grade acidulant (citric acid or lactic acid)"],
          freeFrom: ["No preservatives", "No artificial additives", "No vegetable fat or palm oil analogue"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ideal for bulk cooking, caterers, and restaurant use.",
          note: "Vacuum-packed for freshness. Do not freeze.",
        },
      },
      {
        id: 403,
        name: "Malai Paneer (Puffed) 200gms",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m3.png",
        description: "Soft puffed cubes — 200 g",
        content:
          "Soft, rich Malai Paneer made strictly from 100% real milk — never palm-oil analogue or vegetable-fat substitutes. Holds shape perfectly in gravies and tikkas.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp2m5.png"],
        tag: "New Launch",
        nutrition: [],
        qualitativeNutrition: [
          "High-quality protein and essential amino acids",
          "Rich in calcium and phosphorus — strong bones and teeth",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Full-fat cow's milk", "Food-grade acidulant"],
          freeFrom: ["No preservatives", "No artificial additives", "No vegetable fat or palm oil analogue"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ready-to-use puffed cubes — ideal for quick curries, stir-fries, and snacking.",
          note: "Vacuum-packed for freshness. Do not freeze.",
        },
      },
      {
        id: 404,
        name: "Malai Paneer (Puffed) 1000gms",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png",
        description: "Puffed 1 kg — caterer pack",
        content:
          "Soft, rich Malai Paneer made strictly from 100% real milk — never palm-oil analogue or vegetable-fat substitutes. Holds shape perfectly in gravies and tikkas.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp101.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp102.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp103.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp104.png"],
        tag: "New Launch",
        nutrition: [],
        qualitativeNutrition: [
          "High-quality protein and essential amino acids",
          "Rich in calcium and phosphorus — strong bones and teeth",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Full-fat cow's milk", "Food-grade acidulant"],
          freeFrom: ["No preservatives", "No artificial additives", "No vegetable fat or palm oil analogue"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "1 kg bulk pack — ideal for caterers, restaurants, and large family events.",
          note: "Vacuum-packed for freshness. Do not freeze.",
        },
      },
      {
        id: 405,
        name: "Malai Paneer (Puffed) 500gms",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P1.png",
        description: "Puffed cubes — 500 g",
        content:
          "Soft, rich Malai Paneer made strictly from 100% real milk — never palm-oil analogue or vegetable-fat substitutes. Holds shape perfectly in gravies and tikkas.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/mp500P5.png"],
        tag: "New Launch",
        nutrition: [],
        qualitativeNutrition: [
          "High-quality protein and essential amino acids",
          "Rich in calcium and phosphorus",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Full-fat cow's milk", "Food-grade acidulant"],
          freeFrom: ["No preservatives", "No artificial additives", "No vegetable fat or palm oil analogue"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ready-to-use puffed cubes — ideal for quick curries and snacking.",
          note: "Vacuum-packed for freshness. Do not freeze.",
        },
      },
      {
        id: 406,
        name: "Malai Paneer(200gms)",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P1.png",
        description: "Everyday 200 g pack",
        content:
          "Soft, rich Malai Paneer made strictly from 100% real milk — never palm-oil analogue or vegetable-fat substitutes. Holds shape perfectly in gravies and tikkas.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P1.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P2.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P3.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P4.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/MP200P5.png"],
        tag: "New Launch",
        nutrition: [],
        qualitativeNutrition: [
          "High-quality protein and essential amino acids",
          "Rich in calcium and phosphorus",
          "No preservatives or artificial additives",
        ],
        ingredients: {
          main: ["Full-fat cow's milk", "Food-grade acidulant"],
          freeFrom: ["No preservatives", "No artificial additives", "No vegetable fat or palm oil analogue"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Perfect for everyday paneer dishes for 2–3 people.",
          note: "Vacuum-packed for freshness. Do not freeze.",
        },
      },
    ],
  },

  {
    key: "butter",
    name: "Butter",
    color: "bg-yellow-50",
    accentHex: "#a16207",
    tagline: "CHURNED TO GOLD",
    subtitle: "TRADITIONAL MAKHAN",
    showcase: {
      badge: "100% REAL MILK FAT • ZERO VEGETABLE OIL",
      eyebrow: "NO ANALOGUE / NO VEGETABLE FAT",
      title: "Butter",
      description: "SOFT & FRESH",
      ctaLabel: "Shop Butter",
    },
    items: [
      {
        id: 501,
        name: "Butter 200 g",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Butter.png",
        description: "Table-ready gold",
        content:
          "Slow-churned from fresh cream. Spreads effortlessly straight from the fridge and brings a rich flavour to everything from toast to tadka. Available in salted and unsalted varieties.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Butter.png"],
        tag: "Best Seller",
        rating: 4.8,
        reviews: 320,
        nutrition: [],
        qualitativeNutrition: [
          "Rich in healthy fats and essential fatty acids — quick and sustained energy",
          "Vitamins A, D, E, K, and K2 — immunity and bone health",
          "Calcium — strong bones and teeth",
          "Butyrate — promotes gut health and digestion",
          "Natural antioxidants — boosts immunity",
          "Zero protein and zero carbohydrates (pure butterfat)",
        ],
        ingredients: {
          main: ["Pasteurised cream (from cow's milk)"],
          freeFrom: ["No vegetable fat", "No palm oil", "No artificial preservatives"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Use straight from the fridge for spreading, or at room temperature for baking and cooking.",
          note: "Salted variety: contains a precise amount of added salt for flavour and freshness.",
        },
      },
      // {
      //   id: 502,
      //   name: "Butter 500 g",
      //   image: m1,
      //   description: "Baker's favourite",
      //   content:
      //     "The go-to for avid bakers and professional kitchens. 500 g of the same premium churned butter in a value pack that lasts.",
      //   variants: [{ size: "500 g", price: 290 }],
      //   gallery: [m1],
      // },
    ],
  },

  {
    key: "khova",
    name: "Khova",
    color: "bg-brown-50",
    accentHex: "#964B00",
    tagline: "PURE MILK SOLIDS",
    subtitle: "RICH & GRANULAR",
    showcase: {
      badge: "TRADITIONAL TASTE",
      eyebrow: "MADE WITH VYSHNAVI GHEE",
      title: "Khova",
      description: "PURE KHOVA",
      ctaLabel: "Shop Khova",
    },
    items: [
      {
        id: 801,
        name: "Khova 1000 g",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k102.png",
        description: "Pure milk solids — 1 kg",
        content:
          "Pure milk khova reduced from lab-tested fresh milk with zero starch, maida, or palm oil. Rich, granular, and ideal for making sweets, barfis, and halwa at home.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k101.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k102.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k103.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k104.png"],
        tag: "Best Seller",
        rating: 4.8,
        reviews: 320,
        nutrition: [],
        qualitativeNutrition: [
          "High in protein — muscle growth, repair, metabolism, and child development",
          "Rich in calcium — bone health and strength",
          "Vitamins A, D, and B-complex — immunity and overall health",
          "Antioxidants — skin and hair health",
          "Lactose and probiotics — aids digestion and gut health",
          "No additives, artificial flavours, or preservatives",
        ],
        ingredients: {
          main: ["Full-fat fresh cow's milk (reduced to milk solids)"],
          freeFrom: ["No starch", "No maida", "No palm oil", "No additives", "No artificial flavours", "No preservatives"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Use as the base for barfi, gulab jamun, halwa, peda, and other traditional Indian sweets.",
        },
      },
      {
        id: 802,
        name: "Khova 500 g",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k502.png",
        description: "Pure milk solids — 500 g",
        content:
          "Pure milk khova reduced from lab-tested fresh milk with zero starch, maida, or palm oil. Rich, granular, and ideal for making sweets, barfis, and halwa at home.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k501.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k502.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k503.png", "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/k504.png"],
        nutrition: [],
        qualitativeNutrition: [
          "High in protein — muscle growth and repair",
          "Rich in calcium — bone health",
          "Vitamins A, D, and B-complex — immunity",
          "No additives, artificial flavours, or preservatives",
        ],
        ingredients: {
          main: ["Full-fat fresh cow's milk (reduced to milk solids)"],
          freeFrom: ["No starch", "No maida", "No palm oil", "No additives", "No artificial flavours", "No preservatives"],
        },
        storage: {
          temp: "Refrigerate below 4°C",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Use as the base for barfi, gulab jamun, halwa, peda, and other traditional Indian sweets.",
        },
      },
    ],
  },

  {
    key: "ghee",
    name: "LAB-TESTED GHEE ",
    color: "bg-amber-50",
    accentHex: "#b45309",
    tagline: "LIQUID GOLD",
    subtitle: "100% PURE MILK FAT • ZERO PALM OIL",
    showcase: {
      badge: "ALL SIZES",
      eyebrow: "ZERO PALM OIL",
      title: "Ghee",
      description: "GRANULAR AROMA & TASTE",
      ctaLabel: "Shop Ghee",
    },
    items: [
      {
        id: 601,
        name: "Cow Ghee",
        // image: cow1l_1, // default hero shot
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m1.png",
        description: "Golden granular texture & homemade aroma • Zero palm or vegetable oil ",
        content:
          "Pure, granular cow ghee made from 100% fresh milk fat in our ISO 22000:2018 automated plant. Lab-tested for zero palm oil and zero vanaspati at honest family prices. The natural granular texture and golden colour are signs of genuine purity — not additives.",
        variants: [
          {
            size: "50 ml Jar",
            price: 60,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m1.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m2.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m3.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m4.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG5m5.png",
            ],
          },
          {
            size: "100 ml Jar",
            price: 100,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun1.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun2.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun3.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun4.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CGHun5.png",
            ],
          },
          {
            size: "200 ml Jar",
            price: 185,
            images: [
              cowghee200ml1,
              cowghee200ml2,
              cowghee200ml3,
              cowghee200ml4,
              cowghee200ml5,
            ],
          },
          {
            size: "500 ml Jar",
            price: 435,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m1.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m2.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m3.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m4.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG500m5.png",
            ],
          },
          {
            size: "1000 ml Jar",
            price: 850,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG103.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG101.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG102.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG104.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG105.png",
            ],
          },
          {
            size: "5 L Jar",
            price: 3800,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG501.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG502.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG503.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG504.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/CG505.png",
            ],
          },
          { size: "10 ml Sachet", price: 10 },
          { size: "500 ml Pouch", price: 405 },
          { size: "1000 ml Pouch", price: 820 },
        ],
        gallery: [
          
        ],
        // gallery: [cow1l_1, cow1l_2, cow1l_3, cow1l_4], // legacy field, mirrors default variant
        tag: "Best Seller",
        rating: 4.9,
        reviews: 876,
        nutrition: [],
        qualitativeNutrition: [
          "Rich source of healthy fats — sustained energy and fat metabolism",
          "Butyric acid — nourishes gut-friendly bacteria and aids digestion",
          "Omega-3 fatty acids — cognitive function, memory, and mental clarity",
          "Vitamins A, D, E, K, and K2 — immunity, bone strength, calcium absorption",
          "Natural antioxidants — enhances immune function",
          "Zero protein, zero carbohydrates (pure milk fat)",
          "Natural granular texture in cooler months is a sign of purity — not a defect",
        ],
        ingredients: {
          main: ["100% pure cow's milk fat"],
          freeFrom: ["No palm oil", "No vanaspati", "No vegetable fat", "No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store in a cool, dry place — refrigeration not required",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Use for tadka, roti, rice, dal, and festive sweets. High smoke point makes it ideal for deep frying.",
          note: "Ghee may turn granular or solidify in winter — this is natural and a sign of genuine purity. Warm gently to restore liquid form.",
        },
      },
      {
        id: 602,
        name: "Buffalo Ghee",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m1.png",
        description: "Rich, dense & aromatic for rotis and mithai • Zero vanaspati or palm oil ",
        content:
          "Batch-tested for 99.7%+ milk fat with zero vegetable oil or vanaspati. Rich, dense buffalo ghee with a deeply nutty aroma — ideal for daily rotis, tadka, and festive mithais.",
        variants: [
          { size: "10 ml Sachet", price: 10 },
          { size: "500 ml Pouch", price: 405 },
          { size: "1000 ml Pouch", price: 820 },
          { size: "50 ml Jar", price: 60 },
          {
            size: "200 ml Jar",
            price: 185,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m1.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m2.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m3.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG2m4.png",
            ],
          },
          {
            size: "500 ml Jar",
            price: 435,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m2.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m1.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m3.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG5m4.png",
            ],
          },
          {
            size: "1000 ml Jar",
            price: 850,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG102.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG101.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG103.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG104.png",
            ],
          },
          {
            size: "5 L Jar",
            price: 3800,
            images: [
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG501.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG502.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG503.png",
              "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/BG504.png",
            ],
          },
        ],
        gallery: [],
        // gallery: [buf1l_1, buf1l_2, buf1l_3, buf1l_4],
        nutrition: [],
        qualitativeNutrition: [
          "Higher fat content than cow ghee — richer, denser, deeply nutty aroma",
          "Rich in healthy fats and essential fatty acids — energy and brain health",
          "Butyric acid — gut health and digestion",
          "Omega-3 fatty acids — cognitive function",
          "Calcium — bone health",
          "Vitamins A, D, E, K, and K2 — immunity and bone strength",
          "Zero protein, zero carbohydrates (pure milk fat)",
          "Batch-tested for 99.7%+ milk fat — zero vegetable oil or vanaspati",
        ],
        ingredients: {
          main: ["100% pure buffalo milk fat"],
          freeFrom: ["No palm oil", "No vanaspati", "No vegetable fat", "No preservatives", "No artificial additives"],
        },
        storage: {
          temp: "Store in a cool, dry place — refrigeration not required",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ideal for rotis, tadka, festive mithais, and deep frying. High caloric density makes it suited for active households.",
          note: "May solidify in cooler months — this is natural. Warm gently to restore liquid form.",
        },
      },

    ],
  },

  {
    key: "sweets",
    name: "Sweets Boxes",
    color: "bg-pink-50",
    accentHex: "#be185d",
    tagline: "HANDCRAFTED MITHAIS",
    subtitle: "MADE WITH LOVE",
    showcase: {
      badge: "TRADITIONAL TASTE",
      eyebrow: "MADE WITH VYSHNAVI GHEE",
      title: "Sweets Boxes",
      description: "MYSORE PAK",
      ctaLabel: "Shop Sweets",
    },
    items: [
      {
        id: 701,
        name: "Sweet Box 300gm",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/sweet3m1.png",
        description: "Traditional Mysore Pak — 300 g",
        content:
          "Traditional Mysore Pak and festive sweets made with pure Vyshnavi Cow Ghee — zero palm oil. Prepared fresh in small batches using time-tested recipes.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/sweet3m1.png"],
        tag: "Best Seller",
        rating: 4.9,
        reviews: 203,
        nutrition: [],
        qualitativeNutrition: [
          "Made with pure Vyshnavi Cow Ghee — zero palm oil",
          "Rich in protein from gram flour / besan",
          "Vitamin D from ghee — bone strength",
          "Antioxidants from besan — reduces inflammation",
          "Natural energy source — ghee, besan, and sugar",
        ],
        ingredients: {
          main: ["Gram flour (besan)", "Pure Vyshnavi Cow Ghee", "Sugar", "Cardamom"],
          freeFrom: ["No palm oil", "No vanaspati", "No artificial flavours or colours"],
        },
        storage: {
          temp: "Store in a cool, dry place",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Best enjoyed at room temperature. Ideal for festivals, gifting, and daily indulgence.",
        },
      },
      // {
      //   id: 702,
      //   name: "Khova",
      //   image: PH,
      //   description: "Mawa magic",
      //   content:
      //     "Pure evaporated milk solids, traditionally called mawa. The building block of Indian sweets — used in halwa, barfis, and gulab jamun. Fresh, never frozen.",
      //   variants: [
          
      //   ],
      //   gallery: [],
      // },
      {
        id: 703,
        name: "Sweet Box 1000gm",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Sweet101.png",
        description: "Festive sweet box — 1 kg",
        content:
          "Traditional Mysore Pak and festive sweets made with pure Vyshnavi Cow Ghee — zero palm oil. The 1 kg box is ideal for gifting, weddings, and bulk festive orders.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Sweet101.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Made with pure Vyshnavi Cow Ghee — zero palm oil",
          "Rich in protein from gram flour / besan",
          "Natural energy source — ghee, besan, and sugar",
          "No artificial flavours or colours",
        ],
        ingredients: {
          main: ["Gram flour (besan)", "Pure Vyshnavi Cow Ghee", "Sugar", "Cardamom"],
          freeFrom: ["No palm oil", "No vanaspati", "No artificial flavours or colours"],
        },
        storage: {
          temp: "Store in a cool, dry place",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ideal for weddings, festive gifting, and bulk catering orders.",
        },
      },
      // {
      //   id: 704,
      //   name: "Ajmeri Kalakand",
      //   image: PH,
      //   description: "Grainy & indulgent",
      //   content:
      //     "The iconic Ajmeri-style kalakand with a distinctive coarse-grained texture. Made from fresh chhena and cooked down with sugar and rose water until perfectly set.",
      //   variants: [
      //     { size: "250 g", price: 200 },
      //     { size: "500 g", price: 380 },
      //   ],
      //   gallery: [],
      //   tag: "New Launch",
      // },
    ],
  },

  {
    key: "water",
    name: "Water Bottle",
    color: "bg-sky-50",
    accentHex: "#0369a1",
    tagline: "PURE & HYGIENIC DRINKING WATER",
    subtitle: "MULTI-STAGE PURIFIED & SEALED",
    items: [
      {
        id: 901,
        name: "Water Bottle 300 ml",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water3m1.png",
        description: "Pocket-sized pure water",
        content:
          "Multi-stage purified drinking water, hygienically sealed. Zero contaminants, zero additives. Ideal for events, retail counters, and on-the-go hydration.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water3m1.png"],
        tag: "Best Seller",
        rating: 4.9,
        reviews: 203,
        nutrition: [],
        qualitativeNutrition: [
          "Multi-stage purified — zero contaminants",
          "Hygienically sealed",
          "Zero additives, zero calories",
        ],
        ingredients: {
          main: ["Purified drinking water"],
          freeFrom: ["No additives", "No preservatives", "No minerals added beyond purification standard"],
        },
        storage: {
          temp: "Store in a cool, dry place away from direct sunlight",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Best served chilled. Suitable for events, retail, and daily use.",
        },
      },
      {
        id: 902,
        name: "Water Bottle 500 ml",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Water5m1.png",
        description: "Standard pure water bottle",
        content:
          "Multi-stage purified drinking water, hygienically sealed. Zero contaminants, zero additives. The standard choice for offices, events, and retail.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/Water5m1.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Multi-stage purified — zero contaminants",
          "Hygienically sealed",
          "Zero additives, zero calories",
        ],
        ingredients: {
          main: ["Purified drinking water"],
          freeFrom: ["No additives", "No preservatives"],
        },
        storage: {
          temp: "Store in a cool, dry place away from direct sunlight",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Best served chilled.",
        },
      },
      {
        id: 903,
        name: "Water Bottle 1 L",
        image: "https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water101.png",
        description: "1-litre pure water bottle",
        content:
          "Multi-stage purified drinking water, hygienically sealed. Zero contaminants, zero additives. Ideal for catering, events, and large-format retail distribution.",
        variants: [],
        gallery: ["https://pub-5910ba650a5b4f4ba76486d5a3630c49.r2.dev/vaishnavi-data/water101.png"],
        nutrition: [],
        qualitativeNutrition: [
          "Multi-stage purified — zero contaminants",
          "Hygienically sealed",
          "Zero additives, zero calories",
        ],
        ingredients: {
          main: ["Purified drinking water"],
          freeFrom: ["No additives", "No preservatives"],
        },
        storage: {
          temp: "Store in a cool, dry place away from direct sunlight",
          shelfLife: "Consume before the date printed on the pack",
          serving: "Ideal for catering, events, and large-format retail.",
        },
      },
    ],
  },
];

// --------------- LOOKUP HELPERS ---------------

export const getCategoryByKey = (key: string): ProductCategory | undefined =>
  CATEGORIES.find((c) => c.key === key);

export const getAllProducts = (): ProductItem[] =>
  CATEGORIES.flatMap((c) => c.items);

export const getProductById = (id: number): ProductItem | undefined =>
  getAllProducts().find((p) => p.id === id);

export const CATEGORY_KEYS = CATEGORIES.map((c) => c.key);

export const CATEGORY_LABEL: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c.name]),
);
