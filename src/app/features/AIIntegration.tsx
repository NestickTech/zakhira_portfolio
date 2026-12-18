"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import {
  ArrowRight, Bell, Bot, Check, CheckCheck, ChevronDown, ChevronLeft, Download,
  Paperclip, Phone, Send, Smile, Sparkles, Video,
} from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

type Lang = "en" | "ar";

// ---- Demo settings ----
// Stage design size (px). Choti screen par poora stage scale hota hai
const STAGE_W = 700;
const STAGE_H = 420;
// Steps: 0 = input me type ho raha hai, 1 = message send, 2 = AI typing dots, 3 = AI reply,
// 4 = WhatsApp par gaya, 5 = success. Har step par kitni der rukna hai (ms); step 0 ka time typing se nikalta hai
const DWELL = [0, 900, 1400, 1800, 2000, 3800];
const TYPE_MS = 45; // har character ke beech

// Brand colors jo theme me nahi hain
const WA = "#25d366";
const PDF_RED = "#d64545";

const REDUCE_Q = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE_Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getReduce = () => window.matchMedia(REDUCE_Q).matches;

const text = {
  en: {
    pill: "05. AI Integration",
    title: "AI-Powered ", gold: "Business Communication",
    desc: "Get instant assistance from Zakhira's AI and share professional documents with your customers — all in one place.",
    features: [
      ["AI Business Assistant", "Ask anything, get instant help, and automate your tasks."],
      ["Smart Invoice & Quotation Creation", "Generate professional invoices and quotations in seconds."],
      ["WhatsApp Document Sharing", "Share invoices, quotations and reports directly via WhatsApp."],
    ],
    cta: "Contact us",
    prompt: "Create an invoice for ABC Traders for 25,000 PKR.",
    reply: "Sure! Here is your invoice preview:",
    invoice: "INVOICE", client: "Client", amount: "Amount", date: "Date",
    dateVal: "18 Dec 2026",
    sendWa: "Send via WhatsApp", typing: "Type a message...",
    online: "online", thanks: "Thank you!", sent: "Invoice sent successfully!",
  },
  ar: {
    pill: "05. دمج الذكاء الاصطناعي",
    title: "تواصل أعمال مدعوم بـ", gold: "الذكاء الاصطناعي",
    desc: "احصل على مساعدة فورية من ذكاء زخيرة الاصطناعي وشارك المستندات الاحترافية مع عملائك — كل ذلك في مكان واحد.",
    features: [
      ["مساعد الأعمال الذكي", "اسأل عن أي شيء واحصل على مساعدة فورية وأتمت مهامك."],
      ["إنشاء الفواتير وعروض الأسعار", "أنشئ فواتير وعروض أسعار احترافية في ثوانٍ."],
      ["مشاركة المستندات عبر واتساب", "شارك الفواتير وعروض الأسعار والتقارير مباشرة عبر واتساب."],
    ],
    cta: "اتصل بنا",
    prompt: "أنشئ فاتورة لشركة ABC Traders بمبلغ 25,000 روبية.",
    reply: "بالتأكيد! هذه معاينة فاتورتك:",
    invoice: "فاتورة", client: "العميل", amount: "المبلغ", date: "التاريخ",
    dateVal: "18 ديسمبر 2026",
    sendWa: "إرسال عبر واتساب", typing: "اكتب رسالة...",
    online: "متصل", thanks: "شكراً لك!", sent: "تم إرسال الفاتورة بنجاح!",
  },
};

const css = `
  .ai{content-visibility:auto;contain-intrinsic-size:auto 720px;overflow-x:clip;background:radial-gradient(circle at 50% 65%,${c.white} 0,${c.cream} 70%);color:${c.ink};font-family:${theme.typography.primary};padding:36px 0 52px}
  .ai *{box-sizing:border-box}
  .ai-in{max-width:1240px;margin:0 auto;padding:0 max(20px,3vw)}
  .ai-top{max-width:700px;margin:0 auto 24px;text-align:center}
  .ai-grid{display:grid;grid-template-columns:minmax(0,350px) minmax(0,700px);justify-content:center;gap:40px;align-items:center}

  /* Heading */
  .ai-pill{display:inline-flex;align-items:center;gap:8px;padding:4px 14px 4px 5px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16)}
  .ai[dir=rtl] .ai-pill{padding:4px 5px 4px 14px}
  .ai-pill i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.mint};color:${c.gold}}
  .ai-pill i svg{width:12px;height:12px;fill:currentColor}
  .ai h2{margin:14px 0 10px;color:${c.forestDeep};font-size:2.25rem;font-weight:750;letter-spacing:-.035em;line-height:2.5rem}
  .ai h2 em{color:${c.gold};font-style:normal}
  .ai[dir=rtl] h2{letter-spacing:0;line-height:1.5}
  .ai-desc{max-width:600px;margin:0 auto;color:${c.ink};font-size:15.5px;line-height:1.55}
  .ai-rule{width:96px;height:2px;margin:16px auto 0;border-radius:2px;background:${c.gold}}

  /* Feature cards (left) */
  .ai-card{border:1px solid rgba(201,162,77,.5);background:linear-gradient(180deg,#fffdf6 0%,#fbf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,0 2px 4px rgba(20,45,32,.05),0 10px 20px rgba(20,45,32,.1)}
  .ai-fcards{display:grid;gap:12px}
  .ai-fc{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:16px}
  .ai-art{width:54px;flex:none;overflow:visible;filter:drop-shadow(1px 1px 0 rgba(122,88,30,.55)) drop-shadow(2px 2px 0 rgba(122,88,30,.3)) drop-shadow(0 7px 5px rgba(70,50,15,.28));transition:scale .35s cubic-bezier(.3,1.5,.5,1),rotate .35s ease,translate .35s ease}
  .ai-fc:hover .ai-art{scale:1.08;rotate:-3deg;translate:0 -1px}
  .ai-fc h3{margin:0 0 3px;color:${c.forestDeep};font-size:15px;font-weight:700;line-height:1.3}
  .ai-fc p{margin:0;color:${c.muted};font-size:13px;line-height:1.5}
  .ai-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;margin-top:18px;padding:0 24px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 13px ${theme.typography.primary};text-decoration:none;transition:transform .2s ease,box-shadow .2s ease}
  .ai-cta:hover{transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .ai-cta:active{transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .ai-cta:focus-visible{outline:3px solid ${c.gold};outline-offset:3px}
  .ai-cta svg{width:15px;height:15px;transition:transform .2s ease}
  .ai-cta:hover svg{transform:translateX(4px)}
  .ai[dir=rtl] .ai-cta svg{transform:scaleX(-1)}
  .ai[dir=rtl] .ai-cta:hover svg{transform:scaleX(-1) translateX(4px)}

  /* Stage: fixed-size, scaled by JS */
  .ai-fit{direction:ltr;width:100%}
  .ai-stage{position:relative;margin-inline:auto;transform-origin:top left}
  .ai-orbit{position:absolute;left:310px;top:120px;width:160px;height:160px;border:1.5px dashed rgba(201,162,77,.55);border-radius:50%}
  .ai-glow{position:absolute;left:300px;top:100px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(201,162,77,.5) 0,transparent 68%);opacity:.25;transition:opacity .6s ease}
  .ai-glow.on{opacity:1}
  .ai-tail{position:absolute;z-index:1;top:216px;height:3px;border-radius:3px;opacity:.35;transition:opacity .6s ease}
  .ai-tail.l{left:322px;width:46px;background:linear-gradient(90deg,transparent,${c.gold})}
  .ai-tail.r{left:412px;width:34px;background:linear-gradient(90deg,${c.gold},transparent)}
  .ai-tail.on{opacity:1}
  .ai-wa{position:absolute;z-index:3;left:366px;top:104px;width:48px;height:48px;filter:drop-shadow(0 6px 8px rgba(20,45,32,.25))}
  .ai-wa svg{display:block;width:100%;height:100%}
  .ai-go{position:absolute;z-index:3;left:364px;top:191px;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f3dc9a 0%,${c.gold} 70%);color:${c.forestDeep};box-shadow:0 0 0 6px rgba(201,162,77,.2),0 8px 16px rgba(20,45,32,.22);transition:transform .5s ease;isolation:isolate}
  .ai-go::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:50%;background:rgba(201,162,77,.4);opacity:0}
  .ai-go svg{width:24px;height:24px;stroke-width:2.6}
  .ai-go.on{transform:scale(1.08)}
  .ai-go.on::after{animation:ai-pulse 1.8s ease-out infinite}

  .ai-win,.ai-ph{position:absolute;z-index:2;display:flex;flex-direction:column;overflow:hidden;border-radius:16px;font-size:12px}
  .ai-win{left:0;top:8px;width:340px;height:404px}
  .ai-ph{left:440px;top:0;width:260px;height:404px}
  .ai-wh{display:flex;flex:none;align-items:center;gap:8px;height:46px;padding:0 12px;background:linear-gradient(180deg,${c.forest} 0%,${c.forestDeep} 100%);color:${c.white};font-size:13px;font-weight:700}
  .ai-wh svg{width:16px;height:16px}
  .ai-wh .sp{flex:1}
  .ai-zm{display:grid;place-items:center;width:22px;height:22px;border-radius:6px;background:${c.gold};color:${c.forestDeep};font-size:13px;font-weight:800}
  .ai-av{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:${c.mint};color:${c.forestDeep};font-size:9px;font-weight:800}
  .ai-wb{flex:1;min-height:0;overflow:hidden;padding:12px;background:#fbf8ee}

  .ai-rv{opacity:0;transform:translateY(10px);transition:opacity .5s ease,transform .5s ease}
  .ai-rv.on{opacity:1;transform:none}

  .ai-msg{display:flex;gap:8px;width:88%;margin-left:auto;padding:8px 10px;border-radius:12px 12px 4px 12px;background:${c.mint};color:${c.forestDeep};font-weight:600;line-height:1.4}
  .ai-msg>i{display:grid;flex:none;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.forest};color:${c.white}}
  .ai-msg>i svg{width:11px;height:11px;stroke-width:3.2}
  .ai-time{display:flex;align-items:center;justify-content:flex-end;gap:3px;margin-top:3px;color:${c.muted};font-size:9px;font-weight:600}
  .ai-time svg{width:12px;height:12px;color:${c.forest}}
  .ai-bot{display:flex;gap:8px;margin-top:12px}
  .ai-bot>i{display:grid;flex:none;place-items:center;width:28px;height:28px;border-radius:50%;background:${c.mint};color:${c.forest};box-shadow:0 0 0 1px rgba(201,162,77,.4)}
  .ai-bot>i svg{width:16px;height:16px;stroke-width:1.9}
  .ai-bub{flex:1;min-width:0;padding:9px 10px;border-radius:4px 12px 12px 12px;background:${c.white};border:1px solid rgba(201,162,77,.3);box-shadow:0 2px 6px rgba(20,45,32,.06)}
  .ai-bub>p{margin:0 0 7px;color:${c.forestDeep};font-size:11px;font-weight:700}
  .ai-inv{padding:8px 10px;border-radius:8px;border:1px solid rgba(20,45,32,.1);background:#fff}
  .ai-invh{display:flex;align-items:center;justify-content:space-between;padding-bottom:6px;border-bottom:1px solid rgba(20,45,32,.1);color:${c.forestDeep};font-size:9.5px;font-weight:800}
  .ai-invh span{display:flex;align-items:center;gap:5px}
  .ai-invh .ai-zm{width:14px;height:14px;border-radius:4px;font-size:9px}
  .ai-kv{margin-top:6px;padding-bottom:5px;border-bottom:1px solid rgba(20,45,32,.08)}
  .ai-kv:last-child{border-bottom:0;padding-bottom:0}
  .ai-kv small{display:block;color:${c.muted};font-size:8.5px;font-weight:600}
  .ai-kv b{display:block;color:${c.forestDeep};font-size:10px;font-weight:750}
  .ai-chip{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:5px 10px 5px 6px;border-radius:999px;background:${c.white};border:1px solid rgba(201,162,77,.45);color:${c.forestDeep};font-size:10px;font-weight:700;box-shadow:0 2px 5px rgba(20,45,32,.08)}
  .ai-chip svg{display:block;width:16px;height:16px}
  .ai-wi{display:flex;flex:none;align-items:center;gap:8px;height:40px;margin:0 10px 10px;padding:0 6px 0 10px;border-radius:12px;background:${c.white};border:1px solid rgba(201,162,77,.35);color:${c.muted};font-size:11px}
  .ai-wi svg{width:15px;height:15px;flex:none}
  .ai-wi span{flex:1}
  .ai-send{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:${c.forest};color:${c.white}}
  .ai-send svg{width:13px;height:13px}

  .ai-pav{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:${c.gold};color:${c.forestDeep};font-size:11px;font-weight:800;box-shadow:0 0 0 2px rgba(255,255,255,.35)}
  .ai-pn{flex:1;min-width:0;line-height:1.2}
  .ai-pn b{display:block;font-size:12.5px;font-weight:700}
  .ai-pn small{display:block;color:${c.mint};font-size:9.5px;font-weight:500}
  .ai-dots{display:grid;gap:2.5px}
  .ai-dots i{display:block;width:3px;height:3px;border-radius:50%;background:currentColor}
  .ai-pb{flex:1;min-height:0;overflow:hidden;padding:12px 10px;background:#f1ead6}
  .ai-thx{display:inline-flex;align-items:flex-end;gap:10px;padding:7px 10px;border-radius:4px 12px 12px 12px;background:${c.white};color:${c.forestDeep};font-size:12px;font-weight:700;box-shadow:0 1px 3px rgba(20,45,32,.1)}
  .ai-thx small{color:${c.muted};font-size:8.5px;font-weight:600}
  .ai-inb{width:94%;margin-top:10px;padding:8px;border-radius:4px 12px 12px 12px;background:${c.white};box-shadow:0 1px 3px rgba(20,45,32,.1)}
  .ai-pdf{display:flex;align-items:center;gap:8px;margin-top:8px;padding:6px 8px;border-radius:8px;background:#f4f1e6}
  .ai-pdf>i{display:grid;flex:none;place-items:center;width:22px;height:24px;border-radius:4px;background:${PDF_RED};color:${c.white};font-size:6.5px;font-style:normal;font-weight:800}
  .ai-pdf div{flex:1;min-width:0;line-height:1.25}
  .ai-pdf b{display:block;color:${c.forestDeep};font-size:9.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ai-pdf small{display:block;color:${c.muted};font-size:8.5px}
  .ai-pdf svg{flex:none;width:14px;height:14px;color:${c.muted}}
  .ai-ok{display:flex;align-items:center;gap:8px;width:90%;margin:10px 0 0 auto;padding:8px 10px;border-radius:12px 12px 4px 12px;background:${c.mint};color:${c.forestDeep};font-size:10.5px;font-weight:700;box-shadow:0 1px 3px rgba(20,45,32,.1)}
  .ai-ok>i{display:grid;flex:none;place-items:center;width:20px;height:20px;border-radius:50%;background:${c.forest};color:${c.white}}
  .ai-ok>i svg{width:11px;height:11px;stroke-width:3.4}
  .ai-ok div{flex:1}


  /* Scroll-in animation (Modules section jaisi) */
  .ai-head>*{opacity:0;translate:-60vw 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
  .ai[dir=rtl] .ai-head>*{translate:60vw 0}
  .ai-head.ai-vis>*{opacity:1;translate:none}
  .ai-head h2{transition-delay:.12s}.ai-head .ai-desc{transition-delay:.24s}.ai-head .ai-rule{transition-delay:.36s}
  .ai-sl{opacity:0;translate:var(--from) 0;transition:opacity 1s ease var(--d),translate 1.3s cubic-bezier(.16,1,.3,1) var(--d)}
  .ai-vis .ai-sl{opacity:1;translate:none}
  @media(prefers-reduced-motion:reduce){.ai .ai-head>*,.ai .ai-sl{opacity:1;translate:none!important;transition:none}}

  /* Typing */
  .ai-wi span{line-height:1.3}
  .ai-wi .ai-typed{color:${c.forestDeep};font-weight:600}
  .ai-caret{display:inline-block;width:1.5px;height:12px;margin-inline-start:1px;vertical-align:-2px;background:${c.forest};animation:ai-blink .8s steps(1) infinite}
  .ai-send{transition:transform .3s ease,background .3s ease,color .3s ease}
  .ai-send.on{transform:scale(1.15);background:${c.gold};color:${c.forestDeep}}
  .ai-slot{position:relative}
  .ai-typing{position:absolute;top:12px;left:0;margin:0}
  .ai-dotsb{display:flex;flex:none;align-items:center;gap:4px;padding:11px 12px}
  .ai-dotsb i{width:6px;height:6px;border-radius:50%;background:${c.forest};animation:ai-bounce 1s ease-in-out infinite}
  .ai-dotsb i:nth-child(2){animation-delay:.15s}.ai-dotsb i:nth-child(3){animation-delay:.3s}
  @keyframes ai-blink{50%{opacity:0}}
  @keyframes ai-bounce{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}

  @keyframes ai-pulse{
    0%{opacity:.7;transform:scale(1)}
    100%{opacity:0;transform:scale(1.9)}
  }
  .ai.is-off *,.ai.is-off *::after{animation-play-state:paused!important}
  @media(prefers-reduced-motion:reduce){.ai *,.ai *::before,.ai *::after{animation:none!important;transition:none!important}}

  @media(max-width:960px){
    .ai{padding:28px 0 44px}
    .ai-top{margin-bottom:20px}
    .ai-grid{grid-template-columns:1fr;justify-content:stretch;gap:24px}
  }
`;

// 3D-style icons (same look as the Modules section art)
const ART: ReactNode[] = [
  // AI assistant
  <>
    <line x1="55" y1="8" x2="55" y2="22" stroke={c.forestDeep} strokeWidth="4" strokeLinecap="round" />
    <circle cx="55" cy="8" r="6" fill="url(#ai-gold)" />
    <rect x="12" y="42" width="11" height="22" rx="5.5" fill="url(#ai-gold)" />
    <rect x="87" y="42" width="11" height="22" rx="5.5" fill="url(#ai-gold)" />
    <rect x="20" y="22" width="70" height="62" rx="18" fill="url(#ai-green)" />
    <rect x="29" y="33" width="52" height="38" rx="12" fill={c.mint} />
    <circle cx="44" cy="50" r="6" fill={c.forestDeep} />
    <circle cx="66" cy="50" r="6" fill={c.forestDeep} />
    <path d="M45 62q10 7 20 0" fill="none" stroke={c.forestDeep} strokeWidth="3.5" strokeLinecap="round" />
    <path d="M96 6l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="url(#ai-gold)" />
  </>,
  // Invoice
  <>
    <rect x="14" y="14" width="62" height="74" rx="8" fill="url(#ai-green)" transform="rotate(-10 45 51)" />
    <rect x="24" y="8" width="62" height="76" rx="7" fill="url(#ai-paper)" stroke={c.creamDeep} />
    <rect x="33" y="19" width="28" height="6" rx="3" fill={c.forestDeep} />
    {[33, 44, 55, 66].map((y, i) => (
      <rect key={y} x="33" y={y} width={i % 2 ? 30 : 42} height="4" rx="2" fill={i ? "#d8d8cf" : c.green} />
    ))}
    <circle cx="84" cy="70" r="19" fill={c.gold} />
    <circle cx="84" cy="68" r="15" fill="url(#ai-gold)" />
    <path d="M84 60v16M76 68h16" stroke="#7d5d17" strokeWidth="5" strokeLinecap="round" />
  </>,
  // WhatsApp sharing
  <>
    <path d="M18 10h66a12 12 0 0 1 12 12v34a12 12 0 0 1-12 12H52L32 84V68H18A12 12 0 0 1 6 56V22A12 12 0 0 1 18 10z" fill="url(#ai-green)" />
    <g transform="translate(33 24) scale(1.6)">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="#fff" />
    </g>
    <circle cx="90" cy="70" r="18" fill={c.gold} />
    <circle cx="90" cy="68" r="14" fill="url(#ai-gold)" />
    <g transform="translate(80 58) scale(.85)">
      <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" fill="none" stroke="#7d5d17" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </>,
];

// WhatsApp-style glyph (green circle + white bubble + phone)
function Wa() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill={WA} />
      <path d="M12 3.9a8.1 8.1 0 0 0-6.95 12.25L3.9 20.1l4-1.05A8.1 8.1 0 1 0 12 3.9z" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      <g transform="translate(7.4 7.3) scale(.4)">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function InvoiceCard({ t }: { t: (typeof text)["en"] }) {
  return (
    <div className="ai-inv">
      <div className="ai-invh">
        <span><i className="ai-zm">Z</i>Zakhira</span>
        <span>{t.invoice}</span>
      </div>
      <div className="ai-kv"><small>{t.client}</small><b>ABC Traders</b></div>
      <div className="ai-kv"><small>{t.amount}</small><b>PKR 25,000</b></div>
      <div className="ai-kv"><small>{t.date}</small><b>{t.dateVal}</b></div>
    </div>
  );
}

// Input bar alag component: typing ke 22 updates/sec sirf isi ko re-render karte hain, poore section ko nahi
function TypingInput({ prompt, placeholder, dir, run }: { prompt: string; placeholder: string; dir: "ltr" | "rtl"; run: boolean }) {
  const [typed, setTyped] = useState(0);
  const len = prompt.length;

  useEffect(() => {
    if (!run) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= len) window.clearInterval(id);
    }, TYPE_MS);
    return () => { window.clearInterval(id); setTyped(0); };
  }, [run, len]);

  const typing = run && typed > 0;
  return (
    <div className="ai-wi" dir={dir}>
      <Paperclip aria-hidden="true" />
      <span className={typing ? "ai-typed" : ""}>
        {typing ? prompt.slice(0, typed) : placeholder}
        {typing && <u className="ai-caret" />}
      </span>
      <Smile aria-hidden="true" />
      <i className={`ai-send${typing && typed >= len ? " on" : ""}`}><Send aria-hidden="true" /></i>
    </div>
  );
}

export default function AIIntegration({ lang = "en" }: { lang?: Lang }) {
  const t = text[lang];
  const rtl = lang === "ar";
  const dir = rtl ? "rtl" : "ltr";
  const len = t.prompt.length;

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
    const blocks = root.current?.querySelectorAll(".ai-head, .ai-grid");
    if (!blocks) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.25) entry.target.classList.add("ai-vis");
        else if (!entry.isIntersecting) entry.target.classList.remove("ai-vis");
      });
    }, { threshold: [0, 0.25] });
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  // Demo loop: typing -> send -> AI typing -> reply -> WhatsApp -> success -> dobara
  useEffect(() => {
    if (reduce || !inView) return;
    let i = 0;
    let id = 0;
    const dwell = (n: number) => (n === 0 ? len * TYPE_MS + 700 : DWELL[n]);
    const tick = () => {
      i = (i + 1) % DWELL.length;
      setStep(i);
      id = window.setTimeout(tick, dwell(i));
    };
    // screen par wapas aane par demo shuru se chalta hai
    id = window.setTimeout(() => {
      setStep(0);
      id = window.setTimeout(tick, dwell(0));
    }, 0);
    return () => window.clearTimeout(id);
  }, [reduce, len, inView]);

  const s = reduce ? 5 : step;
  const on = (n: number) => (s >= n ? " on" : "");
  const fromL = rtl ? "60vw" : "-60vw";
  const fromR = rtl ? "-60vw" : "60vw";
  const slide = (from: string, d: string) => ({ "--from": from, "--d": d }) as CSSProperties;

  return (
    <section ref={root} className={`ai${inView ? "" : " is-off"}`} dir={dir} aria-labelledby="ai-title">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          {[["ai-green", c.green, c.forestDeep], ["ai-gold", "#ffe7a3", c.gold], ["ai-paper", "#ffffff", c.creamDeep]].map(([id, from, to]) => (
            <linearGradient key={id} id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={from} />
              <stop offset="1" stopColor={to} />
            </linearGradient>
          ))}
        </defs>
      </svg>
      <div className="ai-in">
        {/* ===== Heading (center) ===== */}
        <div className="ai-top ai-head">
          <span className="ai-pill"><i><Sparkles aria-hidden="true" /></i>{t.pill}</span>
          <h2 id="ai-title">{t.title}<em>{t.gold}</em></h2>
          <p className="ai-desc">{t.desc}</p>
          <div className="ai-rule" aria-hidden="true" />
        </div>

        <div className="ai-grid">
          {/* ===== Features (left) ===== */}
          <div className="ai-side">
            <ul className="ai-fcards" style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {t.features.map(([title, desc], i) => (
                <li className="ai-fc ai-card ai-sl" key={title} style={slide(fromL, `${i * 0.15}s`)}>
                  <svg className="ai-art" viewBox="0 0 110 96" aria-hidden="true">{ART[i]}</svg>
                  <div><h3>{title}</h3><p>{desc}</p></div>
                </li>
              ))}
            </ul>
            <div className="ai-sl" style={slide(fromL, ".45s")}>
              <a className="ai-cta" href="#contact">{t.cta} <ArrowRight aria-hidden="true" /></a>
            </div>
          </div>

          {/* ===== Demo (right) ===== */}
          <div className="ai-fit ai-sl" ref={fit} style={{ ...slide(fromR, ".15s"), height: STAGE_H * scale }}>
            <div className="ai-stage" style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
              <span className={`ai-glow${on(4)}`} aria-hidden="true" />
              <span className="ai-orbit" aria-hidden="true" />
              <span className={`ai-tail l${on(4)}`} aria-hidden="true" />
              <span className={`ai-tail r${on(4)}`} aria-hidden="true" />
              <span className="ai-wa" aria-hidden="true"><Wa /></span>
              <span className={`ai-go${on(4)}`} aria-hidden="true"><ArrowRight /></span>

              {/* Zakhira chat */}
              <div className="ai-win ai-card">
                <div className="ai-wh">
                  <i className="ai-zm">Z</i>Zakhira
                  <span className="sp" />
                  <Bell aria-hidden="true" />
                  <span className="ai-av">AS</span>
                  <ChevronDown aria-hidden="true" />
                </div>
                <div className="ai-wb">
                  <div className={`ai-rv${on(1)}`}>
                    <div className="ai-msg">
                      <i><Check aria-hidden="true" /></i>
                      <span dir={dir}>{t.prompt}</span>
                    </div>
                    <div className="ai-time">10:24 AM <CheckCheck aria-hidden="true" /></div>
                  </div>
                  <div className="ai-slot">
                    <div className={`ai-bot ai-typing ai-rv${s === 2 ? " on" : ""}`} aria-hidden="true">
                      <i><Bot aria-hidden="true" /></i>
                      <div className="ai-bub ai-dotsb"><i /><i /><i /></div>
                    </div>
                    <div className={`ai-bot ai-rv${on(3)}`}>
                      <i><Bot aria-hidden="true" /></i>
                      <div className="ai-bub">
                        <p dir={dir}>{t.reply}</p>
                        <InvoiceCard t={t} />
                        <span className="ai-chip"><span style={{ width: 16, height: 16, display: "block" }}><Wa /></span>{t.sendWa}</span>
                        <div className="ai-time">10:24 AM</div>
                      </div>
                    </div>
                  </div>
                </div>
                <TypingInput prompt={t.prompt} placeholder={t.typing} dir={dir} run={!reduce && inView && step === 0} />
              </div>

              {/* WhatsApp chat */}
              <div className="ai-ph ai-card">
                <div className="ai-wh">
                  <ChevronLeft aria-hidden="true" />
                  <span className="ai-pav">AT</span>
                  <div className="ai-pn" dir={dir}><b>ABC Traders</b><small>{t.online}</small></div>
                  <Video aria-hidden="true" />
                  <Phone aria-hidden="true" />
                  <span className="ai-dots" aria-hidden="true"><i /><i /><i /></span>
                </div>
                <div className="ai-pb">
                  <div className="ai-thx" dir={dir}>{t.thanks}<small>10:25 AM</small></div>
                  <div className={`ai-inb ai-rv${on(4)}`}>
                    <InvoiceCard t={t} />
                    <div className="ai-pdf">
                      <i>PDF</i>
                      <div><b>Invoice_ABC_Traders.pdf</b><small>245 KB</small></div>
                      <Download aria-hidden="true" />
                    </div>
                    <div className="ai-time">10:25 AM</div>
                  </div>
                  <div className={`ai-ok ai-rv${on(5)}`}>
                    <i><Check aria-hidden="true" /></i>
                    <div dir={dir}>{t.sent}<div className="ai-time">10:25 AM <CheckCheck aria-hidden="true" /></div></div>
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