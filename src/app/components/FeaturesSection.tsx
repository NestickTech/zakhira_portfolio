"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from "react";
import { BarChart3, Bell, FileCheck, MessageCircle, Sparkles } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

const text = {
  en: {
    badge: "Key Features",
    title1: "Smart Features for",
    title2: "Smarter Business",
    sub: "Powerful tools to manage your business more efficiently and grow faster.",
    alt: "Zakhira dashboard on a laptop",
    items: [
      ["Smart Invoicing", "Organized quotations, invoices and payment records."],
      ["Stock Alerts", "Never run out of stock with smart alerts."],
      ["WhatsApp Sharing", "Share invoices and quotations instantly."],
      ["Business Insights", "Get valuable insights with detailed reports."],
    ],
  },
  ar: {
    badge: "أهم المميزات",
    title1: "مميزات ذكية",
    title2: "لأعمال أذكى",
    sub: "أدوات قوية لإدارة أعمالك بكفاءة أكبر وتحقيق نمو أسرع.",
    alt: "لوحة تحكم ذخيرة على حاسوب محمول",
    items: [
      ["فوترة ذكية", "عروض أسعار وفواتير وسجلات دفع منظمة."],
      ["تنبيهات المخزون", "تنبيهات ذكية حتى لا ينفد مخزونك."],
      ["المشاركة عبر واتساب", "شارك الفواتير وعروض الأسعار فوراً."],
      ["تحليلات الأعمال", "احصل على رؤى قيمة بتقارير مفصلة."],
    ],
  },
};

const icons = [FileCheck, Bell, MessageCircle, BarChart3];

// Image for each card (public/system), in the same order as the items
const shots = ["/system/l2.png", "/system/l1.png", "/system/r1.png", "/system/r2.png"];
const screens = ["/hero/dash.png", ...shots];

// Returns how far (0 to 1) from the box side the first visible pixel of the laptop is
function laptopEdge(img: HTMLImageElement | undefined, box: HTMLElement, fy: number, left: boolean) {
  const fallback = 0.08;
  if (!img?.complete || !img.naturalWidth) return fallback;
  const w = 200;
  const h = Math.round((w * box.offsetHeight) / box.offsetWidth);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return fallback;
  // same placement as object-fit: contain
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  const row = ctx.getImageData(0, Math.round(h * fy), w, 1).data;
  for (let i = 0; i < w; i++) {
    const x = left ? i : w - 1 - i;
    // a solid pixel at the very side means the image has no transparent background
    if (row[x * 4 + 3] > 60) return i === 0 ? fallback : i / w;
  }
  return fallback;
}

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

const css = `
  html{scroll-behavior:smooth}
  .ft{overflow:hidden;padding:70px 5vw 48px;background:radial-gradient(circle at 50% 65%,${c.white} 0,${c.cream} 70%);color:${c.ink};font-family:${theme.typography.primary}}
  .ft-head{text-align:center}
  .ft-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border:1px solid #fff;border-radius:999px;background:linear-gradient(180deg,#fff 0%,#f6f6f4 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16);color:${c.forestDeep};font-size:13px;font-weight:${theme.typography.displayWeight}}
  .ft h2{margin:14px 0 10px;color:${c.forestDeep};font-size:2rem;font-weight:${theme.typography.displayWeight};line-height:1.18;letter-spacing:-.025em}
  .ft h2 span{display:block}
  .ft h2 span+span{color:${c.gold}}
  .ft-head p{margin:0;color:${c.muted};font-size:13.5px;line-height:1.55}
  .ft-head p:after{display:block;width:90px;height:3px;margin:10px auto 0;border-radius:3px;background:${c.gold};content:""}
  .ft-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) minmax(0,1fr);grid-template-areas:"start media end";align-items:center;gap:12px;max-width:1180px;margin:24px auto 0;position:relative}
  .ft-list{display:grid;gap:18px;margin:0;padding:0;list-style:none}
  .ft-start{grid-area:start}.ft-end{grid-area:end}
  .ft-media{grid-area:media;position:relative;z-index:1;opacity:0;scale:.9;transition:opacity .8s ease,scale 1s cubic-bezier(.16,1,.3,1)}
  .ft.ft-in .ft-media{opacity:1;scale:1}
  .ft-media{padding-inline:4px;perspective:900px;touch-action:pan-y;cursor:grab}
  .ft-screen{position:relative;width:100%;aspect-ratio:900/620;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .2s ease-out;will-change:transform}
  .ft-screen img{object-fit:contain;opacity:0;scale:.96;transition:opacity .45s ease,scale .45s ease}
  .ft-screen img.on{opacity:1;scale:1}
  .ft-item{cursor:pointer;outline:none}
  .ft-item:focus-visible,.ft-item.active{filter:drop-shadow(0 0 8px rgba(186,145,61,.55))}
  .ft-line{position:absolute;z-index:2;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;fill:none}
  .ft-line path{stroke:${c.gold};stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1;animation:ft-draw .6s ease both}
  .ft-line circle{fill:${c.gold};stroke:rgba(186,145,61,.3);stroke-width:4;animation:ft-show .2s ease .55s both}
  @keyframes ft-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  @keyframes ft-show{from{opacity:0}}
  .ft-item{position:relative;display:flex;align-items:center;gap:14px;min-height:100px;isolation:isolate;padding-block:12px;padding-inline:18px 19%;opacity:0;transition:opacity .7s ease var(--d),translate .9s cubic-bezier(.16,1,.3,1) var(--d)}
  .ft-item>div{min-width:0}
  .ft-end .ft-item{padding-inline:19% 18px}
  .ft-shape{position:absolute;inset:0;z-index:-1;width:100%;height:100%;filter:drop-shadow(0 2px 3px rgba(20,45,32,.08)) drop-shadow(0 10px 14px rgba(20,45,32,.1))}
  .ft-end .ft-shape,.ft[dir=rtl] .ft-start .ft-shape{transform:scaleX(-1)}
  .ft[dir=rtl] .ft-end .ft-shape{transform:none}
  .ft-start .ft-item{translate:-40px 0}
  .ft-end .ft-item{translate:40px 0}
  .ft[dir=rtl] .ft-start .ft-item{translate:40px 0}
  .ft[dir=rtl] .ft-end .ft-item{translate:-40px 0}
  .ft.ft-in .ft-item{opacity:1;translate:none}
  .ft-icon{position:relative;display:grid;width:64px;height:64px;flex:none;place-items:center;border-radius:50%;background:linear-gradient(145deg,${c.white},${c.mint});box-shadow:0 6px 14px rgba(20,120,80,.18);color:${c.forest};transition:scale .3s ease}
  .ft-item:hover .ft-icon{scale:1.08}
  .ft-wa{display:grid;width:40px;height:40px;place-items:center;border-radius:50%;background:#25d366;color:#fff}
  .ft-alert{position:absolute;right:12px;bottom:12px;display:grid;width:18px;height:18px;place-items:center;border-radius:50%;background:#f5a623;color:#fff;font-size:12px;font-weight:700}
  .ft-item h3{margin:0 0 3px;color:${c.forestDeep};font-size:15px;font-weight:${theme.typography.displayWeight};line-height:1.3}
  .ft-item p{margin:0;font-size:12px;line-height:1.45}
  .ft[dir=rtl] h2{letter-spacing:0;line-height:1.45}
  @media(prefers-reduced-motion:reduce){.ft .ft-item,.ft .ft-media{opacity:1;translate:none!important;scale:1;transition:none}.ft .ft-line path,.ft .ft-line circle{animation:none}.ft .ft-screen img{transition:none}}
  @media(max-width:900px){
    .ft-line{display:none}
    .ft-media{padding-inline:0}
    .ft-end .ft-item{padding-inline:19% 18px}
    .ft-grid{grid-template-columns:1fr 1fr;grid-template-areas:"media media" "start end";align-items:start;max-width:640px}
    .ft h2{font-size:1.75rem}
  }
  @media(max-width:560px){
    .ft{padding:70px 20px 48px}
    .ft h2{font-size:1.6rem}
    .ft-grid{grid-template-columns:1fr;grid-template-areas:"media" "start" "end";gap:18px}
    .ft-icon{width:54px;height:54px}
    .ft-item{padding-inline:14px 19%}
  }
`;

export default function FeaturesSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];

  const sectionRef = useRef<HTMLElement>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [line, setLine] = useState({ d: "", x: 0, y: 0 });

  // A tap anywhere outside the cards brings back the default image
  useEffect(() => {
    const reset = (event: Event) => {
      if (!(event.target as Element).closest(".ft-item")) setActive(null);
    };
    document.addEventListener("pointerdown", reset);
    return () => document.removeEventListener("pointerdown", reset);
  }, []);

  // Draws the line from the active card to the centre image
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || active === null) return;
    const draw = () => {
      const item = grid.querySelector<HTMLElement>(`[data-card="${active}"]`);
      const media = grid.querySelector<HTMLElement>(".ft-media");
      const screen = grid.querySelector<HTMLElement>(".ft-screen");
      if (!item || !media || !screen) return;
      const left = item.offsetLeft < media.offsetLeft;
      // starts at the pointed corner of the card
      const sx = left ? item.offsetLeft + item.offsetWidth : item.offsetLeft;
      const sy = item.offsetTop + item.offsetHeight * 0.96;
      // stops where the laptop begins
      const fy = active % 2 === 0 ? 0.4 : 0.66;
      const edge = laptopEdge(screen.querySelectorAll("img")[active + 1], screen, fy, left);
      const x = media.offsetLeft + screen.offsetLeft + screen.offsetWidth * (left ? edge : 1 - edge);
      const y = media.offsetTop + screen.offsetTop + screen.offsetHeight * fy;
      const mid = (sx + x) / 2;
      setLine({ d: `M${sx} ${sy}C${mid} ${sy} ${mid} ${y} ${x} ${y}`, x, y });
    };
    const resize = new ResizeObserver(draw);
    resize.observe(grid);
    resize.observe(grid.querySelector(`[data-card="${active}"]`)!);
    return () => resize.disconnect();
  }, [active, lang]);

  // Replay the animation each time the section scrolls into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.15) section.classList.add("ft-in");
      else if (!entry.isIntersecting) section.classList.remove("ft-in");
    }, { threshold: [0, 0.2, 0.4] });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--ry", `${x * 36}deg`);
    event.currentTarget.style.setProperty("--rx", `${y * -24}deg`);
  };
  const untilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--rx");
    event.currentTarget.style.removeProperty("--ry");
  };

  const renderItem = (i: number) => {
    const Icon = icons[i];
    const [title, body] = t.items[i];
    return (
      <li
        className={`ft-item ${active === i ? "active" : ""}`}
        key={i}
        data-card={i}
        role="button"
        tabIndex={0}
        aria-pressed={active === i}
        style={{ "--d": `${i * 0.12}s` } as CSSProperties}
        onPointerEnter={(event) => event.pointerType === "mouse" && setActive(i)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setActive(null)}
        onClick={(event) => {
          // tap and keyboard, where there is no hover
          if (event.detail === 0 || window.matchMedia("(hover: none)").matches) setActive((now) => (now === i ? null : i));
        }}
        onKeyDown={(event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          setActive((now) => (now === i ? null : i));
        }}
      >
        <svg className="ft-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <linearGradient id={`ft-card-${i}`} x1="0" y1="0" x2=".6" y2="1">
            <stop offset="0" stopColor={c.white} />
            <stop offset="1" stopColor={c.cream} />
          </linearGradient>
          <path d="M0 50C0 12 6 2 18 2H72C87 4 85 82 100 96C82 93 65 98 48 98H18C6 98 0 88 0 50Z" fill={`url(#ft-card-${i})`} stroke={c.white} strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="ft-icon" aria-hidden="true">
          {i === 2 ? <span className="ft-wa"><Icon size={25} strokeWidth={2.4} /></span> : <Icon size={30} strokeWidth={2.2} />}
          {i === 1 && <span className="ft-alert">!</span>}
        </span>
        <div>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      </li>
    );
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section ref={sectionRef} className="ft" id="smart-features" dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="ft-heading">
        <div className="ft-head">
          <span className="ft-badge"><Sparkles size={17} aria-hidden="true" /> {t.badge}</span>
          <h2 id="ft-heading">
            <span>{t.title1} </span>
            <span>{t.title2}</span>
          </h2>
          <p>{t.sub}</p>
        </div>

        <div className="ft-grid" ref={gridRef}>
          {active !== null && line.d && (
            <svg className="ft-line" key={active} aria-hidden="true">
              <path d={line.d} pathLength={1} />
              <circle cx={line.x} cy={line.y} r={4} />
            </svg>
          )}
          <ul className="ft-list ft-start">{[0, 1].map(renderItem)}</ul>
          <div className="ft-media" onPointerMove={tilt} onPointerLeave={untilt} onPointerCancel={untilt}>
            <div className="ft-screen">
              {screens.map((src, i) => {
                const on = i === (active === null ? 0 : active + 1);
                return (
                  <Image key={src} className={on ? "on" : ""} src={src} alt={on ? (i === 0 ? t.alt : t.items[i - 1][0]) : ""} fill loading="eager" sizes="(max-width: 900px) 100vw, 60vw" unoptimized />
                );
              })}
            </div>
          </div>
          <ul className="ft-list ft-end">{[2, 3].map(renderItem)}</ul>
        </div>
      </section>
    </>
  );
}