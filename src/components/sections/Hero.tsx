"use client";
import { useEffect, useState } from "react";
import { BatteryCharging } from "lucide-react";

/**
 * Hero : scène de recharge animée en pleine page (sans cadre).
 * La borne recharge la voiture « rayon X » en boucle infinie — flux
 * d'électricité le long du câble, cellules de batterie qui s'allument,
 * pourcentage synchronisé partout.
 */
export default function Hero() {
  const [pct, setPct] = useState(18);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Pas d'animation demandée : on fige la jauge à une valeur parlante.
      const t = setTimeout(() => setPct(76), 0);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => setPct((p) => (p >= 100 ? 18 : p + 1)), 95);
    return () => clearInterval(id);
  }, []);

  const scrollToForm = () => {
    document.getElementById("inscription")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[#f2f4f1] pt-32 lg:pt-36 pb-12 lg:pb-16 px-6 lg:px-12">
      {/* Ondes décoratives dans les coins */}
      <svg className="absolute -top-24 -right-24 w-96 h-96 opacity-[0.35] pointer-events-none" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        {[60, 100, 140, 180, 220].map((r) => (
          <circle key={r} cx="330" cy="70" r={r} stroke="#c9d2c6" strokeWidth="1.2" />
        ))}
      </svg>
      <svg className="absolute -bottom-28 -left-28 w-[420px] h-[420px] opacity-[0.35] pointer-events-none" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        {[60, 100, 140, 180, 220].map((r) => (
          <circle key={r} cx="80" cy="330" r={r} stroke="#c9d2c6" strokeWidth="1.2" />
        ))}
      </svg>

      {/* halos verts d'ambiance */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-10 right-[8%] w-[420px] h-[420px] rounded-full bg-[#7ac142]/15 blur-3xl" />
        <div className="absolute -bottom-24 left-[4%] w-96 h-96 rounded-full bg-[#4A7C44]/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.55fr_0.75fr] gap-10 lg:gap-6 items-center">

          {/* ── GAUCHE : texte + CTA ── */}
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4A7C44] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4A7C44] sc-blink" />
              Recharge entre voisins · Bruxelles
            </p>

            <h1 className="text-3xl sm:text-4xl xl:text-[2.85rem] font-black text-zinc-900 leading-[1.05] tracking-tight mb-4">
              Rechargez près de chez vous.<br />
              <span className="text-[#4A7C44]">Partagez votre borne.</span>
            </h1>

            <p className="text-sm lg:text-base text-zinc-500 max-w-sm leading-relaxed mb-7">
              StreetCharge connecte les voisins afin de rendre la recharge électrique simple, rentable et locale.
            </p>

            <div className="flex flex-wrap gap-3 mb-7">
              <button
                onClick={scrollToForm}
                className="bg-zinc-900 hover:bg-[#4A7C44] text-white px-7 py-3.5 rounded-full font-bold text-sm transition-all shadow-lg active:scale-[0.98]"
              >
                Trouver une borne
              </button>
              <button
                onClick={scrollToForm}
                className="bg-white hover:bg-[#eef2ec] text-[#2d4a2f] px-7 py-3.5 rounded-full font-bold text-sm transition-all border border-zinc-200 active:scale-[0.98]"
              >
                Proposer ma borne
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-[13px] text-zinc-500 font-semibold pt-5 border-t border-zinc-200/70">
              {[
                "Rechargez facilement près de chez vous",
                "Gagnez de l'argent grâce à votre borne",
                "Sans engagement & sécurisé",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#4A7C44] rounded-full shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* ── CENTRE : scène de recharge animée ── */}
          <div className="relative order-first lg:order-none">
            {/* trame de points derrière la scène */}
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                backgroundImage: "radial-gradient(circle, #d8dfd4 1px, transparent 1px)",
                backgroundSize: "22px 22px",
                maskImage: "radial-gradient(ellipse 62% 58% at 50% 50%, black 25%, transparent 72%)",
                WebkitMaskImage: "radial-gradient(ellipse 62% 58% at 50% 50%, black 25%, transparent 72%)",
              }}
            />

            {/* puces flottantes */}
            <div className="sc-float absolute top-2 left-3 lg:left-0 z-10 flex items-center gap-1.5 bg-white border border-zinc-100 shadow-md rounded-full px-3 py-1.5 text-[11px] font-bold text-zinc-800">
              <span className="w-2 h-2 rounded-full bg-[#4A7C44] sc-blink" /> Borne 01 · Disponible
            </div>
            <div className="sc-float absolute bottom-3 right-2 lg:right-0 z-10 bg-white border border-zinc-100 shadow-md rounded-full px-3 py-1.5 text-[11px] font-bold text-zinc-800" style={{ animationDelay: "-2.5s" }}>
              0,25 €/kWh · tarif voisin
            </div>

            <svg viewBox="0 0 560 340" className="relative w-full h-auto select-none" role="img" aria-label="Animation : une borne de particulier recharge une voiture électrique">
              <defs>
                <radialGradient id="scGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#7ac142" stopOpacity="0.34" />
                  <stop offset="55%" stopColor="#7ac142" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="#7ac142" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="scBatt" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4A7C44" />
                  <stop offset="100%" stopColor="#8fd14f" />
                </linearGradient>
                <filter id="scNeon" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.6" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* halo vert derrière la scène */}
              <ellipse cx="300" cy="180" rx="225" ry="150" fill="url(#scGlow)" />

              {/* ─ Borne ─ */}
              <rect x="70" y="118" width="54" height="182" rx="14" fill="#1e2621" />
              <rect x="80" y="136" width="34" height="28" rx="6" fill="#0f1512" stroke="#3b4a3f" strokeWidth="1" />
              <text x="97" y="155" textAnchor="middle" fontSize="12" fontWeight="700" fill="#a3e635" fontFamily="inherit">
                {pct}%
              </text>
              <circle cx="97" cy="182" r="4" fill="#a3e635" className="sc-blink" />
              <rect x="60" y="298" width="74" height="10" rx="5" fill="#d9ded9" />

              {/* ─ Câble : gaine + flux d'électricité en boucle ─ */}
              <path
                id="scCable"
                d="M124 200 C 158 178, 168 236, 210 228"
                fill="none"
                stroke="#232a26"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M124 200 C 158 178, 168 236, 210 228"
                fill="none"
                stroke="#8fd14f"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="7 9"
                className="sc-flow"
                filter="url(#scNeon)"
              />
              {/* étincelles qui voyagent le long du câble */}
              <circle r="3.6" fill="#c8ef53" filter="url(#scNeon)">
                <animateMotion dur="1.5s" repeatCount="indefinite">
                  <mpath href="#scCable" />
                </animateMotion>
              </circle>
              <circle r="2.6" fill="#eaffb0" filter="url(#scNeon)">
                <animateMotion dur="1.5s" begin="0.75s" repeatCount="indefinite">
                  <mpath href="#scCable" />
                </animateMotion>
              </circle>

              {/* ─ Voiture « rayon X » (carrosserie transparente, comme un blueprint) ─ */}
              <ellipse cx="368" cy="306" rx="152" ry="13" fill="#1a2b1e" opacity="0.07" />

              {/* carrosserie : contour fin, remplissage translucide */}
              <path
                d="M218 268 Q 206 268 206 250 Q 206 234 226 229 L 256 222 Q 288 178 336 172 L 402 172 Q 458 176 486 212 L 504 222 Q 520 227 520 245 L 520 254 Q 520 268 505 268 Z"
                fill="#f6faf3"
                fillOpacity="0.5"
                stroke="#2c3a30"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* vitres : cadres transparents façon plan technique */}
              <path d="M268 220 Q 294 184 336 181 L 342 181 L 342 220 Z" fill="#eaf3e4" fillOpacity="0.45" stroke="#2c3a30" strokeWidth="1.7" />
              <path d="M352 181 L 398 181 Q 442 185 464 214 L 352 220 Z" fill="#eaf3e4" fillOpacity="0.45" stroke="#2c3a30" strokeWidth="1.7" />
              {/* ligne de porte + poignée */}
              <path d="M352 220 L 352 264" stroke="#9fb59b" strokeWidth="1.5" />
              <rect x="360" y="228" width="14" height="4" rx="2" fill="none" stroke="#9fb59b" strokeWidth="1.4" />
              {/* phare + feu arrière */}
              <rect x="206" y="238" width="13" height="8" rx="4" fill="#ffd76a" stroke="#2c3a30" strokeWidth="1" />
              <rect x="512" y="236" width="8" height="11" rx="3" fill="#e2554f" opacity="0.85" />

              {/* ─ Intérieur visible : moteur, câblage, pack de batterie ─ */}
              {/* moteur à l'avant */}
              <rect x="224" y="238" width="34" height="24" rx="6" fill="#e8efe4" stroke="#2c3a30" strokeWidth="1.8" />
              <circle cx="241" cy="250" r="6" fill="none" stroke="#2c3a30" strokeWidth="1.5" />
              <circle cx="241" cy="250" r="2" fill="#2c3a30" />
              {/* câble orange du port vers le moteur puis la batterie */}
              <path id="scInner" d="M214 232 C 224 242, 236 262, 258 266 L 306 268" fill="none" stroke="#e8862e" strokeWidth="2.4" strokeLinecap="round" />
              {/* flux d'énergie qui continue à l'intérieur jusqu'aux cellules */}
              <path d="M214 232 C 224 242, 236 262, 258 266 L 306 268" fill="none" stroke="#8fd14f" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="5 8" className="sc-flow" opacity="0.9" />

              {/* suspensions (petits ressorts au-dessus des roues) */}
              <path d="M262 236 l 5 -5 l 6 5 l 6 -5 l 6 5" fill="none" stroke="#5b6b5e" strokeWidth="1.5" />
              <path d="M440 236 l 5 -5 l 6 5 l 6 -5 l 6 5" fill="none" stroke="#5b6b5e" strokeWidth="1.5" />

              {/* pack de batterie : cellules qui s'allument avec la charge */}
              <rect x="304" y="252" width="132" height="26" rx="7" fill="#f6f9f4" stroke="#232a26" strokeWidth="2" />
              {Array.from({ length: 7 }).map((_, i) => (
                <rect
                  key={i}
                  x={309 + i * 18}
                  y={256.5}
                  width={15}
                  height={17}
                  rx={3}
                  fill={i < Math.round((pct / 100) * 7) ? "url(#scBatt)" : "#e3e9e0"}
                  stroke="#c9d3c5"
                  strokeWidth="1"
                />
              ))}

              {/* roues pleines (contraste avec la carrosserie transparente) */}
              <circle cx="278" cy="268" r="30" fill="#1c1c1e" />
              <circle cx="278" cy="268" r="21" fill="none" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="278" cy="268" r="13" fill="#6b7280" />
              <circle cx="278" cy="268" r="5" fill="#d4d4d8" />
              <circle cx="456" cy="268" r="30" fill="#1c1c1e" />
              <circle cx="456" cy="268" r="21" fill="none" stroke="#3f3f46" strokeWidth="2" />
              <circle cx="456" cy="268" r="13" fill="#6b7280" />
              <circle cx="456" cy="268" r="5" fill="#d4d4d8" />

              {/* port de charge + anneau pulsant */}
              <circle cx="212" cy="228" r="7" fill="#ffffff" stroke="#4A7C44" strokeWidth="2.5" />
              <circle cx="212" cy="228" r="7" fill="none" stroke="#7ac142" strokeWidth="2" className="sc-ring" />

              {/* ─ Badge circulaire « charge » relié en pointillés (comme la référence) ─ */}
              <path d="M480 152 L 480 208 L 442 250" fill="none" stroke="#9fb59b" strokeWidth="1.5" strokeDasharray="3 5" />
              <circle cx="480" cy="130" r="20" fill="#ffffff" stroke="#e0e6dd" strokeWidth="1.5" />
              <circle cx="480" cy="130" r="14" fill="none" stroke="#e4e9e2" strokeWidth="4" />
              <circle
                cx="480"
                cy="130"
                r="14"
                fill="none"
                stroke="#4A7C44"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${(87.96 * pct) / 100} 87.96`}
                transform="rotate(-90 480 130)"
              />
              <text x="480" y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill="#232a26" fontFamily="inherit">
                {pct}
              </text>
            </svg>
          </div>

          {/* ── DROITE : statuts en direct ── */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-5 lg:gap-7 lg:pl-4 lg:border-l lg:border-zinc-200/70">
            <div>
              <p className="text-[11px] font-semibold text-zinc-400 mb-1">Statut</p>
              <p className="flex items-center gap-2 text-base lg:text-lg font-black text-zinc-900">
                <span className="w-2 h-2 rounded-full bg-[#4A7C44] sc-blink shrink-0" />
                En charge
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-zinc-400 mb-1">Batterie</p>
              <p className="text-base lg:text-lg font-black text-zinc-900 tabular-nums flex items-center gap-1.5">
                <BatteryCharging size={17} className="text-[#4A7C44] shrink-0" /> {pct} %
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-zinc-400 mb-1">Puissance</p>
              <p className="text-base lg:text-lg font-black text-zinc-900">11 kW</p>
            </div>
            <div className="col-span-3 lg:col-span-1">
              <p className="text-[11px] font-semibold text-zinc-400 mb-1">Tarif voisin</p>
              <p className="text-base lg:text-lg font-black text-[#4A7C44]">0,25 €/kWh</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
