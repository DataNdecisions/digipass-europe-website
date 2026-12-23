import type { Localized } from "@/content/types";
import { tx } from "@/lib/locale";

// The DPP ecosystem: six domains that exchange product data through the passport. Inline SVG, so it stays sharp at any size.
const CX = 300, CY = 262, R = 200, HALF = 42;

const alt: Localized = {
  en: "Diagram: materials, manufacturing, use and repair, recycling, regulation and standards, all connected to the product data held in the Digital Product Passport (DPP).",
  fr: "Schéma : matériaux, fabrication, usage et réparation, recyclage, réglementation et normes, tous reliés aux données produit du passeport numérique de produit (DPP).",
};
const hub = { en: ["product", "data"], fr: ["données", "produit"] };

// Icons are drawn on a 24 × 24 grid.
const nodes: { angle: number; label: { en: string[]; fr: string[] }; icon: string }[] = [
  { angle: -120, label: { en: ["Materials"], fr: ["Matériaux"] }, icon: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" },
  { angle: -60, label: { en: ["Manufacturing"], fr: ["Fabrication"] }, icon: "M3 20.5V10l6 4v-4l6 4V3.5h5.5v17zM7.5 17.5h1M12 17.5h1M16.5 17.5h1" },
  { angle: 0, label: { en: ["Use & repair"], fr: ["Usage et", "réparation"] }, icon: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" },
  { angle: 60, label: { en: ["Recycling"], fr: ["Recyclage"] }, icon: "M20.5 11A8.6 8.6 0 0 0 5.6 6.2L3.5 8.5M3.5 3.5v5h5M3.5 13a8.6 8.6 0 0 0 14.9 4.8l2.1-2.3M20.5 20.5v-5h-5" },
  { angle: 120, label: { en: ["Regulation"], fr: ["Réglementation"] }, icon: "M12 3.5v17M7.5 20.5h9M4.5 6.5h15M5.5 6.5L2.5 14a3.2 3.2 0 0 0 6 0zM18.5 6.5l-3 7.5a3.2 3.2 0 0 0 6 0z" },
  { angle: 180, label: { en: ["Standards"], fr: ["Normes"] }, icon: "M14 3H6v18h12V7zM14 3v4h4M9 14l2.2 2.2L15.2 12" },
];

export function EcosystemDiagram({ locale }: { locale: string }) {
  return (
    <svg viewBox="28 0 544 524" className="h-auto w-full" role="img" aria-label={tx(alt, locale)}>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="#4a72b8" strokeWidth="2" />
      {nodes.map((n) => {
        const a = (n.angle * Math.PI) / 180;
        const x = Math.round(CX + R * Math.cos(a)), y = Math.round(CY + R * Math.sin(a));
        const lines = locale === "fr" ? n.label.fr : n.label.en;
        const labelY = y < CY - 1 ? y - HALF - 14 : y + HALF + 27;
        return (
          <g key={n.angle}>
            <line x1={CX} y1={CY} x2={x} y2={y} stroke="#4a72b8" strokeWidth="2" />
            <rect x={x - HALF} y={y - HALF} width={HALF * 2} height={HALF * 2} rx="16" fill="#0c2552" stroke="#39c6e3" strokeWidth="2.5" />
            <path d={n.icon} transform={`translate(${x - 24} ${y - 24}) scale(2)`} fill="none" stroke="#7fdcef" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            {/* The navy outline interrupts the ring behind the label. */}
            <text textAnchor="middle" fill="#fff" fontSize="23" fontWeight="600" stroke="#071a3d" strokeWidth="16" strokeLinejoin="round" paintOrder="stroke">
              {lines.map((l, i) => <tspan key={l} x={x} y={labelY + i * 26}>{l}</tspan>)}
            </text>
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r="98" fill="#071a3d" />
      <circle cx={CX} cy={CY} r="86" fill="#39c6e3" />
      <text x={CX} y={CY - 2} textAnchor="middle" fill="#071a3d" fontSize="46" fontWeight="700">DPP</text>
      <text textAnchor="middle" fill="#071a3d" fontSize="21" fontWeight="600">
        {(locale === "fr" ? hub.fr : hub.en).map((l, i) => <tspan key={l} x={CX} y={CY + 26 + i * 23}>{l}</tspan>)}
      </text>
    </svg>
  );
}
