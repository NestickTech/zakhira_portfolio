"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { Boxes, Layers, Package, ShoppingCart, Truck, Warehouse } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

type Lang = "en" | "ar";
const readLang = (): Lang => {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
};
const subscribe = (notify: () => void) => {
  window.addEventListener("lang-change", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("lang-change", notify);
    window.removeEventListener("storage", notify);
  };
};

const text = {
  en: {
    badge: "Industries We Serve", title1: "Built for Every", title2: "Business Type",
    sub: "Zakhira supports a wide range of businesses, including retailers, wholesalers, distributors and warehouses.",
    hub: "Business Management",
    items: [
      ["Retailers", "Grow your retail business with ease."],
      ["Wholesalers", "Manage bulk orders efficiently."],
      ["Distributors", "Streamline distribution and deliveries."],
      ["Warehouses", "Manage inventory smartly."],
    ],
  },
  ar: {
    badge: "القطاعات التي نخدمها", title1: "مصمم لكل", title2: "أنواع الأعمال",
    sub: "تدعم ذخيرة مجموعة واسعة من الأعمال، منها تجار التجزئة والجملة والموزعون والمستودعات.",
    hub: "إدارة الأعمال",
    items: [
      ["تجار التجزئة", "طوّر تجارتك بكل سهولة."],
      ["تجار الجملة", "أدر الطلبات الكبيرة بكفاءة."],
      ["الموزعون", "نظّم التوزيع والتسليم بسهولة."],
      ["المستودعات", "أدر المخزون بذكاء."],
    ],
  },
};

const icons = [ShoppingCart, Warehouse, Truck, Boxes];
// [left %, top %] on the 1080 x 520 stage
const spots = [[36, 0], [5.33, 40.77], [66.67, 40.77], [36, 81.54]];

// Stacked copies of one icon give it depth
const icon3d = (Icon: typeof Package) => (
  <span className="in-3d" aria-hidden="true">
    <Icon className="in-d2" />
    <Icon className="in-d1" />
    <Icon className="in-top" />
  </span>
);

const css = `
  .in{position:relative;overflow:hidden;padding:70px 5vw 48px;background:radial-gradient(circle at 50% 62%,${c.white} 0,${c.cream} 75%);color:${c.ink};font-family:${theme.typography.primary};text-align:center}
  .in-corner{position:absolute;width:188px;height:188px;pointer-events:none}
  .in-tl{top:0;left:0}.in-br{right:0;bottom:0;transform:rotate(180deg)}
  .in-badge{position:relative;display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border:1px solid #fff;border-radius:999px;background:linear-gradient(180deg,#fff 0%,#f7f6f1 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16);color:${c.forestDeep};font-size:13px;font-weight:${theme.typography.displayWeight}}
  .in h2{position:relative;margin:10px 0 6px;color:${c.forestDeep};font-size:2rem;font-weight:${theme.typography.displayWeight};line-height:1.18}
  .in h2 span{color:${c.gold}}
  .in-sub{position:relative;max-width:760px;margin:0 auto;color:${c.muted};font-size:13.5px;line-height:1.6}
  .in-stage{position:relative;max-width:1000px;aspect-ratio:1080/520;margin:16px auto 0;container-type:inline-size;isolation:isolate}
  .in-lines{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none}
  .in-arc{stroke:${c.forest};stroke-width:2;stroke-dasharray:8 7;animation:in-flow 1.2s linear infinite}
  .in-hub{position:absolute;left:41.48%;top:32.31%;display:flex;flex-direction:column;align-items:center;justify-content:center;width:17.04%;aspect-ratio:1;border:.6cqw solid ${c.gold};border-radius:50%;background:radial-gradient(circle at 35% 25%,${c.forest},${c.forestDeep} 70%);box-shadow:inset 0 .4cqw 1cqw rgba(255,255,255,.2),inset 0 -1cqw 2cqw rgba(0,0,0,.35),0 .5cqw 0 #8c6a24,0 2cqw 3cqw rgba(20,45,32,.3),0 0 0 2.4cqw rgba(186,145,61,.08),0 0 0 4.8cqw rgba(186,145,61,.05);color:#fff}
  .in-hub:before,.in-hub:after{position:absolute;z-index:-1;border-radius:50%;content:"";pointer-events:none}
  .in-hub:before{inset:-25%;background:radial-gradient(circle,rgba(230,185,75,.3) 35%,rgba(230,185,75,.1) 55%,transparent 71%);animation:in-glow 1.8s ease-in-out infinite alternate}
  .in-hub:after{inset:-2%;border:.3cqw solid ${c.gold};animation:in-ripple 2.4s ease-out infinite}
  @keyframes in-glow{from{opacity:.4;transform:scale(.95)}to{opacity:.8;transform:scale(1.04)}}
  @keyframes in-ripple{from{opacity:.25;transform:scale(1)}to{opacity:0;transform:scale(1.3)}}
  .in-hub b{font-size:2.7cqw;line-height:1.2}
  .in-hub small{font-size:1.1cqw}
  .in-hub small:after{display:block;width:3cqw;height:.3cqw;margin:.8cqw auto 0;background:${c.gold};content:""}
  /* Icons chhote kiye: card icon 3.3 -> 2.6cqw, center icon 4.5 -> 3.3cqw */
  .in-3d{position:relative;display:block;width:2.6cqw;height:2.6cqw}
  .in-3d svg{position:absolute;inset:0;width:100%;height:100%;stroke-width:2}
  .in-d2{color:#4d3608;translate:.28cqw .36cqw;filter:blur(.12cqw)}
  .in-d1{color:#a57a22;translate:.14cqw .18cqw}
  .in-top{color:#ffe29a}
  .in-hub .in-3d{width:3.3cqw;height:3.3cqw;margin-bottom:.6cqw}
  .in-list{margin:0;padding:0;list-style:none}
  .in-item{position:absolute;width:28%;height:18.46%;opacity:0;translate:0 20px;transition:opacity .6s ease var(--d),translate .6s ease var(--d)}
  .in-in .in-item{opacity:1;translate:none}
  .in-card{display:flex;align-items:center;gap:1.3cqw;height:100%;padding:0 2.4cqw 0 .6cqw;padding-inline:.6cqw 2.4cqw;border:1px solid #f0e4c8;border-radius:999px;background:linear-gradient(#fff,${c.cream});box-shadow:inset 0 2px 0 #fff,0 .5cqw 0 #eadbb6,0 1.6cqw 2.4cqw rgba(60,45,10,.16);text-align:start;transition:translate .3s ease}
  .in-card:hover{translate:0 -.6cqw}
  .in-orb{display:grid;place-items:center;width:6.6cqw;height:6.6cqw;flex:none;border:.4cqw solid ${c.gold};border-radius:50%;background:radial-gradient(circle at 35% 25%,${c.forest},${c.forestDeep} 70%);box-shadow:inset 0 .3cqw .6cqw rgba(255,255,255,.25),inset 0 -.8cqw 1.2cqw rgba(0,0,0,.4),0 .45cqw 0 #8c6a24,0 1cqw 1.4cqw rgba(20,45,32,.35)}
  .in-card:hover .in-3d{animation:in-turn .8s ease}
  .in-card>div{padding-inline-start:1.3cqw;border-inline-start:2px solid ${c.forest}}
  .in-card h3{margin:0 0 .4cqw;color:${c.forestDeep};font-size:1.7cqw}
  .in-card p{margin:0;color:${c.ink};font-size:1.3cqw;line-height:1.4}
  @keyframes in-flow{to{stroke-dashoffset:-15}}
  @keyframes in-turn{to{transform:rotateY(360deg)}}
  @media(max-width:760px){
    .in{padding:70px 20px 48px}
    .in-corner{width:96px;height:96px}
    .in-stage{aspect-ratio:auto;container-type:normal;display:flex;flex-direction:column;align-items:center;gap:24px}
    .in-lines{display:none}
    .in-hub{position:relative;left:auto;top:auto;width:140px;border-width:4px;box-shadow:0 5px 0 #8c6a24,0 12px 24px rgba(20,45,32,.3)}
    .in-hub b{font-size:23px}.in-hub small{font-size:11px}
    .in-hub small:after{width:28px;height:3px;margin-top:6px}
    .in-3d{width:20px;height:20px}.in-hub .in-3d{width:30px;height:30px}
    .in-d2{translate:2px 2px;filter:blur(.6px)}.in-d1{translate:1px 1px}
    .in-list{display:grid;gap:18px;width:100%;max-width:320px}
    .in-item{position:static;width:100%;height:82px}
    .in-card{gap:10px;padding-inline:8px 18px;box-shadow:0 4px 0 #eadbb6,0 10px 18px rgba(60,45,10,.16)}
    .in-orb{width:56px;height:56px;border-width:4px}
    .in-card>div{padding-inline-start:12px}
    .in-card h3{font-size:15px}.in-card p{font-size:12px}
  }
  @media(prefers-reduced-motion:reduce){.in *,.in-hub:before,.in-hub:after{animation:none!important;transition:none!important}}
`;

const corner = (className: string) => (
  <svg className={`in-corner ${className}`} viewBox="0 0 220 220" aria-hidden="true">
    <path d="M0 0H210C110 20 40 90 0 210Z" fill={c.gold} />
    <path d="M0 0H170C90 16 30 72 0 170Z" fill={c.forestDeep} />
  </svg>
);

export default function IndustriesSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle("in-in", entry.isIntersecting);
    }, { threshold: 0.15 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section ref={ref} className="in" id="industries" dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="in-heading">
        {corner("in-tl")}
        {corner("in-br")}
        <span className="in-badge"><Layers size={16} aria-hidden="true" /> {t.badge}</span>
        <h2 id="in-heading">{t.title1} <span>{t.title2}</span></h2>
        <p className="in-sub">{t.sub}</p>

        <div className="in-stage">
          <svg className="in-lines" viewBox="0 0 1080 520" aria-hidden="true">
            <marker id="in-head" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M0 0L10 5L0 10Z" fill={c.forest} />
            </marker>
            {["M745 48C830 66 885 105 898 190", "M895 330C870 405 815 455 740 472", "M330 472C255 455 200 405 182 330", "M180 190C192 115 245 66 318 48"].map((d) => (
              <path key={d} className="in-arc" d={d} markerEnd="url(#in-head)" />
            ))}
            <path d="M540 114v54M540 352v54M372 260h76M632 260h76" stroke={c.forest} strokeWidth="3" />
            {[[540, 114], [540, 406], [372, 260], [708, 260]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={c.white} stroke={c.gold} strokeWidth="4" />
            ))}
          </svg>

          <div className="in-hub">
            {icon3d(Package)}
            <b>Zakhira</b>
            <small>{t.hub}</small>
          </div>

          <ul className="in-list">
            {t.items.map(([title, body], i) => {
              const [x, y] = spots[i];
              return (
                <li className="in-item" key={i} style={{ left: `${lang === "ar" ? 72 - x : x}%`, top: `${y}%`, "--d": `${i * 0.15}s` } as CSSProperties}>
                  <div className="in-card">
                    <span className="in-orb">{icon3d(icons[i])}</span>
                    <div><h3>{title}</h3><p>{body}</p></div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}