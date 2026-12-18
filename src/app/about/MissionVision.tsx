"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { Eye, Sprout, Target } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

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

// Scroll par element andar aata hai (sirf ek baar)
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("in");
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const text = {
  en: {
    badge: "Mission & Vision", title: "Our Mission & Vision",
    sub: "Our commitment is to simplify inventory management and empower businesses with smart, reliable, and easy-to-use solutions.",
    mission: "Our Mission", missionText: "To provide innovative, efficient inventory management for every business. We help teams track stock, organize sales and purchases, simplify daily workflows, and use clear, reliable information to make confident decisions as they grow.",
    vision: "Our Vision", visionText: "To become the most trusted inventory management platform worldwide. We envision businesses of every size using simple, connected tools to work with clarity, serve customers better, adapt to change, and build sustainable growth with confidence.",
  },
  ar: {
    badge: "المهمة والرؤية", title: "مهمتنا ورؤيتنا",
    sub: "التزامنا هو تبسيط إدارة المخزون وتمكين الشركات بحلول ذكية وموثوقة وسهلة الاستخدام.",
    mission: "مهمتنا", missionText: "تقديم حلول مبتكرة وفعّالة لإدارة المخزون لكل الشركات. نساعد الفرق على متابعة المنتجات وتنظيم المبيعات والمشتريات وتبسيط سير العمل اليومي، والاستفادة من معلومات واضحة وموثوقة لاتخاذ قرارات واثقة أثناء النمو.",
    vision: "رؤيتنا", visionText: "أن نصبح منصة إدارة المخزون الأكثر ثقة في العالم. نطمح إلى تمكين الشركات من مختلف الأحجام بأدوات بسيطة ومترابطة تساعدها على العمل بوضوح وخدمة عملائها بشكل أفضل والتكيف مع التغيير وتحقيق نمو مستدام بثقة.",
  },
};

const css = `
  .mv-wrap{padding:36px 5vw 48px;background:radial-gradient(circle at 50% 65%,${c.white} 0,${c.cream} 70%);color:${c.ink};font-family:${theme.typography.primary};text-align:center}
  .mv-wrap *{box-sizing:border-box}
  .mv-wrap p{margin:0;color:${c.muted};font-size:12px;line-height:1.5}

  /* ModulesSection-style scroll reveal */
  .mv-reveal{opacity:1;transform:none}
  .mv-wrap .mv-head>*{opacity:0;translate:-60vw 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
  .mv-wrap[dir=rtl] .mv-head>*{translate:60vw 0}
  .mv-wrap.in .mv-head>*{opacity:1;translate:none}

  /* Head: pricing wale hero jaisa */
  .mv-head h2{transition-delay:.12s}.mv-head .mv-lead{transition-delay:.24s}.mv-head .mv-line{transition-delay:.36s}
  .mv-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border-radius:999px;background:linear-gradient(180deg,#fff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12px;font-weight:${theme.typography.displayWeight};box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 14px 22px rgba(20,45,32,.18)}
  .mv-badge svg{width:15px;height:15px;color:${c.gold}}
  .mv-wrap h2{margin:14px auto 10px;color:${c.forestDeep};font-size:1.75rem;font-weight:${theme.typography.displayWeight};letter-spacing:-.025em;line-height:1.2}
  .mv-wrap[dir=rtl] h2{letter-spacing:0;line-height:1.4}
  .mv-wrap p.mv-lead{max-width:560px;margin:0 auto;color:${c.muted};font-size:14px;line-height:1.5}
  .mv-line{display:block;width:90px;height:3px;margin:14px auto 0;border-radius:3px;background:${c.gold};transform-origin:center}
  .mv-wrap.in .mv-head>.mv-line{animation-name:mv-grow}

  /* Cards: pricing card jaisi */
  .mv-cards{display:grid;grid-template-columns:1fr 1fr;gap:5rem;max-width:900px;margin:30px auto 0;text-align:start}
  .mv-card{position:relative;overflow:hidden;display:block;min-height:184px;padding:24px 20px;border:1px solid ${c.white};border-radius:20px;background:linear-gradient(150deg,${c.white},${c.cream});box-shadow:${e.surface};opacity:0;transform:translateX(var(--from));transition:opacity 1s ease var(--d),transform 1.3s cubic-bezier(.16,1,.3,1) var(--d),box-shadow .3s ease}
  .mv-cards.in .mv-card{opacity:1;transform:none}
  .mv-card:hover,.mv-cards.in .mv-card:hover{transform:translateY(-4px);box-shadow:${e.surface},0 16px 28px rgba(20,45,32,.14)}

  /* neeche kone ka green + gold swoosh */
  .mv-card::before,.mv-card::after{content:"";position:absolute;inset-inline-end:0;bottom:0;pointer-events:none;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .mv-card::before{width:46%;height:62%;background:linear-gradient(120deg,rgba(201,162,77,0) 40%,rgba(201,162,77,.75) 100%);opacity:.5;clip-path:polygon(0 100%,100% 0,100% 100%)}
  .mv-card::after{width:24%;height:34%;background:linear-gradient(135deg,${c.forest} 0%,${c.forestDeep} 100%);clip-path:polygon(0 100%,100% 0,100% 100%)}
  .mv-card:hover::after{transform:scale(1.15);transform-origin:100% 100%}
  .mv-wrap[dir=rtl] .mv-card::before,.mv-wrap[dir=rtl] .mv-card::after{transform:scaleX(-1)}
  .mv-wrap[dir=rtl] .mv-card:hover::after{transform:scaleX(-1) scale(1.15);transform-origin:0 100%}

  .mv-ico{position:relative;z-index:1;display:inline-grid;flex:none;place-items:center;width:34px;height:34px;border-radius:11px;background:linear-gradient(180deg,#0a6a50 0%,${c.forest} 100%);color:${c.white};box-shadow:inset 0 2px 0 rgba(255,255,255,.2),0 3px 6px rgba(20,45,32,.2);transition:transform .4s cubic-bezier(.34,1.3,.64,1)}
  .mv-ico svg{width:17px;height:17px}
  .mv-cards.in .mv-ico{animation:mv-pop .6s cubic-bezier(.2,.8,.2,1) calc(var(--d) + .25s) backwards}
  .mv-card:hover .mv-ico{transform:scale(1.08) rotate(-4deg)}
  .mv-body{position:relative;z-index:1;width:100%;min-width:0;text-align:center;opacity:0;transform:translateY(10px);transition:opacity .7s ease calc(var(--d) + .22s),transform .7s cubic-bezier(.2,.8,.2,1) calc(var(--d) + .22s)}
  .mv-cards.in .mv-body{opacity:1;transform:translateY(0)}
  .mv-card h3{display:flex;align-items:center;justify-content:center;gap:9px;margin:0 0 9px;color:${c.forestDeep};font-size:15.5px;font-weight:${theme.typography.displayWeight};line-height:1.25}
  .mv-card p{max-width:440px;margin:0 auto;font-size:12.5px;line-height:1.5}

  @keyframes mv-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes mv-pop{from{opacity:0;transform:translateY(10px) scale(.9)}}
  @keyframes mv-grow{from{opacity:0;transform:scaleX(0)}}
  @media(prefers-reduced-motion:reduce){
    .mv-wrap *,.mv-wrap *::before,.mv-wrap *::after{animation:none!important;transition:none!important}
    .mv-reveal,.mv-wrap .mv-head>*,.mv-card,.mv-body{opacity:1;transform:none;translate:none!important}
  }
  @media(min-width:640px){
    .mv-wrap h2{font-size:2rem}
    .mv-wrap p.mv-lead{font-size:15px}
    .mv-cards{max-width:900px}
  }
  @media(max-width:640px){
    .mv-cards{grid-template-columns:1fr;max-width:440px;gap:5rem}
  }
  @media(min-width:1024px){.mv-wrap h2{font-size:2.125rem}.mv-cards{max-width:900px}}
  @media(max-width:480px){
    .mv-card{flex-direction:column;align-items:flex-start;gap:10px;padding:16px 14px}
  }
`;

export default function MissionVision() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const ref = useReveal<HTMLElement>();
  const cardsRef = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="mv-wrap mv-reveal" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="mv-head">
        <span className="mv-badge"><Sprout strokeWidth={2.4} aria-hidden="true" /> {t.badge}</span>
        <h2>{t.title}</h2>
        <p className="mv-lead">{t.sub}</p>
        <span className="mv-line" aria-hidden="true" />
      </div>
      <div ref={cardsRef} className="mv-cards">
        <div className="mv-card" style={{ "--d": "0s", "--from": lang === "ar" ? "60vw" : "-60vw" } as CSSProperties}>
          <div className="mv-body">
            <h3><span className="mv-ico"><Target strokeWidth={2} aria-hidden="true" /></span>{t.mission}</h3>
            <p>{t.missionText}</p>
          </div>
        </div>
        <div className="mv-card" style={{ "--d": ".15s", "--from": lang === "ar" ? "-60vw" : "60vw" } as CSSProperties}>
          <div className="mv-body">
            <h3><span className="mv-ico"><Eye strokeWidth={2} aria-hidden="true" /></span>{t.vision}</h3>
            <p>{t.visionText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
