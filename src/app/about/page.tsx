"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { BookOpen, CheckCircle2, Monitor, Smartphone, Tablet } from "lucide-react";
import theme from "../lib/theme";

import MissionVision from "./MissionVision";

import Testimonials from "./Testimonials";

import CtaSection from "../components/CtaSection";
import IndustriesSection from "../components/IndustriesSection";
import GrowGlobally from "../features/GrowGlobally";

const c = theme.colors;

type Lang = "en" | "ar";

const read = (key: string) => {
  try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
};
const subscribe = (notify: () => void) => {
  window.addEventListener("lang-change", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("lang-change", notify);
    window.removeEventListener("storage", notify);
  };
};
const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => "");

// Hero ka background: public/about/ab.png (na mile to cream color dikhega)
const BG_IMG = "/about/ab.png";
// Right side ki image: public/about/hright.png
const RIGHT_IMG = "/about/hright.png";

// Orbit ki zaban cards: glyph apni script mein, name har zaban mein
const langCards = [
  { glyph: "عربي", angle: 45, name: { en: "Arabic", ar: "العربية" } },
  { glyph: "اردو", angle: 135, name: { en: "Urdu", ar: "الأردية" } },
  { glyph: "Aa", angle: 225, name: { en: "English", ar: "الإنجليزية" } },
  { glyph: "हिंदी", angle: 315, name: { en: "Hindi", ar: "الهندية" } },
];

const text = {
  en: {
    badge: "About Zakhira", title: "About", highlight: "Zakhira",
    p1: "Zakhira brings sales, stock, purchases, accounting and reports together in one reliable platform.",
    p2: "Arabic and English support helps every team manage work with ease.",
    desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", all: "Accessible on All Devices",
  },
  ar: {
    badge: "عن ذخيرة", title: "عن", highlight: "ذخيرة",
    p1: "تجمع ذخيرة المبيعات والمخزون والمشتريات والمحاسبة والتقارير في منصة واحدة موثوقة.",
    p2: "ويدعم النظام العربية والإنجليزية لتسهيل العمل على جميع أفراد الفريق.",
    desktop: "سطح المكتب", tablet: "الجهاز اللوحي", mobile: "الجوال", all: "متاح على جميع الأجهزة",
  },
};

const css = `
  .ab{position:relative;isolation:isolate;width:100%;min-width:0;overflow-x:clip;margin-top:-72px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .ab *{box-sizing:border-box}
  .ab p{margin:0;color:${c.muted};font-size:14px;line-height:1.6}
  .ab a{cursor:pointer}

  /* Hero (top gap = Pricing / Features jaisa: 132px, mobile 144px) */
  .ah{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:26px;min-height:100vh;min-height:100svh;padding:132px max(20px,calc((100% - 1100px) / 2)) 40px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary};text-align:center}
  .ah::before{content:"";position:absolute;inset:0;z-index:-1;background:url(${BG_IMG}) center/cover no-repeat,${c.cream}}
  .ah::after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 70% 55% at 50% 32%,${c.cream} 0%,transparent 100%);opacity:.8}
  .ah-top>*{animation:ah-rise .8s cubic-bezier(.2,.8,.2,1) both}
  .ah-top>h1{animation-delay:.1s}.ah-top>.ah-text{animation-delay:.2s}
  .ah-row,.ah-pill{animation:ah-rise .9s cubic-bezier(.2,.8,.2,1) .3s both}

  /* Heading (sizes Contact page jaise) */
  .ah-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12.5px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 14px 22px rgba(20,45,32,.18)}
  .ah-badge svg{width:15px;height:15px;color:${c.green}}
  .ah h1{margin:16px 0 12px;color:${c.forestDeep};font-size:clamp(27px,3.2vw,42px);font-weight:750;letter-spacing:-.035em;line-height:1.15}
  .ah h1 em{position:relative;display:inline-block;font-style:normal}
  .ah h1 em::after{content:"";position:absolute;right:12%;bottom:-8px;left:12%;height:3px;border-radius:3px;background:${c.forest}}
  .ab[dir=rtl] .ah h1{letter-spacing:0;line-height:1.4}
  .ah-text{display:grid;gap:12px;max-width:780px;margin:0 auto}
  .ah-text p{margin:0;color:${c.ink};font-size:14px;line-height:1.7}

  /* Orbit + devices */
  .ah-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:40px;align-items:center;width:100%;max-width:1020px;margin:0 auto}
  .ah-scene{--size:min(86vw,400px);--r:calc(var(--size) * .39);position:relative;width:var(--size);aspect-ratio:1;margin:0 auto}
  .ah-glow{position:absolute;inset:14%;border-radius:50%;background:radial-gradient(circle,rgba(10,122,90,.22),transparent 68%)}
  .ah-line{position:absolute;left:50%;top:50%;width:calc(var(--r) * 2);height:calc(var(--r) * 2);translate:-50% -50%;border:2px solid rgba(201,162,77,.75);border-radius:50%;box-shadow:0 0 18px rgba(201,162,77,.35),inset 0 0 18px rgba(201,162,77,.18)}
  .ah-line::after{content:"";position:absolute;inset:10px;border:1px dashed rgba(201,162,77,.5);border-radius:50%}
  .ah-globe{position:absolute;left:50%;top:50%;width:46%;height:46%;translate:-50% -50%;filter:drop-shadow(0 16px 16px rgba(4,59,45,.32));animation:ah-bob 6s ease-in-out infinite}
  .ah-ring{position:absolute;inset:0;animation:ah-spin 30s linear infinite}
  .ah-slot{position:absolute;left:50%;top:50%;width:0;height:0;transform:rotate(var(--a)) translateY(calc(var(--r) * -1))}
  .ah-up{transform:rotate(calc(var(--a) * -1))}
  .ah-chip{position:absolute;left:0;top:0;translate:-50% -50%;display:grid;gap:1px;min-width:98px;padding:8px 12px;border:1px solid rgba(201,162,77,.55);border-radius:16px;background:linear-gradient(145deg,#fff 0%,#fff 58%,#f5f3ec 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 0 rgba(20,45,32,.07),0 3px 0 #e5e2d9,0 8px 14px rgba(20,45,32,.17);animation:ah-unspin 30s linear infinite}
  .ah-chip b{color:${c.forestDeep};font-size:20px;font-weight:700;line-height:1.3}
  .ah-chip small{color:${c.muted};font-size:11px;font-weight:600}
  .ah-scene:hover .ah-ring,.ah-scene:hover .ah-chip{animation-play-state:paused}
  .ah-devices{display:grid;place-items:center;animation:ah-image-pulse 5s ease-in-out 1s infinite}
  .ah-devices img{width:100%;max-width:560px;height:auto;filter:drop-shadow(0 18px 22px rgba(20,45,32,.18));animation:ah-rise .8s cubic-bezier(.2,.8,.2,1) both}

  /* Bottom pill */
  .ah-pill{display:inline-flex;align-items:stretch;align-self:center;overflow:hidden;border:1px solid rgba(201,162,77,.6);border-radius:999px;background:linear-gradient(180deg,#fffdf6 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,0 4px 10px rgba(20,45,32,.1)}
  .ah-pill span{display:flex;align-items:center;gap:8px;padding:10px 20px;color:${c.forestDeep};font-size:12px;font-weight:600}
  .ah-pill span+span{border-inline-start:1px solid rgba(201,162,77,.45)}
  .ah-pill svg{width:16px;height:16px}
  .ah-pill .ok{margin:3px;border:0!important;border-radius:999px;background:${c.forest};color:${c.white}}

  /* Content centered above; orbit left and image right below */
  @media(min-width:901px){
    .ah{display:flex;flex-direction:column;gap:16px;min-height:calc(100svh - 32px);padding-bottom:24px;text-align:center}
    .ah-top{text-align:center}
    .ah-text{margin:0 auto}
    .ah-row{direction:ltr;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:56px;width:100%;max-width:1020px;margin:-12px auto 0}
    .ah-scene{--size:min(22vw,280px);margin:0 auto}
    .ah-devices img{max-width:560px}
  }

  @keyframes ah-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes ah-spin{to{transform:rotate(360deg)}}
  @keyframes ah-unspin{to{transform:rotate(-360deg)}}
  @keyframes ah-bob{50%{transform:translateY(-6px)}}
  @keyframes ah-image-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}
  @media(prefers-reduced-motion:reduce){
    .ab *,.ab *::before{animation:none!important;transition:none!important}
  }
  @media(max-width:1000px){
    .ab{margin-top:-84px}
    .ah{padding-top:144px}
  }
  @media(max-width:900px){
    .ah-row{grid-template-columns:1fr;gap:28px}
  }
  @media(max-width:560px){
    .ah-pill{flex-wrap:wrap;justify-content:center;border-radius:24px}
    .ah-pill span{padding:9px 14px}
    .ah-chip{min-width:92px;padding:8px 10px}
    .ah-chip b{font-size:18px}
  }
`;

export default function AboutPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];

  // Right image ho to dikhao, warna us jagah khali rahe
  const [hasImg, setHasImg] = useState(false);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setHasImg(true);
    img.src = RIGHT_IMG;
  }, []);

  return (
    <main className="ab" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* Hero */}
      <header className="ah">
        <div className="ah-top">
          <span className="ah-badge relative top-4"><BookOpen strokeWidth={2.4} aria-hidden="true" /> {t.badge}</span>
          <h1 className="relative top-4">{t.title} <em>{t.highlight}</em></h1>
          <div className="ah-text relative top-4">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>
        </div>

        <div className="ah-row">
          {/* Left: globe aur uske ird-gird ghoomti zabanein */}
          <div className="ah-scene" aria-hidden="true">
            <div className="ah-glow" />
            <div className="ah-line" />

            <svg className="ah-globe" viewBox="0 0 200 200">
              <defs>
                <radialGradient id="ah-g" cx="35%" cy="30%" r="80%">
                  <stop offset="0" stopColor="#35b085" />
                  <stop offset=".55" stopColor="#0a6a50" />
                  <stop offset="1" stopColor="#043b2d" />
                </radialGradient>
                <radialGradient id="ah-shine" cx="30%" cy="25%" r="45%">
                  <stop offset="0" stopColor="#fff" stopOpacity=".5" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </radialGradient>
                <clipPath id="ah-clip"><circle cx="100" cy="100" r="92" /></clipPath>
              </defs>
              <circle cx="100" cy="100" r="92" fill="url(#ah-g)" />
              <g clipPath="url(#ah-clip)">
                <g fill="rgba(255,255,255,.24)">
                  <path d="M30 60 C45 40 75 38 85 55 C90 70 75 85 62 92 C52 100 45 88 38 80 C32 72 28 66 30 60 Z" />
                  <path d="M70 105 C82 102 92 112 90 128 C88 145 78 160 70 158 C62 150 62 125 70 105 Z" />
                  <path d="M110 55 C125 50 140 58 138 70 C150 80 148 105 140 125 C132 145 120 150 114 138 C106 120 112 100 104 85 C100 70 102 60 110 55 Z" />
                  <path d="M142 50 C160 45 180 60 178 80 C176 95 160 100 150 92 C142 84 138 62 142 50 Z" />
                </g>
                <g fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="1">
                  <ellipse cx="100" cy="100" rx="92" ry="30" />
                  <ellipse cx="100" cy="100" rx="92" ry="62" />
                  <ellipse cx="100" cy="100" rx="30" ry="92" />
                  <ellipse cx="100" cy="100" rx="62" ry="92" />
                  <line x1="8" y1="100" x2="192" y2="100" />
                  <line x1="100" y1="8" x2="100" y2="192" />
                </g>
              </g>
              <circle cx="100" cy="100" r="92" fill="url(#ah-shine)" />
            </svg>

            <div className="ah-ring">
              {langCards.map((l) => (
                <div className="ah-slot" key={l.name.en} style={{ "--a": `${l.angle}deg` } as CSSProperties}>
                  <div className="ah-up">
                    <div className="ah-chip">
                      <b>{l.glyph}</b>
                      <small>{l.name[lang]}</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: devices ki image */}
          <div className="ah-devices">
            {hasImg && <img src={RIGHT_IMG} alt="" />}
          </div>
        </div>

        <div className="ah-pill">
          <span><Monitor aria-hidden="true" /> {t.desktop}</span>
          <span><Tablet aria-hidden="true" /> {t.tablet}</span>
          <span><Smartphone aria-hidden="true" /> {t.mobile}</span>
          <span className="ok"><CheckCircle2 aria-hidden="true" /> {t.all}</span>
        </div>
      </header>

      <MissionVision />
      <IndustriesSection />
      <GrowGlobally lang={lang} />
      <Testimonials />
      <CtaSection/>
    </main>
  );
}
