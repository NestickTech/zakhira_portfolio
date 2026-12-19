"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ArrowRight, Play } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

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

const text = {
  en: {
    badge: "How It Works", title1: "Get Started in 5", title2: "Simple Steps",
    sub: "From setup to growth, Zakhira makes business management effortless.", cta: "Start Now",
    steps: [
      ["Set Up", "Add products, customers and vendors.", "Business set up"],
      ["Sell", "Create quotations and invoices.", "Invoice created"],
      ["Collect", "Record payments and update status.", "Payment received"],
      ["Restock", "Record purchases and update stock.", "Stock updated"],
      ["Review", "Check dashboards and reports.", "Report ready"],
    ],
  },
  ar: {
    badge: "كيف يعمل", title1: "ابدأ في 5", title2: "خطوات بسيطة",
    sub: "من الإعداد إلى النمو، ذخيرة تجعل الإدارة سهلة.", cta: "ابدأ الآن",
    steps: [
      ["الإعداد", "أضف المنتجات والعملاء والموردين.", "تم الإعداد"],
      ["البيع", "أنشئ عروض الأسعار والفواتير.", "تم إنشاء الفاتورة"],
      ["التحصيل", "سجّل المدفوعات وحدّث الحالة.", "تم استلام الدفعة"],
      ["إعادة التخزين", "سجّل المشتريات وحدّث المخزون.", "تم تحديث المخزون"],
      ["المراجعة", "راجع لوحات التحكم والتقارير.", "التقرير جاهز"],
    ],
  },
};

// Traced from the design on an 800 x 420 stage: [centre x, disc y, card top]
const points = [[64, 310, 130], [232, 220, 45], [400, 350, 162], [568, 200, 18], [736, 345, 138]];
// The four pipes the workflow travels through
const pipes = [
  "M97 300C127 245 174 235 209 228",
  "M274 232C354 250 308 325 368 345",
  "M438 345C538 320 667 260 592 208",
  "M602 215C692 245 612 320 702 340",
];

const check = (
  <g className="hw-check">
    <circle cx="48" cy="38" r="10" fill={c.gold} />
    <path d="M43 38l4 4 7-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
  </g>
);

const art = [
  <g key="setup" className="hw-gear" fill="none" stroke={c.forest}>
    <circle cx="30" cy="25" r="15" strokeWidth="7" strokeDasharray="6 5.8" />
    <circle cx="30" cy="25" r="10" strokeWidth="6" />
  </g>,
  <g key="sell">
    <rect x="12" y="3" width="34" height="44" rx="4" fill="#fff" stroke={c.forest} strokeWidth="3" />
    {[13, 22, 31].map((y, i) => (
      <path key={y} className="hw-write" style={{ "--d": `${i * 0.3}s` } as CSSProperties} d={`M19 ${y}h20`} stroke={c.green} strokeWidth="3" pathLength={1} />
    ))}
    {check}
  </g>,
  <g key="collect">
    <g className="hw-swipe">
      <rect x="6" y="10" width="44" height="30" rx="5" fill={c.forest} />
      <path d="M6 19h44" stroke={c.mint} strokeWidth="5" />
      <rect x="12" y="29" width="12" height="5" rx="1" fill={c.gold} />
    </g>
    {check}
  </g>,
  <g key="restock">
    {[[8, 27], [31, 27], [19.5, 6]].map(([x, y], i) => (
      <g key={x + y} className="hw-drop" style={{ "--d": `${i * 0.35}s` } as CSSProperties}>
        <rect x={x} y={y} width="21" height="20" rx="2" fill="#e3b86b" stroke="#a9712f" />
        <path d={`M${x + 8} ${y}h5v8h-5z`} fill="#fbf0d4" />
      </g>
    ))}
  </g>,
  <g key="review">
    {[[10, 16], [25, 24], [40, 34]].map(([x, h], i) => (
      <rect key={x} className="hw-bar" style={{ "--d": `${i * 0.25}s` } as CSSProperties} x={x} y={48 - h} width="10" height={h} rx="2" fill={c.forest} />
    ))}
    <path className="hw-write" style={{ "--d": ".7s" } as CSSProperties} d="M8 24l16-10 9 4 18-14h-9m9 0v9" fill="none" stroke={c.gold} strokeWidth="3" pathLength={1} />
  </g>,
];

const css = `
  html{scroll-behavior:smooth}
  .hw{position:relative;overflow:hidden;padding:70px 5vw 48px;background:radial-gradient(circle at 60% 60%,${c.white} 0,${c.cream} 70%);color:${c.ink};font-family:${theme.typography.primary}}
  .hw-wrap{display:grid;grid-template-columns:280px minmax(0,1fr);gap:2rem;align-items:start;max-width:1200px;margin:0 auto}
  .hw-wrap>div{margin-top:0}
  .hw-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border:1px solid #fff;border-radius:999px;background:linear-gradient(180deg,#fff 0%,#f6f6f4 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16);color:${c.forestDeep};font-size:13px;font-weight:${theme.typography.displayWeight}}
  .hw h2{margin:16px 0 12px;color:${c.forestDeep};font-size:2rem;font-weight:${theme.typography.displayWeight};line-height:1.18}
  .hw h2 span{display:block}.hw h2 span+span{color:${c.gold}}
  .hw-sub{margin:0 0 20px;color:${c.muted};font-size:13.5px;line-height:1.6}
  .hw-cta{display:inline-flex;align-items:center;gap:8px;padding:11px 24px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font-size:14px;font-weight:${theme.typography.displayWeight};text-decoration:none}
  .hw[dir=rtl] .hw-cta svg{transform:scaleX(-1)}
  .hw-stage{position:relative;aspect-ratio:800/420;container-type:inline-size;margin:0;padding:0;list-style:none}
  .hw-pipes{position:absolute;inset:0;width:100%;height:100%;fill:none;overflow:visible}
  .hw[dir=rtl] .hw-pipes{transform:scaleX(-1)}
  .hw-packet{stroke:${c.gold};stroke-width:13;stroke-linecap:round;stroke-dasharray:.001 2;filter:drop-shadow(0 0 6px ${c.gold});animation:hw-travel .8s ease-in-out both}
  .hw-seg path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .8s ease-in-out}
  .hw-seg{opacity:0}.hw-seg.done{opacity:1}
  .hw-seg.done path{stroke-dashoffset:0}
  .hw-step{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:space-between;width:16%;padding:3.2cqw .8cqw .6cqw;border:1px solid ${c.mint};border-bottom:0;border-radius:3cqw 3cqw 0 0;background:linear-gradient(${c.white},rgba(255,255,255,.1));box-shadow:inset 0 2px 8px #fff;text-align:center;transform:translateX(-50%)}
  .hw-step.on{border-color:${c.green};box-shadow:inset 0 2px 8px #fff,0 0 2.5cqw rgba(186,145,61,.35)}
  .hw-num{position:absolute;top:-2.2cqw;display:grid;width:4.4cqw;height:4.4cqw;place-items:center;border-radius:50%;background:${c.forest};box-shadow:0 .6cqw 1cqw rgba(20,45,32,.3);color:#fff;font-size:2cqw;font-weight:700}
  .hw-step b{display:block;color:${c.forestDeep};font-size:2cqw}
  .hw-step p{margin:.6cqw 0 0;font-size:1.5cqw;line-height:1.4}
  .hw-art{width:9.5cqw;overflow:visible;filter:drop-shadow(0 .8cqw .6cqw rgba(20,45,32,.25))}
  .hw-disc.on{animation:hw-glow 1s ease-in-out infinite alternate}
  .hw-toast{position:absolute;bottom:-10cqw;padding:.7cqw 1.2cqw;border-radius:999px;background:${c.forestDeep};color:#fff;font-size:1.4cqw;white-space:nowrap;opacity:0;translate:0 -6px;transition:.4s ease}
  .hw-step.on .hw-toast{opacity:1;translate:none;transition-delay:1.1s}
  .hw-check{transform-origin:48px 38px}
  .hw-step.on .hw-gear{transform-origin:30px 25px;animation:hw-spin 2s linear infinite}
  .hw-step.on .hw-write{stroke-dasharray:1;animation:hw-write .6s ease var(--d,0s) both}
  .hw-step.on .hw-swipe{animation:hw-swipe .9s ease both}
  .hw-step.on .hw-check{animation:hw-pop .4s ease 1s both}
  .hw-step.on .hw-drop{animation:hw-drop .5s cubic-bezier(.3,1.4,.5,1) var(--d) both}
  .hw-step.on .hw-bar{transform-origin:0 48px;animation:hw-grow .7s ease var(--d) both}
  @keyframes hw-travel{from{stroke-dashoffset:0}to{stroke-dashoffset:-1}}
  @keyframes hw-spin{to{transform:rotate(360deg)}}
  @keyframes hw-write{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  @keyframes hw-swipe{from{translate:-30px 0;opacity:0}}
  @keyframes hw-pop{from{scale:0}}
  @keyframes hw-drop{from{translate:0 -30px;opacity:0}}
  @keyframes hw-grow{from{transform:scaleY(0)}}
  @keyframes hw-glow{to{filter:brightness(1.08) drop-shadow(0 0 10px ${c.green})}}
  @media(max-width:900px){.hw-wrap{grid-template-columns:1fr;gap:40px;max-width:720px}}
  @media(max-width:620px){
    .hw{padding:70px 20px 48px}
    .hw-stage{aspect-ratio:auto;display:grid;gap:44px;container-type:normal}
    .hw-pipes{display:none}
    .hw-step{position:relative;left:auto!important;top:auto!important;width:100%;height:auto!important;gap:12px;padding:26px 16px 20px;border:1px solid ${c.mint};border-radius:20px;transform:none}
    .hw-num{top:-16px;width:32px;height:32px;font-size:14px}
    .hw-step b{font-size:16px}.hw-step p{font-size:13px}.hw-art{width:70px}
    .hw-toast{bottom:-13px;font-size:11px;padding:5px 12px}
  }
`;

export default function StepsSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(-1);
  const active = Math.min(tick, 4);

  // Runs the workflow only while the section is on screen, then loops
  useEffect(() => {
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return setTick(-1);
      setTick(0);
      timer = window.setInterval(() => setTick((n) => (n + 1) % 6), 2200);
    }, { threshold: 0.2 });
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section ref={ref} className="hw" id="how" dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="hw-heading">
        <div className="hw-wrap">
          <div>
            <span className="hw-badge"><Play size={14} fill="currentColor" aria-hidden="true" /> {t.badge}</span>
            <h2 id="hw-heading"><span>{t.title1} </span><span>{t.title2}</span></h2>
            <p className="hw-sub">{t.sub}</p>
            <a className="hw-cta" href="#contact">{t.cta} <ArrowRight size={16} aria-hidden="true" /></a>
          </div>

          <ol className="hw-stage">
            <svg className="hw-pipes" viewBox="0 0 800 420" strokeLinecap="round" aria-hidden="true">
              {pipes.map((d, i) => (
                <g key={d}>
                  <g className={`hw-seg ${active > i ? "done" : ""}`}>
                    <path d={d} stroke={c.mint} strokeWidth="18" pathLength={1} />
                    <path d={d} stroke={c.green} strokeWidth="9" pathLength={1} />
                    <path d={d} stroke={c.white} strokeWidth="2" pathLength={1} />
                  </g>
                  {tick === i + 1 && <path d={d} className="hw-packet" pathLength={1} />}
                </g>
              ))}
              {points.map(([x, y], i) => (
                <g key={x} className={`hw-disc ${active === i ? "on" : ""}`} transform={`translate(${x} ${y})`}>
                  <ellipse cy="38" rx="82" ry="28" fill={c.mint} opacity=".3" />
                  <path d="M-72 8v24a72 22 0 0 0 144 0V8Z" fill={c.forest} />
                  <path d="M-72 22a72 22 0 0 0 144 0" fill="none" stroke={c.gold} strokeWidth="5" />
                  <ellipse cy="8" rx="72" ry="22" fill={c.green} />
                  <ellipse cy="2" rx="60" ry="18" fill={c.mint} />
                  <ellipse cy="-2" rx="47" ry="13" fill={c.white} />
                </g>
              ))}
            </svg>
            {t.steps.map(([title, body, done], i) => {
              const [x, y, top] = points[i];
              const left = (lang === "ar" ? 800 - x : x) / 8;
              return (
                <li key={i} className={`hw-step ${active === i ? "on" : ""}`} style={{ left: `${left}%`, top: `${top / 4.2}%`, height: `${(y - top) / 4.2}%` }}>
                  <span className="hw-num">{i + 1}</span>
                  <div><b>{title}</b><p>{body}</p></div>
                  <svg className="hw-art" viewBox="0 0 60 50" aria-hidden="true">{art[i]}</svg>
                  <span className="hw-toast">✓ {done}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}