"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import {
  ArrowLeftRight, ArrowUp, BarChart3, Bell, Check, Home, LayoutGrid, Package, Plus,
} from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;

type Lang = "en" | "ar";

// ---- Demo settings ----
// Stage design size (px). Choti screen par poora stage scale hota hai
const STAGE_W = 560;
const STAGE_H = 470;
// Steps: 0 = sirf phone, 1 = "New Product Added", 2 = "Stock Updated" (+ counter), 3 = "Low Stock Alert", 4 = sab kuch
const DWELL = [900, 1300, 1800, 1500, 3600];
const TOTAL_BEFORE = 2450;
const TOTAL_AFTER = 2500;

const RED = "#d64545";

const REDUCE_Q = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE_Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduce = () => window.matchMedia(REDUCE_Q).matches;
const fmt = (n: number) => n.toLocaleString("en-US");

const text = {
  en: {
    pill: "03. Inventory & Mobile Management",
    title: "Manage Your Inventory", gold: "On the Go",
    desc: "Track stock, manage products and run your business from anywhere, anytime.",
    features: [
      ["Product Management", "Add, edit and organize your products easily."],
      ["Stock Monitoring", "Track stock levels in real-time."],
      ["Mobile Access", "Manage your business from any device."],
    ],
    newProduct: "New Product Added", tshirt: "T-Shirt Premium",
    updated: "Stock Updated", units: "+50 Units",
    low: "Low Stock Alert", bottle: "Water Bottle", left: "Only 5 Left",
    total: "Total Stock", quick: "Quick Actions",
    actions: ["Add Product", "View Stock", "Transfer Stock"],
    recent: "Recent Activity", seeAll: "See All",
    rows: [["T-Shirt", "Stock Updated", "2 min ago"], ["Water Bottle", "Stock Added", "5 min ago"]],
    nav: ["Home", "Inventory", "Sales", "More"],
  },
  ar: {
    pill: "03. إدارة المخزون والجوال",
    title: "أدر مخزونك", gold: "في أي مكان",
    desc: "تابع المخزون وأدر المنتجات وقُد عملك من أي مكان وفي أي وقت.",
    features: [
      ["إدارة المنتجات", "أضف منتجاتك وعدّلها ونظّمها بسهولة."],
      ["مراقبة المخزون", "تابع مستويات المخزون في الوقت الفعلي."],
      ["الوصول عبر الجوال", "أدر عملك من أي جهاز."],
    ],
    newProduct: "تمت إضافة منتج جديد", tshirt: "تيشيرت بريميوم",
    updated: "تم تحديث المخزون", units: "+50 وحدة",
    low: "تنبيه مخزون منخفض", bottle: "زجاجة ماء", left: "متبقي 5 فقط",
    total: "إجمالي المخزون", quick: "إجراءات سريعة",
    actions: ["إضافة منتج", "عرض المخزون", "نقل المخزون"],
    recent: "النشاط الأخير", seeAll: "عرض الكل",
    rows: [["تيشيرت", "تم تحديث المخزون", "قبل دقيقتين"], ["زجاجة ماء", "تمت إضافة المخزون", "قبل 5 دقائق"]],
    nav: ["الرئيسية", "المخزون", "المبيعات", "المزيد"],
  },
};

const css = `
  .im{content-visibility:auto;contain-intrinsic-size:auto 720px;overflow-x:clip;background:radial-gradient(circle at 70% 60%,${c.white} 0,${c.cream} 70%);color:${c.ink};font-family:${theme.typography.primary};padding:48px 0 60px}
  .im *{box-sizing:border-box}
  .im-in{max-width:1320px;margin:0 auto;padding:0 max(20px,3vw)}

  /* Grid: left = heading + features, right = phone */
  .im-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:48px;align-items:center;width:100%}
  .im-left{display:flex;flex-direction:column;gap:34px;min-width:0;padding-inline-start:72px}
  .im-top{max-width:none;margin:0;text-align:start}

  /* Heading */
  .im-pill{display:inline-flex;align-items:center;gap:8px;padding:4px 14px 4px 5px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16)}
  .im[dir=rtl] .im-pill{padding:4px 5px 4px 14px}
  .im-pill i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.mint}}
  .im-pill i::after{content:"";width:7px;height:7px;border-radius:50%;background:${c.forest}}
  .im h2{margin:14px 0 10px;color:${c.forestDeep};font-size:2.25rem;font-weight:750;letter-spacing:-.035em;line-height:2.5rem}
  .im h2 span{display:block}
  .im h2 em{color:${c.gold};font-style:normal}
  .im[dir=rtl] h2{letter-spacing:0;line-height:1.5}
  .im-desc{max-width:480px;margin:0;color:${c.ink};font-size:15.5px;line-height:1.55}

  /* Features (left) */
  .im-list{display:grid;gap:24px;margin:0;padding:0;list-style:none}
  .im-feat{display:flex;align-items:center;gap:16px}
  /* Chhota check box */
  .im-feat>i{display:grid;flex:none;place-items:center;width:28px;height:28px;border-radius:8px;background:linear-gradient(150deg,${c.green} 0%,${c.forestDeep} 100%);color:#fff;box-shadow:inset 0 1.5px 0 rgba(255,255,255,.28),0 3px 0 ${c.forestDeep},0 8px 12px rgba(20,45,32,.25)}
  .im-feat>i svg{width:16px;height:16px;stroke-width:3.2;color:#fff}
  .im-feat h3{margin:0 0 3px;color:${c.forestDeep};font-size:17px;font-weight:700;line-height:1.3}
  .im-feat p{margin:0;color:${c.muted};font-size:14px;line-height:1.5}

  /* Scroll-in animation (baaki sections jaisi) */
  .im-intro>*{opacity:0;translate:-60vw 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
  .im[dir=rtl] .im-intro>*{translate:60vw 0}
  .im-intro.im-vis>*{opacity:1;translate:none}
  .im-intro h2{transition-delay:.12s}.im-intro .im-desc{transition-delay:.24s}
  .im-sl{opacity:0;translate:var(--from) 0;transition:opacity 1s ease var(--d),translate 1.3s cubic-bezier(.16,1,.3,1) var(--d)}
  .im-vis .im-sl{opacity:1;translate:none}

  /* Stage: fixed-size, scaled by JS */
  .im-fit{direction:ltr;width:100%}
  .im-stage{position:relative;margin-inline:auto;transform-origin:top left}
  .im-glow{position:absolute;left:100px;top:90px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle,${c.mint} 0,transparent 68%);opacity:.6}

  .im-pw{position:absolute;z-index:2;left:196px;top:8px;width:230px;height:448px;animation:im-bob 6s ease-in-out infinite}
  .im-phone{position:relative;width:100%;height:100%;padding:7px;border-radius:40px;background:linear-gradient(145deg,#efe6cf 0%,#bba884 55%,#d9ccaa 100%);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55),0 26px 34px rgba(70,50,15,.32);transform:rotate(7deg)}
  .im-screen{position:relative;display:flex;flex-direction:column;width:100%;height:100%;overflow:hidden;border-radius:33px;background:#f7f3e6}
  .im-notch{position:absolute;z-index:3;top:8px;left:50%;width:64px;height:18px;border-radius:12px;background:#10241a;transform:translateX(-50%)}
  .im-head{flex:none;background:linear-gradient(180deg,${c.forest} 0%,${c.forestDeep} 100%);color:${c.white}}
  .im-sb{display:flex;align-items:center;justify-content:space-between;padding:9px 20px 0;font-size:8px;font-weight:700}
  .im-sb u{display:block;width:14px;height:6px;border-radius:2px;background:currentColor;opacity:.9}
  .im-hd{display:flex;align-items:center;gap:6px;padding:14px 13px 26px;font-size:12px;font-weight:700}
  .im-hd .sp{flex:1}
  .im-zm{display:grid;place-items:center;width:18px;height:18px;border-radius:5px;background:${c.gold};color:${c.forestDeep};font-size:11px;font-style:normal;font-weight:800}
  .im-bell{position:relative;display:grid;place-items:center}
  .im-bell svg{width:14px;height:14px}
  .im-bell::after{content:"";position:absolute;top:-1px;right:0;width:6px;height:6px;border-radius:50%;background:${c.gold};opacity:0;transform:scale(.4);transition:opacity .4s ease,transform .4s cubic-bezier(.2,1.4,.3,1)}
  .im-bell.on::after{opacity:1;transform:none}
  .im-bd{display:flex;flex:1;flex-direction:column;gap:9px;min-height:0;margin-top:-16px;padding:0 9px}
  .im-tot{padding:9px 10px 6px;border-radius:13px;background:${c.white};box-shadow:0 6px 12px rgba(20,45,32,.12)}
  .im-trow{display:flex;align-items:center;gap:7px}
  .im-tic{display:grid;flex:none;place-items:center;width:26px;height:26px;border-radius:8px;background:${c.mint};color:${c.forest}}
  .im-tic svg{width:15px;height:15px;stroke-width:2}
  .im-trow small{display:block;color:${c.muted};font-size:7.5px;font-weight:600}
  .im-trow b{display:block;color:${c.forestDeep};font-size:19px;font-weight:800;line-height:1.1;font-variant-numeric:tabular-nums}
  .im-trow em{display:inline-flex;align-items:center;gap:1px;margin-inline-start:auto;color:${c.forest};font-size:8px;font-style:normal;font-weight:700}
  .im-trow em svg{width:9px;height:9px;stroke-width:3}
  .im-chart{display:block;width:100%;height:46px;margin-top:3px}
  .im-line{fill:none;stroke:${c.forest};stroke-width:2.2;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
  .im-chart.draw .im-line{animation:im-draw 1.3s ease-out}
  .im-st{margin:0;color:${c.forestDeep};font-size:9px;font-weight:800}
  .im-qs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:5px}
  .im-q{display:grid;justify-items:center;gap:4px;padding:7px 2px 6px;border-radius:10px;background:${c.white};box-shadow:0 3px 7px rgba(20,45,32,.09);color:${c.ink};font-size:6.8px;font-weight:600;text-align:center}
  .im-q i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.mint};color:${c.forest}}
  .im-q svg{width:11px;height:11px;stroke-width:2.2}
  .im-rec{display:flex;flex:1;flex-direction:column;gap:5px;min-height:0}
  .im-rh{display:flex;align-items:center;justify-content:space-between}
  .im-rh span{color:${c.forest};font-size:7px;font-weight:700}
  .im-row{display:flex;align-items:center;gap:6px;padding:6px 7px;border-radius:10px;background:${c.white};box-shadow:0 2px 5px rgba(20,45,32,.07);transition:background .5s ease}
  .im-row.on{background:${c.mint}}
  .im-row svg.ic{flex:none;width:18px;height:18px}
  .im-row div{min-width:0;line-height:1.25}
  .im-row b{display:block;color:${c.forestDeep};font-size:8.5px;font-weight:750}
  .im-row small{display:block;color:${c.muted};font-size:7px}
  .im-row time{margin-inline-start:auto;color:${c.muted};font-size:7px;white-space:nowrap}
  .im-nav{display:grid;flex:none;grid-template-columns:repeat(4,1fr);padding:7px 4px 11px;background:${c.white};border-top:1px solid rgba(20,45,32,.08);color:${c.muted};font-size:6.8px;font-weight:600;text-align:center}
  .im-nav span{display:grid;justify-items:center;gap:2px}
  .im-nav span:first-child{color:${c.forest}}
  .im-nav svg{width:13px;height:13px;stroke-width:2}

  /* Floating cards */
  .im-fc{position:absolute;z-index:3;opacity:0;transform:translateY(18px) scale(.9) rotate(var(--r));transition:opacity .5s ease,transform .8s cubic-bezier(.2,1.2,.3,1)}
  .im-fc.on{opacity:1;transform:rotate(var(--r))}
  .im-bob{animation:im-bob 5s ease-in-out infinite}
  .im-card{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;border:1px solid rgba(201,162,77,.5);background:linear-gradient(180deg,#fffdf6 0%,#fbf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,0 2px 4px rgba(20,45,32,.05),0 12px 22px rgba(20,45,32,.14)}
  .im-card b{display:block;color:${c.forestDeep};font-size:11.5px;font-weight:750;line-height:1.25}
  .im-card small{display:block;margin-top:1px;color:${c.muted};font-size:9.5px;font-weight:600}
  .im-card svg.pic{flex:none;width:34px;height:34px}
  .im-ok{display:grid;flex:none;place-items:center;width:24px;height:24px;margin-inline-start:auto;border-radius:50%;background:${c.forest};color:${c.white}}
  .im-ok svg{width:13px;height:13px;stroke-width:3.2}
  .im-a{left:6px;top:76px;width:200px}
  .im-b{left:0;top:236px;width:178px}
  .im-b .im-card{border-color:rgba(31,107,69,.45);box-shadow:inset 0 2px 0 #fffaf0,0 0 0 3px rgba(223,242,228,.9),0 0 26px rgba(31,107,69,.22),0 12px 22px rgba(20,45,32,.12)}
  .im-b .im-up{display:grid;flex:none;place-items:center;width:34px;height:34px;border-radius:50%;background:${c.forest};color:${c.white}}
  .im-b .im-up svg{width:18px;height:18px;stroke-width:3}
  .im-b small{color:${c.forest};font-size:13px;font-weight:700}
  .im-c{left:394px;top:206px;width:166px}
  .im-c .im-al{display:grid;flex:none;place-items:center;width:20px;height:20px;border-radius:50%;background:${RED};color:${c.white};font-size:12px;font-weight:800;align-self:flex-start}
  .im-c .im-lowrow{display:flex;align-items:center;gap:7px;margin-top:5px}
  .im-c small{margin-top:0;color:${RED};font-size:11px;font-weight:700}
  .im-c .im-lowrow b{font-size:10.5px}

  @keyframes im-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  @keyframes im-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  .im.is-off *{animation-play-state:paused!important}
  @media(prefers-reduced-motion:reduce){
    .im *,.im *::before,.im *::after{animation:none!important;transition:none!important}
    .im .im-intro>*,.im .im-sl{opacity:1;translate:none!important}
  }
  @media(max-width:960px){
    .im{padding:32px 0 44px}
    .im-grid{grid-template-columns:1fr;gap:28px}
    .im-left{gap:26px;padding-inline-start:0}
    .im-top{text-align:center}
    .im-desc{margin:0 auto}
  }
`;

function Shirt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M14 5 5 10.5l3.5 7.5 5-2V35h13V16l5 2 3.5-7.5L26 5c-1 3.2-3.4 4.8-6 4.8S15 8.2 14 5z" fill={c.forest} />
      <path d="M14 5c1 3.2 3.4 4.8 6 4.8S25 8.2 26 5" fill="none" stroke={c.forestDeep} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Bottle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="16" y="3" width="8" height="5" rx="1.5" fill={c.forestDeep} />
      <rect x="18" y="8" width="4" height="3" fill={c.forest} />
      <rect x="12" y="11" width="16" height="26" rx="5.5" fill={c.forest} />
      <rect x="14" y="20" width="12" height="8" rx="1.5" fill={c.mint} />
    </svg>
  );
}

// Counter DOM me seedha update hota hai (React re-render nahi), is liye scroll halka rehta hai
function CountUp({ value, reduce }: { value: number; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const from = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = from.current;
    if (reduce || start === value) {
      el.textContent = fmt(value);
      from.current = value;
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min((now - t0) / 900, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      from.current = Math.round(start + (value - start) * eased);
      el.textContent = fmt(from.current);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce]);
  return <span ref={ref}>{fmt(TOTAL_BEFORE)}</span>;
}

export default function InventoryMobile({ lang = "en" }: { lang?: Lang }) {
  const t = text[lang];
  const rtl = lang === "ar";
  const dir = rtl ? "rtl" : "ltr";

  const reduce = useSyncExternalStore(subscribeReduce, getReduce, () => false);
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(1);
  const root = useRef<HTMLElement>(null);
  const fit = useRef<HTMLDivElement>(null);

  // Stage ko available width ke hisab se scale karo
  useEffect(() => {
    const el = fit.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / STAGE_W));
    const ro = new ResizeObserver(update); // observe() pehli baar khud callback chalata hai
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Demo sirf tab chale jab section screen ke aas-paas ho (scroll halka rehta hai)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll-in animation: viewport me aate hi slide-in, bahar jaate hi reset
  useEffect(() => {
    const blocks = root.current?.querySelectorAll(".im-intro, .im-grid");
    if (!blocks) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.25) entry.target.classList.add("im-vis");
        else if (!entry.isIntersecting) entry.target.classList.remove("im-vis");
      });
    }, { threshold: [0, 0.25] });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  // Demo loop: product add -> stock update (counter) -> low stock alert -> hold -> dobara
  useEffect(() => {
    if (reduce || !inView) return;
    let i = 0;
    let id = 0;
    const tick = () => {
      i = (i + 1) % DWELL.length;
      setStep(i);
      id = window.setTimeout(tick, DWELL[i]);
    };
    // screen par wapas aane par demo shuru se chalta hai
    id = window.setTimeout(() => {
      setStep(0);
      id = window.setTimeout(tick, DWELL[0]);
    }, 0);
    return () => window.clearTimeout(id);
  }, [reduce, inView]);

  const s = reduce ? 4 : step;
  const on = (n: number) => (s >= n ? " on" : "");
  const fromL = rtl ? "60vw" : "-60vw";
  const fromR = rtl ? "-60vw" : "60vw";
  const slide = (from: string, d: string) => ({ "--from": from, "--d": d }) as CSSProperties;
  const tilt = (deg: number) => ({ "--r": `${deg}deg` }) as CSSProperties;
  const actionIcons = [Plus, Package, ArrowLeftRight];
  const navIcons = [Home, Package, BarChart3, LayoutGrid];

  return (
    <section ref={root} className={`im${inView ? "" : " is-off"}`} dir={dir} aria-labelledby="im-title">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="im-in">
        <div className="im-grid">
          {/* ===== Left: heading + features ===== */}
          <div className="im-left">
            <div className="im-top im-intro">
              <span className="im-pill"><i />{t.pill}</span>
              <h2 id="im-title"><span>{t.title}</span><span><em>{t.gold}</em></span></h2>
              <p className="im-desc">{t.desc}</p>
            </div>

            <ul className="im-list">
              {t.features.map(([title, desc], i) => {
                return (
                  <li className="im-feat im-sl" key={title} style={slide(fromL, `${i * 0.15}s`)}>
                    <i><Check aria-hidden="true" /></i>
                    <div>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ===== Right: phone demo ===== */}
          <div className="im-fit im-sl" ref={fit} style={{ ...slide(fromR, ".15s"), height: STAGE_H * scale }}>
            <div className="im-stage" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
              <span className="im-glow" aria-hidden="true" />

              {/* Phone */}
              <div className="im-pw">
                <div className="im-phone">
                  <div className="im-screen">
                    <span className="im-notch" />
                    <div className="im-head">
                      <div className="im-sb" dir="ltr"><b>9:41</b><u /></div>
                      <div className="im-hd" dir="ltr">
                        <i className="im-zm">Z</i>Zakhira
                        <span className="sp" />
                        <span className={`im-bell${on(3)}`}><Bell aria-hidden="true" /></span>
                      </div>
                    </div>
                    <div className="im-bd" dir={dir}>
                      <div className="im-tot">
                        <div className="im-trow">
                          <span className="im-tic"><Package aria-hidden="true" /></span>
                          <div>
                            <small>{t.total}</small>
                            <b><CountUp value={s >= 2 ? TOTAL_AFTER : TOTAL_BEFORE} reduce={reduce} /></b>
                          </div>
                          <em><ArrowUp aria-hidden="true" />12%</em>
                        </div>
                        <svg className={`im-chart${s === 2 ? " draw" : ""}`} viewBox="0 0 190 46" preserveAspectRatio="none" aria-hidden="true">
                          <defs>
                            <linearGradient id="im-area" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0" stopColor={c.mint} stopOpacity=".9" />
                              <stop offset="1" stopColor={c.mint} stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path d="M0 38 C20 34 30 28 50 30 S80 18 100 23 S140 10 160 13 S182 6 190 3 V46 H0Z" fill="url(#im-area)" />
                          <path className="im-line" pathLength={1} d="M0 38 C20 34 30 28 50 30 S80 18 100 23 S140 10 160 13 S182 6 190 3" />
                        </svg>
                      </div>

                      <div>
                        <p className="im-st">{t.quick}</p>
                        <div className="im-qs">
                          {t.actions.map((label, i) => {
                            const Icon = actionIcons[i];
                            return <span className="im-q" key={label}><i><Icon aria-hidden="true" /></i>{label}</span>;
                          })}
                        </div>
                      </div>

                      <div className="im-rec">
                        <div className="im-rh"><p className="im-st">{t.recent}</p><span>{t.seeAll}</span></div>
                        {t.rows.map(([name, sub, time], i) => (
                          <div className={`im-row${i === 0 ? on(2) : ""}`} key={name}>
                            {i === 0 ? <Shirt className="ic" /> : <Bottle className="ic" />}
                            <div><b>{name}</b><small>{sub}</small></div>
                            <time>{time}</time>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="im-nav" dir={dir}>
                      {t.nav.map((label, i) => {
                        const Icon = navIcons[i];
                        return <span key={label}><Icon aria-hidden="true" />{label}</span>;
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className={`im-fc im-a${on(1)}`} style={tilt(-8)}>
                <div className="im-bob">
                  <div className="im-card" dir={dir}>
                    <Shirt className="pic" />
                    <div><b>{t.newProduct}</b><small>{t.tshirt}</small></div>
                    <span className="im-ok"><Check aria-hidden="true" /></span>
                  </div>
                </div>
              </div>

              <div className={`im-fc im-b${on(2)}`} style={tilt(-6)}>
                <div className="im-bob" style={{ animationDelay: "-1.5s" }}>
                  <div className="im-card" dir={dir}>
                    <span className="im-up"><ArrowUp aria-hidden="true" /></span>
                    <div><b>{t.updated}</b><small>{t.units}</small></div>
                  </div>
                </div>
              </div>

              <div className={`im-fc im-c${on(3)}`} style={tilt(6)}>
                <div className="im-bob" style={{ animationDelay: "-3s" }}>
                  <div className="im-card" dir={dir} style={{ display: "block" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span className="im-al">!</span>
                      <b>{t.low}</b>
                    </div>
                    <div className="im-lowrow">
                      <Bottle className="pic" />
                      <div><b>{t.bottle}</b><small>{t.left}</small></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}