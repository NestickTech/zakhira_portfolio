"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { BarChart3, Headphones, ShieldCheck, Star, Zap } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

const text = {
  en: {
    badge: "Why Choose Zakhira?",
    title1: "Smart Choice for",
    title2: "Growing Businesses",
    sub: "A complete business management solution designed to help you work smarter, save time and achieve more.",
    alt: "Business owner using Zakhira on a laptop",
    items: [
      ["Simple & Easy to Use", "Get started quickly with an intuitive and user-friendly interface."],
      ["Organized Business Management", "Keep all your business records in one organized platform."],
      ["Customer Support & Training", "Get expert support whenever you need help."],
      ["Better Business Insights", "Make smarter decisions with powerful reports and analytics."],
    ],
  },
  ar: {
    badge: "لماذا تختار ذخيرة؟",
    title1: "الخيار الذكي",
    title2: "للأعمال المتنامية",
    sub: "حل متكامل لإدارة الأعمال يساعدك على العمل بذكاء وتوفير الوقت وتحقيق المزيد.",
    alt: "صاحب عمل يستخدم ذخيرة على حاسوبه المحمول",
    items: [
      ["بسيط وسهل الاستخدام", "ابدأ بسرعة مع واجهة واضحة وسهلة الاستخدام."],
      ["إدارة أعمال منظمة", "احتفظ بجميع سجلات عملك في منصة واحدة منظمة."],
      ["دعم العملاء والتدريب", "احصل على دعم الخبراء متى احتجت إلى المساعدة."],
      ["رؤى أفضل للأعمال", "اتخذ قرارات أذكى بتقارير وتحليلات قوية."],
    ],
  },
};

const icons = [Zap, ShieldCheck, Headphones, BarChart3];
// How far each row sits along the curve (px)
const offsets = [48, 68, 40, 0];

type Lang = "en" | "ar";

function readLang(): Lang {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("lang-change", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("lang-change", notify);
    window.removeEventListener("storage", notify);
  };
}

export default function WhyChooseSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);

  // Animations replay every time a block scrolls into view
  useEffect(() => {
    const blocks = ref.current?.querySelectorAll(".why-anim");
    if (!blocks) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.2) entry.target.classList.add("why-in");
        else if (!entry.isIntersecting) entry.target.classList.remove("why-in");
      });
    }, { threshold: [0, 0.2] });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="why" id="why" dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="why-heading">
      <style jsx global>{`
        .why{overflow:hidden;padding:40px 5vw;background:linear-gradient(135deg,${c.white},${c.cream});color:${c.ink};font-family:${theme.typography.primary}}
        .why-wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);align-items:center;gap:32px;max-width:1060px;margin:0 auto}
        .why-media{position:relative;isolation:isolate}
        .why-media img{position:relative;left:1rem;display:block;width:100%;height:auto}
        .why-circle{position:absolute;z-index:-1;top:16%;left:6%;width:68%;aspect-ratio:1;border-radius:50%;background:linear-gradient(145deg,${c.green},${c.mint} 75%);opacity:.55}
        .why-dots{position:absolute;z-index:-1;top:4%;left:4%;width:80px;height:52px;background:radial-gradient(${c.gold} 2px,transparent 2.5px) 0 0/16px 16px;opacity:.45}
        .why-spark{position:absolute;top:13%;left:9%;width:44px;height:44px}
        .why-media{opacity:0;translate:-60px 0;transition:opacity 1s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
        .why-head>*{opacity:0;translate:0 24px;transition:opacity .7s ease,translate .9s cubic-bezier(.16,1,.3,1)}
        .why-head h2{transition-delay:.1s}.why-head p{transition-delay:.2s}
        .why-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border:1px solid #fff;border-radius:999px;background:linear-gradient(180deg,#fff 0%,#f6f6f4 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16);color:${c.forestDeep};font-size:13px;font-weight:${theme.typography.displayWeight}}
        .why h2{margin:14px 0 10px;color:${c.forestDeep};font-size:2rem;font-weight:${theme.typography.displayWeight};line-height:1.18;letter-spacing:-.025em}
        .why h2 span{display:block}
        .why h2 span+span{color:${c.gold}}
        .why-head p{max-width:460px;margin:0;color:${c.muted};font-size:13.5px;line-height:1.55}
        .why-head p:after{display:block;width:90px;height:3px;margin-top:10px;border-radius:3px;background:${c.gold};content:""}
        .why-list{position:relative;display:grid;grid-auto-rows:80px;margin:14px 0 0;padding:0;list-style:none}
        .why-curve{position:absolute;top:0;inset-inline-start:0;width:140px;height:320px;overflow:visible}
        .why-item{position:relative;display:flex;align-items:center;gap:16px;margin-inline-start:calc(var(--o) + 56px);opacity:0;translate:50px 0;transition:opacity .7s ease var(--d),translate .9s cubic-bezier(.16,1,.3,1) var(--d)}
        .why-item:before{position:absolute;top:50%;inset-inline-end:100%;width:40px;height:1px;background:${c.gold};content:""}
        .why-item:after{position:absolute;top:50%;inset-inline-start:-50px;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:${c.gold};box-shadow:0 0 0 4px rgba(186,145,61,.2);content:""}
        .why-icon{display:grid;width:56px;height:56px;flex:none;place-items:center;border-radius:50%;background:linear-gradient(145deg,${c.white},${c.creamDeep});box-shadow:${e.icon};color:${c.forest};transition:scale .3s ease}
        .why-item:hover .why-icon{scale:1.07}
        .why-icon svg{filter:drop-shadow(1px 2px 0 rgba(186,145,61,.55))}
        .why-item h3{margin:0 0 3px;color:${c.forestDeep};font-size:15px;font-weight:${theme.typography.displayWeight};line-height:1.3}
        .why-item p{max-width:280px;margin:0;font-size:12px;line-height:1.45}
        .why-in.why-media,.why-in.why-head>*,.why-in .why-item{opacity:1;translate:none}
        .why[dir=rtl] .why-media{translate:60px 0}
        .why[dir=rtl] .why-media.why-in{translate:none}
        .why[dir=rtl] .why-item{translate:-50px 0}
        .why[dir=rtl] .why-in .why-item{translate:none}
        .why[dir=rtl] .why-curve{transform:scaleX(-1)}
        .why[dir=rtl] h2{letter-spacing:0;line-height:1.45}
        @media(max-width:900px){.why-wrap{grid-template-columns:1fr;max-width:560px}.why h2{font-size:1.75rem}}
        @media(max-width:560px){
          .why{padding:36px 20px}
          .why h2{font-size:1.6rem}
          .why-curve,.why-item:before,.why-item:after{display:none}
          .why-list{grid-auto-rows:auto;gap:18px;margin-top:22px}
          .why-item{margin-inline-start:0}
          .why-icon{width:50px;height:50px}
        }
        @media(prefers-reduced-motion:reduce){.why .why-media,.why .why-head>*,.why .why-item{opacity:1;translate:none!important;transition:none}}
      `}</style>

      <div className="why-wrap">
        <div className="why-media why-anim">
          <span className="why-circle" aria-hidden="true" />
          <span className="why-dots" aria-hidden="true" />
          <svg className="why-spark" viewBox="0 0 48 48" aria-hidden="true">
            <path d="M6 36l18 5M12 18l16 14M34 6l5 18" stroke={c.gold} strokeWidth="5" strokeLinecap="round" />
          </svg>
          {/* public/hero/why.png */}
          <Image src="/hero/why2.png" alt={t.alt} width={900} height={800} sizes="(max-width: 900px) 100vw, 55vw" />
        </div>

        <div>
          <div className="why-head why-anim">
            <span className="why-badge"><Star size={17} aria-hidden="true" /> {t.badge}</span>
            <h2 id="why-heading">
              <span>{t.title1} </span>
              <span>{t.title2}</span>
            </h2>
            <p>{t.sub}</p>
          </div>

          <ul className="why-list why-anim">
            <svg className="why-curve" viewBox="0 0 140 336" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d="M60 42C72 66 80 96 80 126S62 182 52 210 30 282 12 294" stroke={c.gold} strokeWidth="1.5" />
            </svg>
            {t.items.map(([title, body], i) => {
              const Icon = icons[i];
              return (
                <li className="why-item" key={i} style={{ "--o": `${offsets[i]}px`, "--d": `${i * 0.15}s` } as CSSProperties}>
                  <span className="why-icon" aria-hidden="true"><Icon size={26} strokeWidth={2.4} /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}