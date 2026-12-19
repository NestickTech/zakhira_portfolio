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

const text = {
  en: {
    demo: "Book a Demo",
    tagline: "Business Management & Inventory System",
    title1: "Run Your Business",
    title2: "Smarter with",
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
    title1: "أدر أعمالك",
    title2: "بذكاء مع",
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
    <section
      // --u = screen ke hisab se scale unit. Poora layout calc(N*var(--u)) par chalta hai
      className="relative isolate -mt-[72px] w-full overflow-hidden bg-cream text-ink [--u:min(calc(100vw/1672),max(calc(100svh/941),.74px))] max-[1000px]:-mt-[84px] max-[1000px]:pt-[84px]"
      id="home"
      aria-labelledby="hero-title"
    >
      {/* public/hero/back.png */}
      <Image
        src="/hero/back.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center max-[1000px]:object-right-top max-[1000px]:opacity-45 rtl:-scale-x-100"
      />

      <div className="relative mx-auto h-[calc(830*var(--u))] w-[calc(1672*var(--u))] max-[1000px]:flex max-[1000px]:h-auto max-[1000px]:w-full max-[1000px]:flex-col max-[1000px]:px-5 max-[1000px]:py-7">
        {/* ===== Left: text ===== */}
        <div className="absolute left-[calc(91*var(--u)_+_2.5rem)] top-[calc(200*var(--u))] z-[1] w-[calc(730*var(--u))] max-[1000px]:relative max-[1000px]:inset-auto max-[1000px]:w-full min-[1001px]:rtl:left-auto min-[1001px]:rtl:right-[calc(91*var(--u)_+_2.5rem)]">
          <div className="inline-flex h-[calc(38*var(--u))] animate-[rise_.8s_cubic-bezier(.2,.8,.2,1)_both] items-center gap-[calc(9*var(--u))] whitespace-nowrap rounded-full border border-white bg-gradient-to-b from-white to-[#f6f6f4] pe-[calc(16*var(--u))] ps-[calc(13*var(--u))] text-[max(12px,calc(15.5*var(--u)))] font-[650] text-forest-deep shadow-[inset_0_2px_0_#fff,inset_0_-2px_3px_rgba(20,45,32,.08),0_3px_0_#e4e1d8,0_6px_0_rgba(186,145,61,.28),0_12px_18px_rgba(20,45,32,.16)] max-[1000px]:h-8 max-[1000px]:gap-2 max-[1000px]:px-3 max-[1000px]:text-[11.5px]">
            <BarChart3
              strokeWidth={2.6}
              aria-hidden="true"
              className="size-[calc(21*var(--u))] text-gold max-[1000px]:size-4"
            />
            <span>{t.tagline}</span>
          </div>

          <h1
            id="hero-title"
            className="mb-[calc(28*var(--u))] mt-[calc(20*var(--u))] animate-[rise_.8s_cubic-bezier(.2,.8,.2,1)_.1s_both] text-[calc(54*var(--u))] font-[750] leading-[1.12] tracking-[-.04em] text-forest-deep max-[1000px]:mb-[18px] max-[1000px]:mt-[18px] max-[1000px]:text-[clamp(30px,7.5vw,48px)] rtl:leading-[1.4] rtl:tracking-normal"
          >
            <span className="block whitespace-nowrap max-[1000px]:inline max-[1000px]:whitespace-normal">
              {t.title1}{" "}
            </span>
            <span className="block whitespace-nowrap max-[1000px]:inline max-[1000px]:whitespace-normal">
              {t.title2}{" "}
              <em className="relative inline-block not-italic text-gold after:absolute after:bottom-[calc(-9*var(--u))] after:end-0 after:start-[calc(18*var(--u))] after:h-[calc(9*var(--u))] after:-rotate-1 after:rounded-[50%] after:border-t-[calc(3*var(--u))] after:border-gold after:content-['']">
                {t.brand}
              </em>
            </span>
          </h1>

          <p className="m-0 animate-[rise_.8s_cubic-bezier(.2,.8,.2,1)_.2s_both] text-[max(14px,calc(20.5*var(--u)))] leading-[1.38] tracking-[-.025em] max-[1000px]:text-[15px] max-[1000px]:leading-[1.5] rtl:leading-[1.4] rtl:tracking-normal">
            {t.description.map((line) => (
              <span
                key={line}
                className="block whitespace-nowrap max-[1000px]:inline max-[1000px]:whitespace-normal"
              >
                {line}{" "}
              </span>
            ))}
          </p>

          <div className="mt-[calc(36*var(--u))] flex animate-[rise_.8s_cubic-bezier(.2,.8,.2,1)_.3s_both] items-center gap-[calc(24*var(--u))] max-[1000px]:mt-[22px] max-[1000px]:flex-wrap max-[1000px]:gap-4">
            <a
              className="flex h-[calc(54*var(--u))] w-[calc(208*var(--u))] items-center justify-center gap-2 rounded-full bg-forest px-5 text-[max(13px,calc(18.5*var(--u)))] font-semibold text-white shadow-[0_8px_16px_rgba(6,71,51,.22)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none max-[1000px]:h-[46px] max-[1000px]:w-[170px] max-[1000px]:text-[15px]"
              href="#contact"
            >
              {t.demo} <ArrowRight className="size-[calc(19*var(--u))] max-[1000px]:size-[18px]" />
            </a>

            <a
              className="group inline-flex cursor-pointer items-center gap-[calc(11*var(--u))] whitespace-nowrap text-[max(13px,calc(17.5*var(--u)))] font-[650] text-ink no-underline max-[1000px]:gap-[9px] max-[1000px]:text-sm rtl:tracking-normal"
              href="/features"
            >
              <span className="grid size-[calc(44*var(--u))] place-items-center rounded-full border-2 border-gold bg-gradient-to-b from-white to-cream-deep shadow-[0_5px_0_#ba913d,0_11px_16px_rgba(110,80,20,.22)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 group-active:translate-y-1 group-active:shadow-[0_1px_0_#ba913d] max-[1000px]:size-10">
                <Play
                  fill="currentColor"
                  className="size-[calc(16*var(--u))] rtl:-scale-x-100 max-[1000px]:size-4"
                />
              </span>
              {t.explore}
            </a>
          </div>
        </div>

        {/* ===== Right: dashboard image (public/hero/right2.png) ===== */}
        <a
          className="absolute left-[calc(850*var(--u)_+_1rem)] top-[calc(210*var(--u))] h-[calc(431*var(--u))] w-[calc(690*var(--u))] animate-[appear_1s_.25s_ease_both] cursor-pointer transition-[top] duration-[250ms] min-[1001px]:hover:top-[calc(202*var(--u))] min-[1001px]:rtl:left-[calc(132*var(--u)_-_1rem)] max-[1000px]:relative max-[1000px]:inset-auto max-[1000px]:mt-6 max-[1000px]:aspect-[690/440] max-[1000px]:h-auto max-[1000px]:w-full max-[1000px]:max-w-[560px] max-[1000px]:self-center"
          href="#contact"
          aria-label={t.demo}
        >
          <Image
            src="/hero/right2.png"
            alt="Zakhira business dashboard"
            fill
            priority
            unoptimized
            className="animate-[float_6s_ease-in-out_infinite] object-contain"
          />
        </a>

        {/* ===== Bottom: benefits strip ===== */}
        <div
          id="features"
          className="absolute left-[calc(91*var(--u))] top-[calc(650*var(--u))] grid w-[calc(1506*var(--u))] animate-[rise_.8s_cubic-bezier(.2,.8,.2,1)_.45s_both] grid-cols-[calc(336*var(--u))_calc(333*var(--u))_calc(381*var(--u))_calc(300*var(--u))] border-t border-[rgba(178,155,119,.2)] pe-0 ps-[calc(101*var(--u))] pt-[calc(26*var(--u))] max-[1000px]:relative max-[1000px]:inset-auto max-[1000px]:mt-5 max-[1000px]:w-full max-[1000px]:grid-cols-2 max-[1000px]:gap-x-2.5 max-[1000px]:gap-y-4 max-[1000px]:ps-0 max-[1000px]:pt-5 min-[1001px]:rtl:left-auto min-[1001px]:rtl:right-[calc(91*var(--u))]"
        >
          {t.benefits.map(([first, second], index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="group flex h-[calc(54*var(--u))] items-center gap-[calc(16*var(--u))] not-last:me-[calc(49*var(--u))] not-last:border-e not-last:border-[rgba(18,77,57,.3)] max-[1000px]:h-auto max-[1000px]:gap-[9px] max-[1000px]:not-last:me-0 max-[1000px]:not-last:border-0"
              >
                <span className="grid size-[calc(50*var(--u))] flex-none place-items-center rounded-full bg-mint text-forest-deep shadow-[inset_0_2px_0_rgba(255,255,255,.8),0_4px_0_#b7c7a6,0_9px_14px_rgba(20,60,40,.18)] transition-transform duration-[250ms] group-hover:-translate-y-1 max-[1000px]:size-[38px]">
                  <Icon
                    strokeWidth={1.9}
                    className="size-[calc(27*var(--u))] max-[1000px]:size-5"
                  />
                </span>
                <span className="whitespace-nowrap text-[max(12px,calc(17*var(--u)))] font-[520] leading-[1.35] tracking-[-.025em] max-[1000px]:whitespace-normal max-[1000px]:text-[12px] rtl:tracking-normal">
                  {first}
                  <br />
                  {second}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
