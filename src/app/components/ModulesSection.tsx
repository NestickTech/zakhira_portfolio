"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BarChart3, X } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

function Box3D({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d="M0 12 12 2h36L36 12Z" fill="#f7dfae" />
      <path d="M36 12 48 2v28L36 42Z" fill="#a9712f" />
      <rect y="12" width="36" height="30" fill="url(#zk-box)" />
      <path d="M14 12 26 2h8L22 12Z" fill="#c99a52" />
      <rect x="14" y="12" width="8" height="13" fill="#fbf0d4" />
    </g>
  );
}

const art: Record<string, ReactNode> = {
  sales: (
    <>
      <rect x="16" y="14" width="62" height="78" rx="8" fill="url(#zk-green)" transform="rotate(-10 47 53)" />
      <rect x="24" y="8" width="62" height="78" rx="7" fill="url(#zk-paper)" stroke={c.creamDeep} />
      <text x="33" y="25" fontSize="11" fontWeight="800" fill={c.forestDeep}>INVOICE</text>
      {[36, 47, 58, 69].map((y, i) => (
        <rect key={y} x="33" y={y} width={i % 2 ? 30 : 42} height="4" rx="2" fill={i ? "#d8d8cf" : c.green} />
      ))}
      <circle cx="87" cy="67" r="19" fill={c.gold} />
      <circle cx="87" cy="65" r="15" fill="url(#zk-gold)" />
      <text x="87" y="72" textAnchor="middle" fontSize="20" fontWeight="800" fill="#7d5d17">$</text>
    </>
  ),
  inventory: (
    <>
      <Box3D x={4} y={50} />
      <Box3D x={56} y={50} />
      <Box3D x={30} y={10} />
    </>
  ),
  purchase: (
    <>
      <path d="M6 30 16 20h58L64 30Z" fill="#f0cf94" />
      <path d="M6 30h58v38H6Z" fill="url(#zk-box)" />
      <path d="M64 30 74 20v40l-10 8Z" fill="#b9823f" />
      <path d="M68 40h20l14 18v18H68Z" fill="url(#zk-green)" />
      <path d="M75 45h11l9 12H75Z" fill={c.mint} />
      <rect x="6" y="68" width="98" height="10" rx="3" fill={c.forestDeep} />
      {[24, 87].map((x) => (
        <g key={x}>
          <circle cx={x} cy="79" r="11" fill={c.ink} />
          <circle cx={x} cy="79" r="4" fill={c.creamDeep} />
        </g>
      ))}
    </>
  ),
  accounting: (
    <>
      {[[8, 66], [27, 53], [46, 41], [65, 28]].map(([x, y]) => (
        <g key={x}>
          <rect x={x} y={y} width="13" height={90 - y} rx="3" fill="url(#zk-green)" />
          <rect x={x} y={y} width="5" height={90 - y} rx="2" fill={c.green} />
        </g>
      ))}
      <path d="M8 49 33 32l13 6 38-30M70 8h14v14" fill="none" stroke={c.gold} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[84, 77, 70, 63].map((y) => (
        <g key={y}>
          <ellipse cx="90" cy={y + 3} rx="17" ry="6" fill="#8f6b22" />
          <ellipse cx="90" cy={y} rx="17" ry="6" fill="url(#zk-gold)" stroke={c.gold} />
        </g>
      ))}
    </>
  ),
};

const modules = [
  { id: "sales", area: "a" },
  { id: "inventory", area: "b" },
  { id: "purchase", area: "c" },
  { id: "accounting", area: "d" },
];

type Module = { title: string; text: string; challenges: string[]; solutions: string[] };

const text = {
  en: {
    badge: "Business Solutions",
    heading: "Everyday Business Challenges,",
    one: "One",
    highlight: "Connected Solution",
    sub: "Simplify your daily operations with Zakhira's connected business management modules.",
    openModule: "Open module details",
    challenge: "Business Challenge",
    solution: "Zakhira Solution",
    contact: "Contact us",
    close: "Close",
    modules: {
      sales: {
        title: "Sales & Invoicing",
        text: "Manage quotations, invoices and payments.",
        challenges: ["Quotations and invoices are difficult to organize.", "Payment records are scattered.", "Finding previous sales transactions takes time."],
        solutions: ["Create and manage sales invoices.", "Prepare and manage quotations.", "Keep customer and payment records organized.", "Access invoice history."],
      },
      inventory: {
        title: "Inventory Management",
        text: "Keep products and stock organized.",
        challenges: ["Difficulty tracking product quantities.", "Uncertainty about available stock.", "Low-stock products can go unnoticed."],
        solutions: ["Organize product information.", "Monitor stock quantities.", "Check stock status.", "Identify low-stock products through alerts."],
      },
      purchase: {
        title: "Purchasing & Vendors",
        text: "Organize vendors and purchases.",
        challenges: ["Supplier information is difficult to organize.", "Purchase records are scattered.", "Tracking purchasing activities becomes complicated."],
        solutions: ["Maintain supplier records.", "Organize purchase orders.", "Manage purchasing activities.", "Keep vendor information accessible."],
      },
      accounting: {
        title: "Accounting & Finance",
        text: "Track income, expenses and reports.",
        challenges: ["Income and expenses are difficult to track.", "Financial records become disorganized.", "Understanding business financial performance takes effort."],
        solutions: ["Record business income.", "Manage expenses.", "Review financial reports.", "Monitor business financial performance."],
      },
    } as Record<string, Module>,
  },
  ar: {
    badge: "حلول الأعمال",
    heading: "تحديات الأعمال اليومية،",
    one: "وحل",
    highlight: "متكامل واحد",
    sub: "بسّط عملياتك اليومية مع وحدات ذخيرة المتكاملة لإدارة الأعمال.",
    openModule: "افتح تفاصيل الوحدة",
    challenge: "تحديات العمل",
    solution: "حل ذخيرة",
    contact: "اتصل بنا",
    close: "إغلاق",
    modules: {
      sales: {
        title: "المبيعات والفواتير",
        text: "أدر عروض الأسعار والفواتير والمدفوعات.",
        challenges: ["صعوبة تنظيم عروض الأسعار والفواتير.", "سجلات المدفوعات متفرقة.", "البحث عن عمليات البيع السابقة يستغرق وقتًا."],
        solutions: ["إنشاء فواتير المبيعات وإدارتها.", "إعداد عروض الأسعار وإدارتها.", "تنظيم سجلات العملاء والمدفوعات.", "الوصول إلى سجل الفواتير."],
      },
      inventory: {
        title: "إدارة المخزون",
        text: "نظّم المنتجات والمخزون.",
        challenges: ["صعوبة تتبع كميات المنتجات.", "عدم التأكد من المخزون المتوفر.", "قد لا يُلاحظ انخفاض مخزون المنتجات."],
        solutions: ["تنظيم معلومات المنتجات.", "مراقبة كميات المخزون.", "التحقق من حالة المخزون.", "تحديد المنتجات منخفضة المخزون عبر التنبيهات."],
      },
      purchase: {
        title: "المشتريات والموردون",
        text: "نظّم الموردين والمشتريات.",
        challenges: ["صعوبة تنظيم معلومات الموردين.", "سجلات المشتريات متفرقة.", "تتبع أنشطة الشراء يصبح معقدًا."],
        solutions: ["الاحتفاظ بسجلات الموردين.", "تنظيم أوامر الشراء.", "إدارة أنشطة الشراء.", "سهولة الوصول إلى معلومات الموردين."],
      },
      accounting: {
        title: "المحاسبة والمالية",
        text: "تتبع الدخل والمصروفات والتقارير.",
        challenges: ["صعوبة تتبع الدخل والمصروفات.", "السجلات المالية غير منظمة.", "فهم الأداء المالي للأعمال يتطلب جهدًا."],
        solutions: ["تسجيل دخل الأعمال.", "إدارة المصروفات.", "مراجعة التقارير المالية.", "متابعة الأداء المالي للأعمال."],
      },
    } as Record<string, Module>,
  },
};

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

export default function ModulesSection() {
  const [active, setActive] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const originRef = useRef<HTMLElement | null>(null);
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const rtl = lang === "ar";
  const current = active ? t.modules[active] : null;

  // Offset that places the centred panel back over the clicked card
  const fromCard = () => {
    const panel = dialogRef.current!.getBoundingClientRect();
    const card = originRef.current!.getBoundingClientRect();
    const x = card.left + card.width / 2 - (panel.left + panel.width / 2);
    const y = card.top + card.height / 2 - (panel.top + panel.height / 2);
    return `translate(${x}px, ${y}px) scale(${card.width / panel.width}, ${card.height / panel.height})`;
  };
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!active || !dialog) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    if (!reduced()) {
      dialog.animate([{ transform: fromCard(), opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 650, easing: "cubic-bezier(.16,1,.3,1)" });
    }
    return () => { document.body.style.overflow = overflow; };
  }, [active]);

  const close = () => {
    const dialog = dialogRef.current!;
    if (reduced()) return dialog.close();
    const animation = dialog.animate([{ transform: "none", opacity: 1 }, { transform: fromCard(), opacity: 0 }], { duration: 320, easing: "ease-in" });
    animation.onfinish = () => dialog.close();
  };

  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const blocks = ref.current?.querySelectorAll(".zk-head, .zk-grid");
    if (!blocks) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.25) entry.target.classList.add("zk-in");
        else if (!entry.isIntersecting) entry.target.classList.remove("zk-in");
      });
    }, { threshold: [0, 0.25] });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} dir={rtl ? "rtl" : "ltr"} className="zk" id="products" aria-labelledby="zk-heading">
      <style jsx global>{`
        .zk{overflow:hidden;padding:70px 5vw 48px;background:radial-gradient(circle at 50% 65%,${c.white} 0,${c.cream} 70%);color:${c.ink};font-family:${theme.typography.primary};text-align:center}
        .zk-badge{display:inline-flex;align-items:center;gap:8px;padding:7px 18px;border:1px solid #fff;border-radius:999px;background:linear-gradient(180deg,#fff 0%,#f6f6f4 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16);color:${c.forestDeep};font-size:12px;font-weight:${theme.typography.displayWeight}}
        .zk h2{margin:14px auto 10px;color:${c.forestDeep};font-size:1.75rem;font-weight:${theme.typography.displayWeight};line-height:1.2;letter-spacing:-.025em}
        .zk h2 em{color:${c.gold};font-style:normal}
        .zk h2 span{display:block}
        .zk-sub{margin:0;color:${c.muted};font-size:14px;line-height:1.5}
        .zk-sub:after{display:block;width:90px;height:3px;margin:14px auto 0;border-radius:3px;background:${c.gold};content:""}
        .zk[dir=rtl] .zk-head>*{translate:60vw 0}.zk[dir=rtl] .zk-head.zk-in>*{translate:none}
        .zk[dir=rtl] h2,.zk[dir=rtl] h3{letter-spacing:0;line-height:1.45}.zk[dir=rtl] .zk-more svg,.zk[dir=rtl] .zk-cta svg{transform:scaleX(-1)}.zk .zk-art{direction:ltr}
        .zk-head>*{opacity:0;translate:-60vw 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
        .zk-head.zk-in>*{opacity:1;translate:none}
        .zk-head h2{transition-delay:.12s}.zk-head .zk-sub{transition-delay:.24s}
        @media(prefers-reduced-motion:reduce){.zk .zk-head>*{opacity:1;translate:none!important;transition:none}}
        .zk-grid{display:grid;grid-template-columns:1fr;grid-template-areas:"hub" "a" "b" "c" "d";gap:18px;max-width:440px;margin:30px auto 0}
        .zk-card{position:relative;width:100%;cursor:pointer;display:flex;align-items:center;gap:14px;min-height:110px;padding:12px 16px;padding-inline-end:50px;border:1px solid ${c.white};border-radius:20px;background:linear-gradient(150deg,${c.white},${c.cream});box-shadow:${e.surface};color:inherit;font:inherit;text-align:start;opacity:0;transform:translateX(var(--from));transition:opacity 1s ease var(--d),transform 1.3s cubic-bezier(.16,1,.3,1) var(--d),box-shadow .3s ease}
        .zk-in .zk-card{opacity:1;transform:none}
        .zk-in .zk-card:hover{transition:transform .25s ease,box-shadow .25s ease;transform:translateY(-4px);box-shadow:${e.surface},0 16px 28px rgba(20,45,32,.14)}
        .zk-card:focus-visible{outline:3px solid ${c.gold};outline-offset:3px}
        .zk-open{position:absolute;inset-inline-end:14px;top:50%;display:grid;width:30px;height:30px;place-items:center;border-radius:50%;background:${c.forest};color:${c.white};opacity:.45;transform:translateY(-50%) scale(.84);transition:opacity .25s ease,transform .25s ease;pointer-events:none}
        .zk-card:hover .zk-open,.zk-card:focus-visible .zk-open{opacity:1;transform:translateY(-50%) scale(1)}
        .zk[dir=rtl] .zk-open svg{transform:scaleX(-1)}
        .zk-art{width:68px;flex:none;overflow:visible;filter:drop-shadow(1px 1px 0 rgba(122,88,30,.55)) drop-shadow(2px 2px 0 rgba(122,88,30,.3)) drop-shadow(0 10px 7px rgba(70,50,15,.28));transition:scale .35s cubic-bezier(.3,1.5,.5,1),rotate .35s ease,translate .35s ease}
        .zk-card:hover .zk-art,.zk-card:focus-within .zk-art{scale:1.07;rotate:-2deg;translate:0 -1px}
        @media(prefers-reduced-motion:reduce){.zk .zk-art{transition:none}}
        .zk-card h3{margin:0 0 4px;color:${c.forestDeep};font-size:15.5px;font-weight:${theme.typography.displayWeight};line-height:1.25}
        .zk-card p{margin:0 0 8px;color:${c.ink};font-size:12.5px;line-height:1.45}
        .zk-hub{position:relative;grid-area:hub;display:grid;min-height:160px;place-items:center}
        .zk-wires{display:none}
        .zk-core{opacity:0;transform:translateY(240px);transition:opacity .8s ease,transform 1.2s cubic-bezier(.16,1,.3,1);position:relative;width:140px;height:150px}
        .zk-disc{position:absolute;left:50%;border:1px solid ${c.creamDeep};border-radius:50%;background:linear-gradient(${c.white},${c.creamDeep});transform:translateX(-50%)}
        .zk-disc.one{bottom:0;width:136px;height:44px;box-shadow:0 8px 16px rgba(110,80,20,.14)}
        .zk-disc.two{bottom:16px;width:104px;height:35px;box-shadow:0 7px 0 ${c.creamDeep},0 0 34px rgba(186,145,61,.5)}
        .zk-logo{position:absolute;top:14px;left:50%;width:74px;height:74px;border-radius:0;background:transparent;box-shadow:none;transform:translateX(-50%)}
        .zk-modal{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;overflow:auto;border:0;background:transparent;color:${c.cream};font-family:${theme.typography.primary}}
        .zk-modal::backdrop{background:rgba(0,0,0,.9);animation:zk-fade .5s ease}
        .zk-panel{display:flex;flex-direction:column;align-items:center;justify-content:safe center;min-height:100%;max-width:940px;margin:0 auto;padding:56px 24px 32px;text-align:center}
        .zk-panel .zk-art{width:92px;flex:none;filter:drop-shadow(0 0 16px rgba(251,242,230,.35))}
        .zk-panel h3{margin:8px 0 28px;color:${c.white};font-size:2.25rem;font-weight:${theme.typography.displayWeight}}
        .zk-cols{display:grid;width:100%;grid-template-columns:1fr 1fr;margin-bottom:30px;text-align:start}
        .zk-cols>div{padding:0 36px}
        .zk-cols>div+div{border-inline-start:2px solid ${c.gold}}
        .zk-cols h4{margin:0 0 10px;color:${c.gold};font-size:19px;font-weight:${theme.typography.displayWeight}}
        .zk-cols ul{margin:0;padding-inline-start:18px}
        .zk-cols li{padding:7px 0;font-size:15px;line-height:1.5;animation:zk-rise .6s ease both}
        .zk-cols li::marker{color:${c.gold}}
        .zk-close{position:fixed;top:16px;inset-inline-end:20px;display:grid;width:32px;height:32px;place-items:center;border:0;border-radius:50%;background:${c.mint};color:${c.forestDeep};cursor:pointer}
        .zk-cta{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font-size:13px;font-weight:${theme.typography.displayWeight};text-decoration:none}
        @keyframes zk-fade{from{opacity:0}}
        @keyframes zk-rise{from{opacity:0;transform:translateY(14px)}}
        @media(hover:none){.zk-open{opacity:1;transform:translateY(-50%) scale(1)}}
        @media(max-width:640px){.zk-panel h3{font-size:1.6rem}.zk-cols{grid-template-columns:1fr;gap:20px}.zk-cols>div{padding:0}.zk-cols>div+div{padding-top:20px;border-inline-start:0;border-top:2px solid ${c.gold}}}
        @media(prefers-reduced-motion:reduce){.zk-cols li,.zk-modal::backdrop{animation:none}}
        @media(min-width:640px){.zk h2{font-size:2rem}.zk-sub{font-size:15px}.zk-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"hub hub" "a b" "c d";max-width:820px}}
        @media(min-width:1024px){
          .zk h2{font-size:2.125rem}
          .zk-grid{grid-template-columns:minmax(0,1fr) 300px minmax(0,1fr);grid-template-areas:"a hub b" "c hub d";grid-auto-rows:1fr;gap:20px 0;max-width:1060px}
          .zk-hub{min-height:0}
          .zk-wires{position:absolute;inset:0;display:block;width:100%;height:100%;clip-path:inset(-10% 50%);transition:clip-path .9s ease 1.1s}
          .zk-in .zk-wires{clip-path:inset(-10% 0)}
          .zk-dot{position:absolute;z-index:4;width:9px;height:9px;border-radius:50%;background:${c.forestDeep};box-shadow:0 0 0 3px rgba(6,63,50,.18);transform:translate(-50%,-50%) scale(0);transition:transform .35s ease 1.9s}
          .zk-in .zk-dot{transform:translate(-50%,-50%) scale(1)}
        }
        .zk-in .zk-core{opacity:1;transform:none}
        @media(max-width:1023px){.zk-dot{display:none}}
        @media(max-width:420px){.zk-card{gap:12px;padding:14px;padding-inline-end:46px}.zk-art{width:72px}}
        @media(prefers-reduced-motion:reduce){.zk-card,.zk-core{opacity:1;transform:none;transition:none}.zk-wires{clip-path:none!important;transition:none!important}.zk-dot{transform:translate(-50%,-50%)!important;transition:none!important}}
      `}</style>

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          {[["zk-green", c.green, c.forestDeep], ["zk-box", "#f3d39a", "#c68f48"], ["zk-gold", "#ffe7a3", c.gold], ["zk-paper", "#ffffff", c.creamDeep]].map(([id, from, to]) => (
            <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={from} />
              <stop offset="1" stopColor={to} />
            </linearGradient>
          ))}
        </defs>
      </svg>

      <div className="zk-head">
      <span className="zk-badge"><BarChart3 size={20} strokeWidth={3} aria-hidden="true" /> {t.badge}</span>
      <h2 id="zk-heading">
        <span>{t.heading}</span>
        <span>{t.one} <em>{t.highlight}</em></span>
      </h2>
      <p className="zk-sub">{t.sub}</p>
      </div>

      <div className="zk-grid">
        <div className="zk-hub" aria-hidden="true">
          <svg className="zk-wires" viewBox="0 0 300 326" preserveAspectRatio="none">
            <path d="M126 110C60 110 60 75 0 75M126 160C60 160 60 251 0 251M174 110C240 110 240 75 300 75M174 160C240 160 240 251 300 251" fill="none" stroke={c.forestDeep} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          {[["0%", "23%"], ["100%", "23%"], ["0%", "77%"], ["100%", "77%"]].map(([left, top]) => (
            <span className="zk-dot" key={left + top} style={{ left, top }} />
          ))}
          <div className="zk-core">
            <span className="zk-disc one" />
            <span className="zk-disc two" />
            <svg className="zk-logo" viewBox="0 0 100 100">
              <text x="50" y="78" textAnchor="middle" fontSize="86" fontWeight="900" fill="#063f32">Z</text>
            </svg>
          </div>
        </div>

        {modules.map(({ id, area }, i) => (
          <button type="button" className="zk-card" key={id} aria-haspopup="dialog"
            aria-label={`${t.modules[id].title} — ${t.openModule}`}
            onClick={(event) => { originRef.current = event.currentTarget; setActive(id); }}
            style={{ gridArea: area, "--from": (i % 2 === 1) !== rtl ? "60vw" : "-60vw", "--d": i < 2 ? "0s" : ".15s" } as CSSProperties}>
            <svg className="zk-art" viewBox="0 0 110 96" aria-hidden="true">{art[id]}</svg>
            <div>
              <h3>{t.modules[id].title}</h3>
              <p>{t.modules[id].text}</p>
            </div>
            <span className="zk-open" aria-hidden="true"><ArrowRight size={15} /></span>
          </button>
        ))}
      </div>

      <dialog ref={dialogRef} className="zk-modal" aria-labelledby="zk-modal-title"
        onClose={() => setActive(null)}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        {current && (
          <div className="zk-panel">
            <button type="button" className="zk-close" onClick={close} aria-label={t.close}><X size={18} /></button>
            <svg className="zk-art" viewBox="0 0 110 96" aria-hidden="true">{art[active!]}</svg>
            <h3 id="zk-modal-title">{current.title}</h3>
            <div className="zk-cols">
              {([[t.challenge, current.challenges], [t.solution, current.solutions]] as const).map(([heading, items], col) => (
                <div key={heading}>
                  <h4>{heading}</h4>
                  <ul>
                    {items.map((item, i) => (
                      <li key={item} style={{ animationDelay: `${0.4 + col * 0.45 + i * 0.12}s` }}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <a className="zk-cta" href="#contact" onClick={() => dialogRef.current?.close()}>{t.contact} <ArrowRight size={14} aria-hidden="true" /></a>
          </div>
        )}
      </dialog>
    </section>
  );
}
