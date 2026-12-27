/**
 * DemocratisePurity.tsx
 * "Democratising Purity" comparison table — positions Sri Vyshnavi Foods
 * between unorganised/analogue dairy and overpriced A2/Bilona boutique brands.
 * Used on the Homepage (between HappyFolks and BulkOrderBanner).
 */

import { Link } from "react-router-dom";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

interface Row {
  parameter: string;
  loose: string;
  boutique: string;
  vyshnavi: string;
}

const ROWS: Row[] = [
  {
    parameter: "Palm Oil / Vanaspati",
    loose: "Often blended into cheap ghee & analogue paneer",
    boutique: "Absent",
    vyshnavi: "0% — Strictly zero palm or vegetable oil",
  },
  {
    parameter: "Lab Testing",
    loose: "Rarely tested; no batch traceability",
    boutique: "Tested, often paired with breed myths",
    vyshnavi: "Every batch lab-tested in ISO 22000:2018 plant",
  },
  {
    parameter: "Hygiene & Process",
    loose: "Manual handling; weak cold chain",
    boutique: "Manual / small-batch handling",
    vyshnavi: "100% automated, contactless plant & <4°C cold chain",
  },
  {
    parameter: "Everyday Price",
    loose: "Low price, high health risk",
    boutique: "₹1,800–3,600/L luxury pricing",
    vyshnavi: "Honest everyday pricing (₹10 sachet to 5L / 15 kg tin)",
  },
];

export default function DemocratisePurity() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Eyebrow + Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-5">
            <svg width="9" height="11" viewBox="0 0 32 40" fill="none" aria-hidden>
              <path d="M16 2 C22 14 28 20 28 28 C28 34.6 22.6 40 16 40 C9.4 40 4 34.6 4 28 C4 20 10 14 16 2 Z" fill="#2563eb" />
            </svg>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-blue-700">
              Democratising Purity
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Where Does Vyshnavi Sit?
          </h2>
          <p className="text-slate-500 text-base max-w-2xl mx-auto leading-relaxed">
            Not the cheapest loose dairy. Not an overpriced boutique jar. Pure,
            lab-tested dairy at prices every kitchen can afford.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-100 shadow-[0_8px_30px_-10px_rgba(37,99,235,0.15)]">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th className="bg-slate-50 text-left px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 w-[18%]">
                  Parameter
                </th>
                <th className="bg-red-50 text-center px-6 py-4 text-xs font-bold uppercase tracking-widest text-red-600 w-[27%]">
                  <div className="flex items-center justify-center gap-2">
                    <XCircle className="w-4 h-4" />
                    Loose / Analogue Dairy
                  </div>
                </th>
                <th className="bg-amber-50 text-center px-6 py-4 text-xs font-bold uppercase tracking-widest text-amber-700 w-[27%]">
                  <div className="flex items-center justify-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Overpriced Boutique A2 / Bilona
                  </div>
                </th>
                <th className="bg-blue-600 text-center px-6 py-4 text-xs font-bold uppercase tracking-widest text-white w-[28%]">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Sri Vyshnavi Foods
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr
                  key={row.parameter}
                  className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
                >
                  <td className="px-6 py-5 font-semibold text-slate-800 border-t border-slate-100">
                    {row.parameter}
                  </td>
                  <td className="px-6 py-5 text-center text-red-700 border-t border-slate-100">
                    {row.loose}
                  </td>
                  <td className="px-6 py-5 text-center text-amber-800 border-t border-slate-100">
                    {row.boutique}
                  </td>
                  <td className="px-6 py-5 text-center font-semibold text-blue-700 bg-blue-50/60 border-t border-blue-100">
                    {row.vyshnavi}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-6">
          {ROWS.map((row) => (
            <div
              key={row.parameter}
              className="rounded-2xl border border-slate-100 overflow-hidden shadow-sm"
            >
              <div className="bg-slate-800 px-5 py-3">
                <p className="text-xs font-bold uppercase tracking-widest text-white">
                  {row.parameter}
                </p>
              </div>
              <div className="divide-y divide-slate-100">
                <div className="flex items-start gap-3 px-5 py-4 bg-red-50">
                  <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-red-500 mb-1">
                      Loose / Analogue
                    </p>
                    <p className="text-sm text-red-800">{row.loose}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4 bg-amber-50">
                  <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-amber-600 mb-1">
                      Boutique A2 / Bilona
                    </p>
                    <p className="text-sm text-amber-900">{row.boutique}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 px-5 py-4 bg-blue-50">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-blue-600 mb-1">
                      Sri Vyshnavi Foods ✓
                    </p>
                    <p className="text-sm font-semibold text-blue-800">{row.vyshnavi}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA line */}
        <p className="text-center text-slate-500 text-sm mt-10">
          ISO 22000:2018 Certified •{" "}
          <Link to="/products" className="text-blue-600 font-semibold hover:underline">
            See all our products
          </Link>{" "}
          or{" "}
          <Link to="/contact-us" className="text-blue-600 font-semibold hover:underline">
            enquire about bulk orders
          </Link>
        </p>
      </div>
    </section>
  );
}
