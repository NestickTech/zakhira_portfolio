"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Network, Rocket, Settings, Store, TrendingUp } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;

type Lang = "en" | "ar";

// ---- Settings ----
// Stage design size (px). Choti screen par poora stage scale hota hai
const STAGE_W = 1160;
const STAGE_H = 470;
// Roadmap ko heading ki taraf kitna upar khenchna hai (px). Zyada = gap kam
const STAGE_PULL = 120;

const text = {
  en: {
    pill: "06. Business Growth",
    title: "Grow Your Business", gold: "Globally",
    desc: "From a single store to a global network, Zakhira helps you scale, connect and grow without limits.",
    steps: [
      ["Start Business", "Launch your store with Zakhira."],
      ["Organize Operations", "Manage inventory, sales and staff easily."],
      ["Expand Branches", "Add multiple branches in different cities."],
      ["Connect Business", "Build strong partnerships."],
      ["Grow Globally", "Take your business to the world."],
    ],
  },
  ar: {
    pill: "06. نمو الأعمال",
    title: "نمِّ عملك", gold: "عالمياً",
    desc: "من متجر واحد إلى شبكة عالمية، تساعدك زخيرة على التوسع والتواصل والنمو بلا حدود.",
    steps: [
      ["ابدأ عملك", "أطلق متجرك مع زخيرة."],
      ["نظّم عملياتك", "أدر المخزون والمبيعات والموظفين بسهولة."],
      ["وسّع فروعك", "أضف فروعاً متعددة في مدن مختلفة."],
      ["اربط أعمالك", "ابنِ شراكات قوية."],
      ["انمُ عالمياً", "اوصل بعملك إلى العالم."],
    ],
  },
};

const stepIcons = [Rocket, Settings, Store, Network];

// Har step ka center-x, icon ka center-y aur card ki width (stage px me)
const steps = [
  { cx: 111, iy: 292, w: 190 },
  { cx: 328, iy: 252, w: 200 },
  { cx: 537, iy: 216, w: 190 },
  { cx: 758, iy: 167, w: 190 },
  { cx: 1013, iy: 0, w: 210 },
];
const ICON = 68;

const css = `
  .gg{position:relative;left:50%;width:100vw;margin-left:-50vw;content-visibility:auto;contain-intrinsic-size:auto 680px;overflow-x:clip;padding:70px 0 36px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .gg *{box-sizing:border-box}
  .gg-in{max-width:1320px;margin:0 auto;padding:0 max(20px,3vw)}

  /* Heading */
  .gg-top{position:relative;z-index:3;max-width:720px;margin:0 auto 8px;text-align:center}
  .gg-pill{display:inline-flex;align-items:center;gap:8px;padding:4px 14px 4px 5px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16)}
  .gg[dir=rtl] .gg-pill{padding:4px 5px 4px 14px}
  .gg-pill i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.mint};color:${c.forest}}
  .gg-pill svg{width:12px;height:12px;stroke-width:2.6}
  .gg h2{margin:14px 0 8px;color:${c.forestDeep};font-size:clamp(1.75rem,4vw,2.25rem);font-weight:750;letter-spacing:-.035em;line-height:1.15}
  .gg h2 em{color:${c.gold};font-style:normal}
  .gg[dir=rtl] h2{letter-spacing:0;line-height:1.4}
  .gg-desc{max-width:560px;margin:0 auto;color:${c.ink};font-size:15.5px;line-height:1.55}
  .gg-bar{display:block;width:120px;height:2px;margin:14px auto 0;border-radius:2px;background:linear-gradient(90deg,transparent,${c.gold},transparent)}

  /* Stage: fixed-size, scaled by JS */
  .gg-fit{direction:ltr;width:100%}
  .gg-stage{position:relative;margin-inline:auto;transform-origin:top left}
  .gg-path{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
  .gg-line{fill:none;stroke:${c.gold};stroke-width:3.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s cubic-bezier(.4,0,.2,1) .2s;filter:drop-shadow(0 3px 4px rgba(186,145,61,.35))}
  .gg-vis .gg-line{stroke-dashoffset:0}
  .gg-dot{fill:${c.gold};stroke:#fff6d8;stroke-width:2.5;opacity:0;transition:opacity .5s ease var(--d)}
  .gg-vis .gg-dot{opacity:1}

  /* Steps */
  .gg-step{position:absolute;z-index:1;opacity:0;transform:translateY(26px);transition:opacity .7s ease var(--d),transform .9s cubic-bezier(.2,1.1,.3,1) var(--d)}
  .gg-vis .gg-step{opacity:1;transform:none}
  .gg-ic{position:relative;z-index:2;display:grid;place-items:center;width:${ICON}px;height:${ICON}px;margin:0 auto -21px;border-radius:50%;background:linear-gradient(150deg,${c.green} 0%,${c.forestDeep} 100%);color:#fff;box-shadow:inset 0 2px 0 rgba(255,255,255,.3),0 0 0 5px #fffdf3,0 0 0 6px rgba(201,162,77,.45),0 12px 18px rgba(20,45,32,.3)}
  .gg-ic svg{width:30px;height:30px;stroke-width:2}
  .gg-trophy{position:relative;z-index:2;display:block;width:112px;height:112px;margin:0 auto -4px;filter:drop-shadow(0 8px 10px rgba(150,110,20,.3))}
  .gg-card{position:relative;z-index:1;padding:26px 12px 14px;border-radius:16px;border:1px solid rgba(201,162,77,.4);background:linear-gradient(180deg,#fffefa 0%,#fbf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,0 2px 4px rgba(20,45,32,.05),0 12px 20px rgba(20,45,32,.12);text-align:center}
  .gg-s5 .gg-card{padding-top:14px}
  .gg-card h3{display:flex;align-items:center;justify-content:center;gap:7px;margin:0 0 5px;color:${c.forestDeep};font-size:15px;font-weight:750;line-height:1.25}
  .gg-card h3 b{display:grid;flex:none;place-items:center;width:19px;height:19px;border-radius:50%;background:${c.forest};color:#fff;font-size:11px;font-weight:800}
  .gg-card p{margin:0 auto;max-width:150px;color:${c.ink};font-size:12.5px;line-height:1.4}
  .gg-s5 .gg-card p{max-width:none}
  .gg-pf{position:relative;z-index:0;height:40px;margin:-22px -14px 0;border-radius:50%;background:linear-gradient(180deg,${c.green} 0%,${c.forestDeep} 100%);box-shadow:inset 0 3px 0 rgba(255,255,255,.3),0 10px 14px rgba(20,45,32,.3)}
  .gg-pf::after{content:"";position:absolute;inset:11px 18px auto;height:9px;border-radius:50%;background:radial-gradient(ellipse at center,#f4e7a8 0,rgba(244,231,168,.5) 45%,transparent 75%)}

  @media(prefers-reduced-motion:reduce){
    .gg *{transition:none!important}
    .gg-step,.gg-dot{opacity:1;transform:none}
    .gg-line{stroke-dashoffset:0}
  }

  /* Mobile / tablet: steps ek ke neeche ek */
  @media(max-width:900px){
    .gg{padding:70px 0 28px}
    .gg-fit{height:auto!important;margin-top:20px!important}
    .gg-stage{display:grid;justify-items:center;gap:26px;width:auto!important;height:auto!important;transform:none!important}
    .gg-path{display:none}
    .gg-step{position:relative!important;left:auto!important;top:auto!important;width:100%!important;max-width:320px}
    .gg-s5{order:5}
  }
`;

function Trophy({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 112 112" aria-hidden="true">
      <defs>
        <linearGradient id="gg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e08a" />
          <stop offset=".5" stopColor="#d9a93f" />
          <stop offset="1" stopColor="#a9771f" />
        </linearGradient>
      </defs>
      {/* rays */}
      <g stroke="#d9a93f" strokeWidth="2.4" strokeLinecap="round">
        <path d="M14 22 20 30" /><path d="M98 22 92 30" /><path d="M56 3V10" />
      </g>
      {/* laurels */}
      <g fill="none" stroke="url(#gg-gold)" strokeWidth="3" strokeLinecap="round">
        <path d="M24 38C14 52 18 74 38 86" /><path d="M88 38C98 52 94 74 74 86" />
      </g>
      <g fill="url(#gg-gold)">
        <ellipse cx="19" cy="48" rx="3.4" ry="6" transform="rotate(-25 19 48)" />
        <ellipse cx="20" cy="62" rx="3.4" ry="6" transform="rotate(-10 20 62)" />
        <ellipse cx="27" cy="75" rx="3.4" ry="6" transform="rotate(15 27 75)" />
        <ellipse cx="93" cy="48" rx="3.4" ry="6" transform="rotate(25 93 48)" />
        <ellipse cx="92" cy="62" rx="3.4" ry="6" transform="rotate(10 92 62)" />
        <ellipse cx="85" cy="75" rx="3.4" ry="6" transform="rotate(-15 85 75)" />
      </g>
      {/* handles */}
      <path d="M38 24H28c-2 14 4 24 15 26M74 24h10c2 14-4 24-15 26" fill="none" stroke="url(#gg-gold)" strokeWidth="4" strokeLinecap="round" />
      {/* cup */}
      <path d="M36 16h40v22c0 14-9 24-20 24S36 52 36 38z" fill="url(#gg-gold)" />
      <path d="M56 26l3.4 7 7.6 1-5.5 5.3 1.4 7.7L56 43.3l-6.9 3.7 1.4-7.7L45 34l7.6-1z" fill="#fff4c8" />
      {/* stem + base */}
      <path d="M52 62h8v12h-8z" fill="url(#gg-gold)" />
      <rect x="42" y="74" width="28" height="9" rx="2.5" fill="url(#gg-gold)" />
      <rect x="36" y="83" width="40" height="10" rx="3" fill="#b9852a" />
    </svg>
  );
}

export default function GrowGlobally({ lang = "en" }: { lang?: Lang }) {
  const t = text[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const [scale, setScale] = useState(1);
  const [vis, setVis] = useState(false);
  const root = useRef<HTMLElement>(null);
  const fit = useRef<HTMLDivElement>(null);

  // Stage ko available width ke hisab se scale karo
  useEffect(() => {
    const el = fit.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Screen par aate hi animation chale
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.2) setVis(true);
        else if (!entry.isIntersecting) setVis(false);
      },
      { threshold: [0, 0.2] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

  return (
    <section ref={root} className={`gg${vis ? " gg-vis" : ""}`} dir={dir} aria-labelledby="gg-title">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="gg-in">
        {/* ===== Heading ===== */}
        <div className="gg-top">
          <span className="gg-pill"><i><TrendingUp aria-hidden="true" /></i>{t.pill}</span>
          <h2 id="gg-title">{t.title} <em>{t.gold}</em></h2>
          <p className="gg-desc">{t.desc}</p>
          <span className="gg-bar" aria-hidden="true" />
        </div>

        {/* ===== Roadmap ===== */}
        <div className="gg-fit" ref={fit} style={{ height: STAGE_H * scale, marginTop: -STAGE_PULL * scale }}>
          <div className="gg-stage" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
            <svg className="gg-path" viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
              <path
                className="gg-line"
                pathLength={1}
                d="M145 292C175 292 185 288 202 286C240 280 262 256 294 252C340 250 370 252 418 245C455 238 470 222 503 216C550 210 590 210 628 203C670 196 690 172 727 167C770 162 810 162 851 155C890 148 915 118 960 108C975 105 988 103 1000 102"
              />
              {[[202, 286], [418, 245], [628, 203], [851, 155]].map(([x, y], i) => (
                <circle key={i} className="gg-dot" cx={x} cy={y} r="6" style={delay(0.6 + i * 0.35)} />
              ))}
            </svg>

            {steps.map((s, i) => {
              const last = i === steps.length - 1;
              const Icon = stepIcons[i];
              const top = last ? 15 : s.iy - ICON / 2;
              return (
                <div
                  key={i}
                  className={`gg-step${last ? " gg-s5" : ""}`}
                  style={{ left: s.cx - s.w / 2, top, width: s.w, ...delay(0.15 + i * 0.22) }}
                >
                  {last ? <Trophy className="gg-trophy" /> : <span className="gg-ic"><Icon aria-hidden="true" /></span>}
                  <div className="gg-card" dir={dir}>
                    <h3><b>{i + 1}</b>{t.steps[i][0]}</h3>
                    <p>{t.steps[i][1]}</p>
                  </div>
                  <div className="gg-pf" aria-hidden="true" />
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}