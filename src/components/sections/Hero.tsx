"use client";
import { useEffect, useState } from "react";
import { Zap, BatteryCharging } from "lucide-react";

/**
 * Hero « tableau de bord » : une grande carte façon interface embarquée,
 * avec au centre une scène SVG animée — la borne recharge la voiture en
 * boucle infinie (flux d'électricité le long du câble + batterie qui se
 * remplit + pourcentage synchronisé).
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
    <section className="relative overflow-hidden bg-[#f2f4f1] pt-28 lg:pt-32 pb-10 lg:pb-16 px-4 sm:px-6 lg:px-12">
      {/* Ondes décoratives dans les coins (comme la référence) */}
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

      {/* ─── LA CARTE ─── */}
      <div className="relative max-w-7xl mx-auto bg-white rounded-[32px] lg:rounded-[36px] border border-zinc-100 shadow-[0_30px_80px_-30px_rgba(26,43,30,0.25)]">

        {/* Barre supérieure de la carte */}
        <div className="flex items-center justify-between px-6 lg:px-10 h-14 border-b border-zinc-100">
          <span className="w-8 h-8 rounded-xl bg-zinc-900 flex items-center justify-center">
            <Zap size={15} className="text-[#a3e635] fill-[#a3e635]" />
          </span>

          <nav className="hidden md:flex items-center gap-7 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            <a href="#carte" className="hover:text-zinc-900 transition-colors">Carte</a>
            <a href="#trouver" className="hover:text-zinc-900 transition-colors">Comment ça marche</a>
            <a href="#inscription" className="text-zinc-900 border-b-2 border-[#4A7C44] pb-0.5">Inscription</a>
            <a href="#faq" className="hover:text-zinc-900 transition-colors">FAQ</a>
          </nav>

          {/* Indicateur batterie animé */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-zinc-500 tabular-nums w-9 text-right">{pct}%</span>
            <span className="relative w-8 h-4 rounded-[4px] border-2 border-zinc-300 overflow-hidden">
              <span className="absolute inset-y-0 left-0 bg-[#4A7C44] transition-[width] duration-100" style={{ width: `${pct}%` }} />
            </span>
            <span className="w-0.5 h-1.5 bg-zinc-300 rounded-r-sm -ml-1.5" />
          </div>
        </div>

        {/* Corps de la carte */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.55fr_0.75fr] gap-8 lg:gap-6 items-center px-6 lg:px-10 py-9 lg:py-12">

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
                className="bg-[#eef2ec] hover:bg-[#e2eadf] text-[#2d4a2f] px-7 py-3.5 rounded-full font-bold text-sm transition-all active:scale-[0.98]"
              >
                Proposer ma borne
              </button>
            </div>

            <div className="flex flex-col gap-2.5 text-[13px] text-zinc-500 font-semibold pt-5 border-t border-zinc-100">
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
            {/* puces flottantes */}
            <div className="sc-float absolute top-2 left-3 lg:left-0 z-10 flex items-center gap-1.5 bg-white border border-zinc-100 shadow-md rounded-full px-3 py-1.5 text-[11px] font-bold text-zinc-800">
              <span className="w-2 h-2 rounded-full bg-[#4A7C44] sc-blink" /> Borne 01 · Disponible
            </div>
            <div className="sc-float absolute bottom-3 right-2 lg:right-0 z-10 bg-white border border-zinc-100 shadow-md rounded-full px-3 py-1.5 text-[11px] font-bold text-zinc-800" style={{ animationDelay: "-2.5s" }}>
              0,25 €/kWh · tarif voisin
            </div>

            <svg viewBox="0 0 560 340" className="w-full h-auto select-none" role="img" aria-label="Animation : une borne de particulier recharge une voiture électrique">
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

              {/* ─ Voiture (face à la borne) ─ */}
              <ellipse cx="368" cy="306" rx="152" ry="13" fill="#1a2b1e" opacity="0.07" />
              <path
                d="M218 268 Q 206 268 206 250 Q 206 234 226 229 L 256 222 Q 288 178 336 172 L 402 172 Q 458 176 486 212 L 504 222 Q 520 227 520 245 L 520 254 Q 520 268 505 268 Z"
                fill="#fbfbfa"
                stroke="#d6dbd4"
                strokeWidth="2"
              />
              {/* vitres sombres */}
              <path d="M268 220 Q 294 184 336 181 L 342 181 L 342 220 Z" fill="#26312a" opacity="0.92" />
              <path d="M352 181 L 398 181 Q 442 185 464 214 L 352 220 Z" fill="#26312a" opacity="0.92" />
              {/* phare + feu arrière */}
              <rect x="206" y="238" width="13" height="8" rx="4" fill="#ffd76a" />
              <rect x="512" y="236" width="8" height="11" rx="3" fill="#e2554f" opacity="0.85" />
              {/* roues */}
              <circle cx="278" cy="268" r="30" fill="#1c1c1e" />
              <circle cx="278" cy="268" r="13" fill="#6b7280" />
              <circle cx="278" cy="268" r="5" fill="#d4d4d8" />
              <circle cx="456" cy="268" r="30" fill="#1c1c1e" />
              <circle cx="456" cy="268" r="13" fill="#6b7280" />
              <circle cx="456" cy="268" r="5" fill="#d4d4d8" />

              {/* port de charge + anneau pulsant */}
              <circle cx="212" cy="228" r="7" fill="#ffffff" stroke="#4A7C44" strokeWidth="2.5" />
              <circle cx="212" cy="228" r="7" fill="none" stroke="#7ac142" strokeWidth="2" className="sc-ring" />

              {/* ─ Batterie « rayon X » qui se remplit ─ */}
              <rect x="306" y="234" width="122" height="26" rx="7" fill="#eef2ec" stroke="#232a26" strokeWidth="2" />
              <rect x="430" y="241" width="6" height="12" rx="2" fill="#232a26" />
              <rect x="309" y="237" height="20" rx="5" fill="url(#scBatt)" width={Math.max(8, (116 * pct) / 100)} />
              {/* éclair au centre de la batterie */}
              <path d="M372 240 L 363 250 L 369 250 L 366 256 L 376 246 L 370 246 Z" fill="#ffffff" opacity="0.95" />
            </svg>
          </div>

          {/* ── DROITE : statuts en direct ── */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-5 lg:gap-7 lg:pl-4 lg:border-l lg:border-zinc-100">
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

        {/* Pilule bas de carte (comme la référence) */}
        <div className="flex justify-center pb-7 -mt-2">
          <div className="inline-flex p-1 bg-zinc-100 rounded-full border border-zinc-200">
            <button
              onClick={scrollToForm}
              className="px-5 py-2 rounded-full text-xs font-bold bg-white text-zinc-900 shadow-sm"
            >
              Conducteur
            </button>
            <button
              onClick={scrollToForm}
              className="px-5 py-2 rounded-full text-xs font-bold text-zinc-400 hover:text-zinc-700 transition-colors"
            >
              Propriétaire
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
