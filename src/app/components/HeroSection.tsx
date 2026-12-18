"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import {
  ArrowRight,
  BarChart3,
  Box,
  FileChartColumnIncreasing,
  Handshake,
  Network,
  Play,
} from "lucide-react";
import theme from "../lib/theme";

const text = {
  en: {
    demo: "Book a Demo",
    tagline: "Business Management & Inventory System",
    title1: "Manage Your Entire",
    title2: "Business with",
    brand: "Zakhira",
    description: [
      "One connected platform to manage sales, inventory,",
      "purchasing and accounting. Simplify your daily operations",
      "and stay in control of your business.",
    ],
    explore: "Explore Features",
    benefits: [
      ["One Connected", "Business System"],
      ["Better Inventory", "Control"],
      ["Organized Financial", "Records"],
      ["Easy Business", "Management"],
    ],
  },
  ar: {
    demo: "احجز عرضًا",
    tagline: "نظام إدارة الأعمال والمخزون",
    title1: "أدر أعمالك بالكامل",
    title2: "مع",
    brand: "ذخيرة",
    description: [
      "منصة واحدة متكاملة لإدارة المبيعات والمخزون",
      "والمشتريات والمحاسبة. بسّط عملياتك اليومية",
      "وابقَ متحكمًا في أعمالك.",
    ],
    explore: "استكشف المميزات",
    benefits: [
      ["نظام أعمال", "متكامل"],
      ["تحكم أفضل", "بالمخزون"],
      ["سجلات مالية", "منظمة"],
      ["إدارة أعمال", "سهلة"],
    ],
  },
};

type Lang = "en" | "ar";

// Navbar jo language save karta hai, yahan localStorage se padhi jati hai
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

const icons = [Network, Box, FileChartColumnIncreasing, Handshake];

export default function HeroSection() {
  const t = text[useSyncExternalStore<Lang>(subscribe, readLang, () => "en")];

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <style jsx global>{`
        :root{--u:min(calc(100vw / 1672),max(calc(100svh / 941),.74px))}
        html,body{margin:0;padding:0;overflow-x:hidden;background:${theme.colors.cream}!important;color:${theme.colors.ink};color-scheme:light;font-family:${theme.typography.primary}}
        *,*::before,*::after{box-sizing:border-box}
        .hero-section{position:relative;isolation:isolate;width:100%;margin-top:-72px;overflow:hidden;background:${theme.colors.cream}}
        .hero-bg{z-index:-1;object-fit:cover;object-position:center}
        .hero-stage{position:relative;width:calc(1672 * var(--u));height:calc(830 * var(--u));margin:0 auto}
        .hero-art{position:absolute;top:calc(210 * var(--u));left:calc(850 * var(--u) + 1rem);width:calc(690 * var(--u));height:calc(431 * var(--u))}
        .hero-art-image{object-fit:contain}
        .hero-copy{position:absolute;z-index:1;top:calc(200 * var(--u));left:calc(91 * var(--u) + 2.5rem);width:calc(730 * var(--u))}
        .hero-eyebrow{display:inline-flex;height:calc(38 * var(--u));align-items:center;gap:calc(9 * var(--u));padding:0 calc(16 * var(--u)) 0 calc(13 * var(--u));border-radius:999px;color:${theme.colors.forestDeep};font-size:max(12px,calc(15.5 * var(--u)));font-weight:650;white-space:nowrap}
        .hero-eyebrow svg{width:calc(21 * var(--u));height:calc(21 * var(--u));color:${theme.colors.gold}}
        .hero-title{margin:calc(20 * var(--u)) 0 calc(28 * var(--u));color:${theme.colors.forestDeep};font-size:calc(54 * var(--u));font-weight:750;letter-spacing:-.04em;line-height:1.12}
        .hero-title span{display:block;white-space:nowrap}
        .hero-title em{position:relative;display:inline-block;color:${theme.colors.gold};font-style:normal}
        .hero-title em::after{position:absolute;right:0;bottom:calc(-9 * var(--u));left:calc(18 * var(--u));height:calc(9 * var(--u));border-top:calc(3 * var(--u)) solid ${theme.colors.gold};border-radius:50%;content:"";transform:rotate(-1deg)}
        .hero-description{margin:0;font-size:max(14px,calc(20.5 * var(--u)));letter-spacing:-.025em;line-height:1.38}
        .hero-description span{display:block;white-space:nowrap}
        .hero-actions{display:flex;align-items:center;gap:calc(24 * var(--u));margin-top:calc(36 * var(--u))}
        .hero-demo{width:calc(208 * var(--u));height:calc(54 * var(--u));font-size:max(13px,calc(18.5 * var(--u)))}
        .hero-demo svg{width:calc(19 * var(--u));height:calc(19 * var(--u))}
        .features-link{display:inline-flex;align-items:center;gap:calc(11 * var(--u));color:${theme.colors.ink};font-size:max(13px,calc(17.5 * var(--u)));font-weight:650;text-decoration:none;white-space:nowrap}
        .play-badge{display:grid;width:calc(44 * var(--u));height:calc(44 * var(--u));place-items:center;border:2px solid ${theme.colors.gold};border-radius:50%}
        .play-badge svg{width:calc(16 * var(--u));height:calc(16 * var(--u))}
        .benefits-strip{position:absolute;top:calc(650 * var(--u));left:calc(91 * var(--u));display:grid;grid-template-columns:calc(336 * var(--u)) calc(333 * var(--u)) calc(381 * var(--u)) calc(300 * var(--u));width:calc(1506 * var(--u));padding-block:calc(26 * var(--u)) 0;padding-inline:calc(101 * var(--u)) 0;border-top:1px solid rgba(178,155,119,.2)}
        .benefit-item{display:flex;align-items:center;gap:calc(16 * var(--u));height:calc(54 * var(--u))}
        .benefit-item:not(:last-child){border-inline-end:1px solid rgba(18,77,57,.3);margin-inline-end:calc(49 * var(--u))}
        .benefit-icon{display:grid;width:calc(50 * var(--u));height:calc(50 * var(--u));flex:none;place-items:center;border-radius:50%;background:${theme.colors.mint};color:${theme.colors.forestDeep}}
        .benefit-icon svg{width:calc(27 * var(--u));height:calc(27 * var(--u))}
        .benefit-label{font-size:max(12px,calc(17 * var(--u)));font-weight:520;letter-spacing:-.025em;line-height:1.35;white-space:nowrap}
        @media(max-width:1000px){
          .hero-section{margin-top:-84px;padding-top:84px}
          .hero-bg{object-position:right top;opacity:.45}
          .hero-stage{display:flex;flex-direction:column;width:100%;height:auto;padding:28px 20px}
          .hero-copy,.hero-art,.benefits-strip{position:relative;top:auto;left:auto;width:100%}
          .hero-eyebrow{height:32px;gap:8px;padding:0 12px;font-size:11.5px}
          .hero-eyebrow svg{width:16px;height:16px}
          .hero-title{margin:18px 0 18px;font-size:clamp(30px,7.5vw,48px)}
          .hero-title span,.hero-description span{display:inline;white-space:normal}
          .hero-description{font-size:15px;line-height:1.5}
          .hero-actions{flex-wrap:wrap;gap:16px;margin-top:22px}
          .hero-demo{width:170px;height:46px;font-size:15px}
          .hero-demo svg{width:18px;height:18px}
          .features-link{gap:9px;font-size:14px}
          .play-badge{width:40px;height:40px}
          .play-badge svg{width:16px;height:16px}
          .hero-art{align-self:center;height:auto;max-width:560px;aspect-ratio:690/440;margin-top:24px}
          .benefits-strip{grid-template-columns:1fr 1fr;gap:16px 10px;margin-top:20px;padding:20px 0 0}
          .benefit-item{height:auto;gap:9px}
          .benefit-item:not(:last-child){border:0;margin:0}
          .benefit-icon{width:38px;height:38px}
          .benefit-icon svg{width:20px;height:20px}
          .benefit-label{font-size:12px;white-space:normal}
        }
        .hero-eyebrow{border:1px solid #fff;background:linear-gradient(180deg,#fff 0%,#f6f6f4 100%);box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16)}
        .benefit-icon{box-shadow:${theme.effects.icon};transition:transform .25s ease}
        .benefit-item:hover .benefit-icon{transform:translateY(-4px)}
        .features-link{cursor:pointer}
        .play-badge{background:linear-gradient(180deg,${theme.colors.white},${theme.colors.creamDeep});box-shadow:${theme.effects.goldIcon};transition:transform .2s ease,box-shadow .2s ease}
        .features-link:hover .play-badge{transform:translateY(-2px) scale(1.05)}
        .features-link:active .play-badge{transform:translateY(4px);box-shadow:0 1px 0 ${theme.colors.gold}}
        .hero-eyebrow,.hero-title,.hero-description,.hero-actions,.benefits-strip{animation:rise .8s cubic-bezier(.2,.8,.2,1) both}
        .hero-title{animation-delay:.1s}.hero-description{animation-delay:.2s}.hero-actions{animation-delay:.3s}.benefits-strip{animation-delay:.45s}
        .hero-art{animation:appear 1s .25s ease both}
        [dir=rtl] .hero-title,[dir=rtl] .hero-description{letter-spacing:0;line-height:1.4}
        [dir=rtl] .benefit-label,[dir=rtl] .features-link{letter-spacing:0}
        [dir=rtl] .hero-bg{transform:scaleX(-1)}
        [dir=rtl] .play-badge svg{transform:scaleX(-1)}
        @media(min-width:1001px){
          [dir=rtl] .hero-copy,[dir=rtl] .benefits-strip{left:auto;right:calc(91 * var(--u))}
          [dir=rtl] .hero-copy{right:calc(91 * var(--u) + 2.5rem)}
          [dir=rtl] .hero-art{left:calc(132 * var(--u) - 1rem)}
        }
        @keyframes rise{from{opacity:0;transform:translateY(26px)}}
        .hero-art{cursor:pointer;transition:top .25s ease}
        @media(min-width:1001px){.hero-art:hover{top:calc(202 * var(--u))}}
        .hero-art-image{animation:float 6s ease-in-out infinite}
        @keyframes float{50%{transform:translateY(-10px)}}
        @keyframes appear{from{opacity:0;translate:0 30px}}
        @media(prefers-reduced-motion:reduce){.hero-section *{animation:none!important;transition:none!important}}
      `}</style>

      {/* public/hero/back.png */}
      <Image src="/hero/back.png" alt="" fill priority sizes="100vw" className="hero-bg" />

      <div className="hero-stage">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <BarChart3 strokeWidth={2.6} aria-hidden="true" />
            <span>{t.tagline}</span>
          </div>

          <h1 className="hero-title" id="hero-title">
            <span>{t.title1} </span>
            <span>{t.title2} <em>{t.brand}</em></span>
          </h1>

          <p className="hero-description">
            {t.description.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </p>

          <div className="hero-actions">
            <a className="demo-button hero-demo" href="#contact">
              {t.demo} <ArrowRight />
            </a>
            <a className="features-link" href="#features">
              <span className="play-badge"><Play fill="currentColor" /></span>
              {t.explore}
            </a>
          </div>
        </div>

        {/* public/hero/right2.png */}
        <a className="hero-art" href="#contact" aria-label={t.demo}>
          <Image
            src="/hero/right2.png"
            alt="Zakhira business dashboard"
            fill
            priority
            unoptimized
            className="hero-art-image"
          />
        </a>

        <div className="benefits-strip" id="features">
          {t.benefits.map(([first, second], index) => {
            const Icon = icons[index];
            return (
              <div className="benefit-item" key={index}>
                <span className="benefit-icon"><Icon strokeWidth={1.9} /></span>
                <span className="benefit-label">{first}<br />{second}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}