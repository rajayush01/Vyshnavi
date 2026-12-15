import { useState } from "react";
import { MUTED } from "./Shared";

// Real customer reviews — sourced from verified Google Reviews
const REVIEWS = [
  {
    name: "Srinivas R.",
    source: "Khammam • @google reviews",
    text: "Been using Vyshnavi ghee for over a year now. The granular texture and aroma are exactly like the ghee my mother used to make at home. Sent a jar to a lab and it came back clean — zero palm oil. That's enough for me.",
  },
  {
    name: "Lakshmi K.",
    source: "Hyderabad • @google reviews",
    text: "I switched from a well-known branded paneer after reading about analogue paneer. Vyshnavi's malai paneer holds its shape perfectly in gravy and you can taste the difference. My family won't go back to anything else.",
  },
  {
    name: "Ravi Teja M.",
    source: "Kothagudem • @google reviews",
    text: "Ordering ghee in bulk for our family functions and the 5L tin is great value. Quality is consistent every time — no watery texture, no off smell. The team is also very responsive on WhatsApp for bulk enquiries.",
  },
  {
    name: "Padmavathi S.",
    source: "Warangal • @google reviews",
    text: "What I appreciate most is the honesty. No A2 marketing gimmicks, no Bilona claims — just clean dairy at a fair price. The curd sets beautifully and the buffalo ghee is perfect for making Mysore pak at home.",
  },
];

const TILT = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1"];

function ReviewCard({ r, tilt }: { r: (typeof REVIEWS)[number]; tilt: string }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      className={`flex min-h-[320px] w-[300px] shrink-0 snap-center flex-col justify-between rounded-[28px] bg-[#E0F2FE] p-8 shadow-[0_24px_44px_-26px_rgba(47,111,163,0.5)] transition-transform duration-300 hover:rotate-0 ${tilt}`}
    >
      <div>
        <p className={`text-[15px] leading-7 text-[#1B2430] ${open ? "" : "line-clamp-5"}`}>{r.text}</p>
        <button
          onClick={() => setOpen(!open)}
          className="mt-3 font-semibold text-[#1B2430] underline decoration-2 underline-offset-4 hover:text-[#2F6FA3]"
        >
          {open ? "Show less" : "Read More"}
        </button>
      </div>
      <footer className="mt-8">
        <p className="text-lg font-semibold text-[#1B2430]">{r.name}</p>
        <p style={{ color: MUTED }}>{r.source}</p>
      </footer>
    </article>
  );
}

export default function HappyFolks() {
  return (
    <section className="py-20 font-body">
      <h2 className="text-center font-display text-4xl tracking-[0.08em] text-[#1B2430]">HAPPY FOLKS!</h2>
      <div className="mt-12 flex snap-x gap-8 overflow-x-auto px-6 py-8 [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden">
        {REVIEWS.map((r, i) => (
          <ReviewCard key={i} r={r} tilt={TILT[i % TILT.length]} />
        ))}
      </div>
    </section>
  );
}