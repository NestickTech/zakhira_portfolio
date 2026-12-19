"use client";

import { memo, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ArrowRight, Check } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

type Lang = "en" | "ar";
type Phase = "idle" | "moving" | "done";
type Id = "R" | "J" | "D"; // Riyadh, Jeddah, Dammam

// ---- Demo settings ----
const START: Record<Id, number> = { R: 120, J: 140, D: 30 };
const LOW = 40;                              // is se kam stock = Low Stock
const DST_ORDER: Id[] = ["D", "J", "R", "D", "R", "J"]; // kis branch ka stock kam hoga (baari baari)
const QTY_PICK = [50, 40, 30, 60, 40, 50];
const TRAVEL_MS = 1800;                      // product arrow par chalne ka time
const COUNT_MS = 900;                        // quantity update animation

// Stage design size (px). Choti screen par poora stage scale hota hai
const STAGE_W = 560;
const STAGE_H = 440;

// Pill: x 155-405, top 172 (center y = 200). Lines leave from its top-left / top-right corner (y = 180)
// Riyadh bottom = 128, Jeddah/Dammam top = 244
const ROUTES: Record<string, string> = {
  JD: "M70 244 C70 200 120 180 163 180 L397 180 C440 180 490 200 490 244",
  DJ: "M490 244 C490 200 440 180 397 180 L163 180 C120 180 70 200 70 244",
  RJ: "M280 128 L280 180 L163 180 C120 180 70 200 70 244",
  RD: "M280 128 L280 180 L397 180 C440 180 490 200 490 244",
  JR: "M70 244 C70 200 120 180 163 180 L280 180 L280 128",
  DR: "M490 244 C490 200 440 180 397 180 L280 180 L280 128",
};
// Destination par arrowhead
const HEADS: Record<Id, string> = {
  J: "M62 234 L70 242 L78 234",
  D: "M482 234 L490 242 L498 234",
  R: "M272 140 L280 130 L288 140",
};
const POS: Record<Id, CSSProperties> = {
  R: { left: 210, top: 0, width: 140 },
  J: { left: 0, top: 244, width: 140 },
  D: { left: 420, top: 244, width: 140 },
};

// Low-stock red (theme me red nahi hai)
const RED = "#d64545";
const RED_TEXT = "#b83232";

// prefers-reduced-motion ko external store ki tarah read karo (effect me setState nahi)
const REDUCE_Q = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE_Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduce = () => window.matchMedia(REDUCE_Q).matches;

const text = {
  en: {
    pill: "02. Multi-Branch Management",
    title: "Connect Your Branches, Share Your ", gold: "Inventory",
    desc: "Manage multiple branches from one central system. When stock runs low, instantly transfer products between branches and keep your business running smoothly.",
    features: [
      ["Centralized Management", "Control all branches in one place."],
      ["Stock Transfers", "Move products between branches with ease."],
      ["Branch-wise Stock", "Track inventory at each location."],
      ["Real-time Sync", "See every stock change across branches instantly."],
    ],
    about: "About Us",
    names: { R: "Riyadh Branch", J: "Jeddah Branch", D: "Dammam Branch" },
    inStock: "In Stock", lowStock: "Low Stock", updated: "Stock Updated", items: "Items",
    products: ["Hand Wash", "Sanitizer", "Face Masks", "Paper Towels"],
    qty: "Qty",
    transfer: "Transfer", moving: "Sending", sent: "Sent",
    toastTitle: "Stock Transferred Successfully!",
    toastBody: (n: number, p: string, to: string) => `${n} units of ${p} moved to ${to}.`,
  },
  ar: {
    pill: "02. إدارة الفروع المتعددة",
    title: "اربط فروعك، وشارك ", gold: "مخزونك",
    desc: "أدر فروعك المتعددة من نظام مركزي واحد. وعندما ينخفض المخزون، انقل المنتجات بين الفروع فوراً واستمر في عملك بسلاسة.",
    features: [
      ["إدارة مركزية", "تحكم في كل الفروع من مكان واحد."],
      ["نقل المخزون", "انقل المنتجات بين الفروع بسهولة."],
      ["مخزون كل فرع", "تابع المخزون في كل موقع."],
      ["مزامنة فورية", "شاهد كل تغيير في المخزون عبر الفروع فوراً."],
    ],
    about: "من نحن",
    names: { R: "فرع الرياض", J: "فرع جدة", D: "فرع الدمام" },
    inStock: "متوفر", lowStock: "مخزون منخفض", updated: "تم التحديث", items: "صنف",
    products: ["معقم يدين", "مطهر", "كمامات", "مناديل ورقية"],
    qty: "الكمية",
    transfer: "نقل", moving: "جارٍ", sent: "تم",
    toastTitle: "تم نقل المخزون بنجاح!",
    toastBody: (n: number, p: string, to: string) => `تم نقل ${n} وحدة من ${p} إلى ${to}.`,
  },
};

const css = `
  .mb{content-visibility:auto;contain-intrinsic-size:auto 720px;overflow-x:clip;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary};padding:70px 0 48px}
  .mb *{box-sizing:border-box}
  .mb-in{max-width:1240px;margin:0 auto;padding:0 max(20px,3vw)}
  .mb-top{max-width:680px;margin:0 auto 10px;text-align:center}
  .mb-grid{display:grid;grid-template-columns:minmax(0,400px) minmax(0,560px);justify-content:center;gap:40px;align-items:start}

  /* Content */
  .mb-pill{display:inline-flex;align-items:center;gap:8px;padding:4px 14px 4px 5px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16)}
  .mb[dir=rtl] .mb-pill{padding:4px 5px 4px 14px}
  .mb-pill i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.mint}}
  .mb-pill i::after{content:"";width:7px;height:7px;border-radius:50%;background:${c.forest}}
  .mb h2{margin:14px 0 10px;color:${c.forestDeep};font-size:2.25rem;font-weight:750;letter-spacing:-.035em;line-height:2.5rem}
  .mb h2 em{color:${c.gold};font-style:normal}
  .mb[dir=rtl] h2{letter-spacing:0;line-height:1.5}
  .mb-desc{max-width:600px;margin:0 auto;color:${c.ink};font-size:15.5px;line-height:1.55}
  .mb-list{display:grid;gap:14px;margin:0;padding:8px 0 0;list-style:none}
  .mb-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;margin-top:20px;padding:0 24px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 13px ${theme.typography.primary};text-decoration:none;transition:transform .2s ease,box-shadow .2s ease}
  .mb-cta:hover{transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .mb-cta:active{transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .mb-cta:focus-visible{outline:3px solid ${c.gold};outline-offset:3px}
  .mb-cta svg{width:15px;height:15px;transition:transform .2s ease}
  .mb-cta:hover svg{transform:translateX(4px)}
  .mb[dir=rtl] .mb-cta svg{transform:scaleX(-1)}
  .mb[dir=rtl] .mb-cta:hover svg{transform:scaleX(-1) translateX(4px)}
  .mb-feat{display:flex;align-items:center;gap:16px}
  .mb-feat>i{display:grid;flex:none;place-items:center;width:30px;height:30px;border-radius:9px;background:${c.forest};color:${c.white};box-shadow:0 0 0 4px rgba(201,162,77,.16)}
  .mb-feat>i svg{width:18px;height:18px;stroke-width:3.2}
  .mb-feat h3{margin:0 0 2px;color:${c.forestDeep};font-size:16px;font-weight:700}
  .mb-feat p{margin:0;color:${c.muted};font-size:14px;line-height:1.5}

  /* Branches stage: fixed-size, scaled by JS */
  .mb-fit{direction:ltr;width:100%}
  .mb-stage{position:relative;margin-inline:auto;transform-origin:top left}
  .mb-ring{position:absolute;left:90px;top:30px;width:380px;height:380px;border:1.5px dashed rgba(201,162,77,.4);border-radius:50%}
  .mb-glow{position:absolute;left:120px;top:60px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,${c.mint} 0,transparent 68%);opacity:.55}
  .mb-svg{position:absolute;inset:0;z-index:1;width:100%;height:100%;overflow:visible}
  .mb-base{fill:none;stroke:${c.gold};stroke-width:2.2;stroke-dasharray:5 7;stroke-linecap:round;opacity:.5}
  .mb-prog{fill:none;stroke:${c.gold};stroke-width:3.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;opacity:0;transition:opacity .6s ease}
  .mb-head{fill:none;stroke:${c.gold};stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .5s ease}
  .mb-svg[data-phase=moving] .mb-prog{opacity:1;animation:mb-draw ${TRAVEL_MS}ms ease forwards}
  .mb-svg[data-phase=done] .mb-prog{opacity:1}
  .mb-svg[data-phase=moving] .mb-head{opacity:1;transition-delay:${TRAVEL_MS - 300}ms}
  .mb-svg[data-phase=done] .mb-head{opacity:1}

  .mb-card{border:1px solid rgba(201,162,77,.55);background:linear-gradient(180deg,#fdf9ee 0%,#fbf5e6 100%);box-shadow:inset 0 2px 0 #fffaf0,0 2px 4px rgba(20,45,32,.05),0 10px 20px rgba(20,45,32,.1)}

  .mb-branch{position:absolute;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;height:128px;padding:0 8px;border-radius:14px;text-align:center;transition:box-shadow .5s ease,border-color .5s ease}
  .mb-branch.is-done{border-color:${c.forest};box-shadow:0 0 0 3px ${c.mint},0 0 24px rgba(31,107,69,.25),0 10px 20px rgba(20,45,32,.1)}
  .mb-shop{display:block;width:76px;height:auto;margin-bottom:4px}
  .mb-name{color:${c.forestDeep};font-size:12px;font-weight:750;line-height:1.3}
  .mb-items{margin-top:4px;color:${c.ink};font-size:11px;font-weight:600;font-variant-numeric:tabular-nums}
  .mb-tick{position:absolute;top:-11px;right:-11px;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:${c.forest};color:${c.white};box-shadow:0 4px 10px rgba(20,45,32,.25);opacity:0;transform:scale(.5);transition:opacity .4s ease,transform .4s cubic-bezier(.2,.8,.2,1)}
  .mb-tick svg{width:13px;height:13px;stroke-width:3.2}
  .is-done .mb-tick{opacity:1;transform:scale(1)}

  .mb-badge{display:inline-flex;align-items:center;gap:6px;margin-top:4px;padding:2px 9px 2px 7px;border-radius:999px;font-size:10px;font-weight:700;transition:background .4s ease,color .4s ease}
  .mb-badge i{width:6px;height:6px;border-radius:50%;background:currentColor}
  .mb-ok{background:${c.mint};color:${c.forestDeep}}
  .mb-ok i{background:${c.forest}}
  .mb-low{position:relative;background:rgba(214,69,69,.12);color:${RED_TEXT}}
  .mb-low::after{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(214,69,69,.3);opacity:0;pointer-events:none;animation:mb-pulse 1.8s ease-out infinite}
  .mb-low i{background:${RED}}

  .mb-xfer{position:absolute;z-index:2;left:155px;top:172px;width:250px;height:56px;display:flex;align-items:center;gap:8px;padding:0 8px 0 10px;border-radius:999px}
  .mb-bwrap{display:grid;flex:none;place-items:center;width:38px;height:38px;border-radius:50%;background:${c.mint}}
  .mb-bottle{flex:none;width:19px;height:29px}
  .mb-xinfo{min-width:0;flex:1}
  .mb-xinfo b{display:block;color:${c.forestDeep};font-size:12px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .mb-xinfo small{display:block;margin-top:1px;color:${c.muted};font-size:10.5px;font-weight:600}
  .mb-go{display:grid;flex:none;place-items:center;width:22px;height:22px;border-radius:50%;background:${c.mint};color:${c.forest}}
  .mb-go svg{width:12px;height:12px;stroke-width:2.6}
  .mb-btn{flex:none;min-width:72px;height:32px;padding:0 10px;display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 12px ${theme.typography.primary};cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}
  .mb-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .mb-btn:active:not(:disabled){transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .mb-btn:disabled{opacity:.85;cursor:default}
  .mb-btn:focus-visible{outline:3px solid ${c.gold};outline-offset:3px}
  .mb-btn svg{width:13px;height:13px;stroke-width:3}
  .mb-btn[data-s=moving]::after{content:"";width:6px;height:6px;border-radius:50%;background:${c.gold};animation:mb-blink .9s ease-in-out infinite}

  .mb-toast{position:absolute;z-index:2;left:140px;top:386px;width:280px;display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:13px;opacity:0;transform:translateY(12px);transition:opacity .6s ease,transform .6s ease;pointer-events:none}
  .mb-toast.on{opacity:1;transform:none}
  .mb-toast>i{display:grid;flex:none;place-items:center;width:30px;height:30px;border-radius:50%;background:${c.forest};color:${c.white}}
  .mb-toast>i svg{width:16px;height:16px;stroke-width:3}
  .mb-toast b{display:block;color:${c.forestDeep};font-size:12px;font-weight:750}
  .mb-toast small{display:block;margin-top:2px;color:${c.ink};font-size:10.5px;font-weight:500;line-height:1.35}
  .mb-spark{position:absolute;top:-7px;inset-inline-end:12px;width:18px;height:18px;color:${c.gold}}


  /* Scroll-in animation (Modules section jaisi) */
  .mb-intro>*{opacity:0;translate:-60vw 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
  .mb[dir=rtl] .mb-intro>*{translate:60vw 0}
  .mb-intro.mb-vis>*{opacity:1;translate:none}
  .mb-intro h2{transition-delay:.12s}.mb-intro .mb-desc{transition-delay:.24s}
  .mb-sl{opacity:0;translate:var(--from) 0;transition:opacity 1s ease var(--d),translate 1.3s cubic-bezier(.16,1,.3,1) var(--d)}
  .mb-vis .mb-sl{opacity:1;translate:none}
  @media(prefers-reduced-motion:reduce){.mb .mb-intro>*,.mb .mb-sl{opacity:1;translate:none!important;transition:none}}

  @keyframes mb-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
  @keyframes mb-pulse{
    0%{opacity:.7;transform:scale(1)}
    100%{opacity:0;transform:scale(1.5,1.9)}
  }
  .mb.is-off *,.mb.is-off *::after{animation-play-state:paused!important}
  @keyframes mb-blink{50%{opacity:.25}}
  @media(prefers-reduced-motion:reduce){.mb *,.mb *::before,.mb *::after{animation:none!important;transition:none!important}}

  @media(max-width:960px){
    .mb{padding:70px 0 44px}
    .mb-top{margin-bottom:12px}
    .mb-grid{grid-template-columns:1fr;justify-content:stretch;gap:24px}
    .mb-list{padding-top:0}
  }
`;

function Shop() {
  const stripes = Array.from({ length: 6 }, (_, i) => i);
  return (
    <svg className="mb-shop" viewBox="0 0 120 78" aria-hidden="true">
      <rect x="10.5" y="50" width="3" height="16" rx="1.5" fill={c.forestDeep} />
      <circle cx="12" cy="42" r="10" fill={c.forest} />
      <rect x="106.5" y="56" width="3" height="10" rx="1.5" fill={c.forestDeep} />
      <circle cx="108" cy="50" r="7" fill={c.forest} />
      <rect x="26" y="32" width="68" height="36" rx="2" fill="rgba(201,162,77,.32)" />
      <rect x="54" y="46" width="14" height="22" rx="1.5" fill={c.forest} />
      <rect x="32" y="44" width="16" height="13" rx="1.5" fill={c.white} stroke={c.forest} strokeWidth="1.5" />
      <rect x="74" y="44" width="16" height="13" rx="1.5" fill={c.white} stroke={c.forest} strokeWidth="1.5" />
      <path d="M22 32 L30 15 H90 L98 32 Z" fill={c.forestDeep} />
      {stripes.map((i) => (
        <g key={i}>
          <rect x={22 + i * 12.67} y="26" width="12.67" height="6" fill={i % 2 ? c.forest : c.forestDeep} />
          <circle cx={22 + i * 12.67 + 6.33} cy="32" r="6.33" fill={i % 2 ? c.forest : c.forestDeep} />
        </g>
      ))}
      <rect x="6" y="66" width="108" height="3" rx="1.5" fill="rgba(201,162,77,.45)" />
    </svg>
  );
}

function Bottle() {
  return (
    <svg className="mb-bottle" viewBox="0 0 30 46" aria-hidden="true">
      <rect x="11" y="1" width="9" height="5" rx="1.5" fill={c.forestDeep} />
      <rect x="13" y="6" width="5" height="4" fill={c.forest} />
      <rect x="4" y="10" width="22" height="34" rx="7" fill={c.white} stroke="rgba(201,162,77,.7)" strokeWidth="1.2" />
      <rect x="8" y="22" width="14" height="10" rx="2" fill={c.mint} />
      <rect x="10" y="26" width="10" height="2" rx="1" fill={c.forest} />
    </svg>
  );
}

const Branch = memo(function Branch({ id, name, label, tone, items, itemsLabel, done }: {
  id: Id; name: string; label: string; tone: "ok" | "low"; items: number; itemsLabel: string; done: boolean;
}) {
  return (
    <div className={`mb-branch mb-card${done ? " is-done" : ""}`} style={POS[id]}>
      <span className="mb-tick" aria-hidden="true"><Check /></span>
      <Shop />
      <b className="mb-name">{name}</b>
      <span className={`mb-badge mb-${tone}`}><i />{label}</span>
      <span className="mb-items">{items} {itemsLabel}</span>
    </div>
  );
});

const IDS: Id[] = ["R", "J", "D"];
const rand = (a: number, b: number) => Math.round(a + Math.random() * (b - a));

export default function MultiBranch({ lang = "en" }: { lang?: Lang }) {
  const t = text[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const fromL = dir === "rtl" ? "60vw" : "-60vw";
  const fromR = dir === "rtl" ? "-60vw" : "60vw";
  const slide = (from: string, d: string) => ({ "--from": from, "--d": d }) as CSSProperties;

  const [stock, setStock] = useState<Record<Id, number>>(START);
  const [phase, setPhase] = useState<Phase>("idle");
  const [move, setMove] = useState<{ src: Id; dst: Id; qty: number; product: number }>({ src: "J", dst: "D", qty: 50, product: 0 });
  const [cycle, setCycle] = useState(0);
  const reduce = useSyncExternalStore(subscribeReduce, getReduce, () => false);
  const [scale, setScale] = useState(1);

  const fit = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const alive = useRef(true);
  const wake = useRef<(() => void) | null>(null);
  const stockRef = useRef<Record<Id, number>>(START);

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
    const blocks = root.current?.querySelectorAll(".mb-intro, .mb-grid");
    if (!blocks) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.25) entry.target.classList.add("mb-vis");
        else if (!entry.isIntersecting) entry.target.classList.remove("mb-vis");
      });
    }, { threshold: [0, 0.25] });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  // Live demo: khud-ba-khud kisi branch ka stock kam hota hai, phir transfer chalta hai
  useEffect(() => {
    if (!inView) return;
    alive.current = true;
    const reduced = getReduce();

    const sleep = (ms: number) =>
      new Promise<void>((res) => {
        const id = window.setTimeout(res, ms);
        wake.current = () => { window.clearTimeout(id); res(); };
      });

    const tween = (to: Partial<Record<Id, number>>, ms: number) =>
      new Promise<void>((res) => {
        const from = { ...stockRef.current };
        const apply = (k: number) => {
          const next = { ...from };
          IDS.forEach((id) => {
            const target = to[id];
            if (target !== undefined) next[id] = Math.round(from[id] + (target - from[id]) * k);
          });
          stockRef.current = next;
          setStock(next);
        };
        if (reduced || ms <= 0) { apply(1); res(); return; }
        const t0 = performance.now();
        let last = 0;
        const step = (now: number) => {
          if (!alive.current) { res(); return; }
          const k = Math.min((now - t0) / ms, 1);
          if (k < 1 && now - last < 40) { requestAnimationFrame(step); return; } // ~25fps kaafi hai counter ke liye
          last = now;
          apply(1 - Math.pow(1 - k, 3));
          if (k < 1) requestAnimationFrame(step); else res();
        };
        requestAnimationFrame(step);
      });

    (async () => {
      let i = 0;
      await sleep(1400);
      setPhase("idle");
      while (alive.current) {
        const dst = DST_ORDER[i % DST_ORDER.length];

        // 1) dst branch ka stock kam (sales), baaki jin ka stock kam ho unka restock
        const target: Partial<Record<Id, number>> = {};
        IDS.forEach((id) => {
          if (id === dst) target[id] = rand(15, 32);
          else if (stockRef.current[id] < 80) target[id] = rand(100, 140);
        });
        await tween(target, COUNT_MS);
        if (!alive.current) return;
        await sleep(1300); // Low Stock badge ka pulse dikhne do
        if (!alive.current) return;

        // 2) sab se zyada stock wali branch se bhejo
        const cur = stockRef.current;
        const src = IDS.filter((id) => id !== dst).sort((a, b) => cur[b] - cur[a])[0];
        const qty = Math.max(20, Math.min(QTY_PICK[i % QTY_PICK.length], Math.floor((cur[src] - 40) / 10) * 10));
        setMove({ src, dst, qty, product: i % t.products.length });
        setCycle((n) => n + 1);
        setPhase("moving");
        await sleep(TRAVEL_MS);
        if (!alive.current) return;

        // 3) quantity update + success
        setPhase("done");
        await tween({ [src]: cur[src] - qty, [dst]: cur[dst] + qty }, COUNT_MS);
        if (!alive.current) return;
        await sleep(2600);
        if (!alive.current) return;
        setPhase("idle");
        await sleep(900);
        i++;
      }
    })();

    return () => {
      alive.current = false;
      wake.current?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const done = phase === "done";
  const route = ROUTES[move.src + move.dst];
  const productName = t.products[move.product % t.products.length];

  return (
    <section ref={root} className={`mb${inView ? "" : " is-off"}`} dir={dir} aria-labelledby="mb-title">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="mb-in">
        {/* ===== Heading (center) ===== */}
        <div className="mb-top mb-intro">
          <span className="mb-pill"><i />{t.pill}</span>
          <h2 id="mb-title">{t.title}<em>{t.gold}</em></h2>
          <p className="mb-desc">{t.desc}</p>
        </div>

        <div className="mb-grid">
          {/* ===== Content (left) ===== */}
          <div className="mb-side">
            <ul className="mb-list">
              {t.features.map(([title, desc], i) => (
                <li className="mb-feat mb-sl" key={title} style={slide(fromL, `${i * 0.15}s`)}>
                  <i><Check aria-hidden="true" /></i>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mb-sl" style={slide(fromL, ".6s")}>
              <a className="mb-cta" href="/about">{t.about} <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>

          {/* ===== Branches flow (right) ===== */}
          <div className="mb-fit mb-sl" ref={fit} style={{ ...slide(fromR, ".15s"), height: STAGE_H * scale }}>
            <div className="mb-stage" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
              <span className="mb-glow" aria-hidden="true" />
              <span className="mb-ring" aria-hidden="true" />

              <svg className="mb-svg" data-phase={phase} viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} aria-hidden="true">
                <path className="mb-base" d="M163 180 C120 180 70 200 70 244" />
                <path className="mb-base" d="M397 180 C440 180 490 200 490 244" />
                <circle cx="70" cy="244" r="4" fill={c.gold} />
                <circle cx="490" cy="244" r="4" fill={c.gold} />
                <path className="mb-prog" d={route} pathLength={1} />
                <path className="mb-head" d={HEADS[move.dst]} />
                {phase === "moving" && !reduce && (
                  <g key={cycle} opacity="0">
                    <animateMotion dur={`${TRAVEL_MS}ms`} path={route} fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".5 0 .2 1" />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.08;.92;1" dur={`${TRAVEL_MS}ms`} fill="freeze" />
                    <circle r="15" fill={c.forest} stroke={c.gold} strokeWidth="2.5" />
                    <text textAnchor="middle" dy=".35em" fontSize="11.5" fontWeight="800" fill={c.white}>{move.qty}</text>
                  </g>
                )}
              </svg>

              {IDS.map((id) => {
                const isDst = done && id === move.dst;
                const low = stock[id] < LOW && !isDst;
                return (
                  <Branch
                    key={id}
                    id={id}
                    name={t.names[id]}
                    tone={low ? "low" : "ok"}
                    label={isDst ? t.updated : low ? t.lowStock : t.inStock}
                    items={stock[id]}
                    itemsLabel={t.items}
                    done={isDst}
                  />
                );
              })}

              <div className="mb-xfer mb-card" dir={dir}>
                <span className="mb-bwrap"><Bottle /></span>
                <div className="mb-xinfo">
                  <b>{productName}</b>
                  <small>{t.qty}: {move.qty}</small>
                </div>
                <span className="mb-go"><ArrowRight aria-hidden="true" /></span>
                <button
                  type="button"
                  className="mb-btn"
                  data-s={phase}
                  disabled={phase !== "idle"}
                  onClick={() => wake.current?.()}
                >
                  {phase === "moving" ? t.moving : done ? <>{t.sent}<Check aria-hidden="true" /></> : t.transfer}
                </button>
              </div>

              <div className={`mb-toast mb-card${done ? " on" : ""}`} dir={dir} role="status" aria-live="polite">
                <svg className="mb-spark" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 3 L9 9" /><path d="M13 2 L13 8" /><path d="M19 6 L14 10" />
                </svg>
                <i><Check aria-hidden="true" /></i>
                <div>
                  <b>{t.toastTitle}</b>
                  <small>{t.toastBody(move.qty, productName, t.names[move.dst])}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}