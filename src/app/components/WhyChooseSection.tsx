"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { BarChart3, Headphones, ShieldCheck, Star, Zap } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const text = {
  en: {
    badge: "Why Choose Zakhira?",
    title1: "Smart Choice for",
    title2: "Growing Businesses",
    sub: "A complete business management solution designed to help you work smarter, save time and achieve more.",
    alt: "Business owner using Zakhira on a laptop",
    items: [
      ["Simple & Easy to Use", "Get started quickly with an intuitive and user-friendly interface."],
      ["Organized Business Management", "Keep all your business records in one organized platform."],
      ["Customer Support & Training", "Get expert support whenever you need help."],
      ["Better Business Insights", "Make smarter decisions with powerful reports and analytics."],
    ],
  },
  ar: {
    badge: "لماذا تختار ذخيرة؟",
    title1: "الخيار الذكي",
    title2: "للأعمال المتنامية",
    sub: "حل متكامل لإدارة الأعمال يساعدك على العمل بذكاء وتوفير الوقت وتحقيق المزيد.",
    alt: "صاحب عمل يستخدم ذخيرة على حاسوبه المحمول",
    items: [
      ["بسيط وسهل الاستخدام", "ابدأ بسرعة مع واجهة واضحة وسهلة الاستخدام."],
      ["إدارة أعمال منظمة", "احتفظ بجميع سجلات عملك في منصة واحدة منظمة."],
      ["دعم العملاء والتدريب", "احصل على دعم الخبراء متى احتجت إلى المساعدة."],
      ["رؤى أفضل للأعمال", "اتخذ قرارات أذكى بتقارير وتحليلات قوية."],
    ],
  },
};

const icons = [Zap, ShieldCheck, Headphones, BarChart3];

// Tailwind needs full class names (no string building), so offsets are written out.
// Each row sits further along the curve: 48px, 68px, 40px, 0px (+56px for the icon gutter).
const offsets = ["sm:ms-[104px]", "sm:ms-[124px]", "sm:ms-[96px]", "sm:ms-14"];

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

export default function WhyChooseSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dir = lang === "ar" ? -1 : 1; // mirrors slide direction for RTL

    const ctx = gsap.context(() => {
      // ONE timeline + ONE trigger (the whole section).
      // Before, every block had its own trigger, so the short heading block "left" the
      // viewport early and reversed (hid) while the list below was still on screen.
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%", // plays when the section top reaches 70% of the viewport
          end: "bottom 20%", // reverses only after the whole section has scrolled away
          toggleActions: "play reverse play reverse",
          invalidateOnRefresh: true,
        },
      });

      tl.from("[data-anim=media]", { opacity: 0, x: -60 * dir, duration: 1.2 }, 0)
        .from("[data-anim=head] > *", { opacity: 0, y: 24, duration: 0.8, stagger: 0.1 }, 0.1)
        .from("[data-anim=item]", { opacity: 0, x: 50 * dir, duration: 0.9, stagger: 0.15 }, 0.3);
    }, ref);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      ref={ref}
      id="why"
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-labelledby="why-heading"
      className="relative overflow-x-clip bg-[radial-gradient(circle_at_50%_65%,#ffffff_0,#fdf8ef_70%)] px-5 pt-[70px] pb-20 text-[#1a2b22] sm:px-[5vw]"
    >
      <div className="mx-auto grid max-w-[1060px] items-center gap-8 min-[901px]:grid-cols-[1.05fr_.95fr] max-[900px]:max-w-[560px]">
        {/* Image */}
        <div data-anim="media" className="relative isolate [container-type:inline-size]">
          {/* circle: 68% wide, 6% from the start edge, sitting on the bottom */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 start-[6%] -z-10 aspect-square w-[68%] rounded-full bg-gradient-to-br from-[#5fa886] to-[#bfe3cf] opacity-55"
          />
          {/* mask = full image above the circle + circle-shaped area below,
              so head/hands can pop out but the body is cut at the circle edge */}
          <Image
            src="/hero/why2.png"
            alt={t.alt}
            width={900}
            height={900}
            sizes="(max-width: 900px) 100vw, 55vw"
            className="relative left-4 block h-auto w-full rtl:right-4 rtl:left-auto [-webkit-mask:linear-gradient(#000,#000)_0_0/100%_calc(100%_-_8cqw)_no-repeat,radial-gradient(circle_34cqw_at_calc(40cqw_-_1rem)_calc(100%_-_34cqw),#000_99%,transparent_100%)_no-repeat] [mask:linear-gradient(#000,#000)_0_0/100%_calc(100%_-_8cqw)_no-repeat,radial-gradient(circle_34cqw_at_calc(40cqw_-_1rem)_calc(100%_-_34cqw),#000_99%,transparent_100%)_no-repeat] rtl:[-webkit-mask:linear-gradient(#000,#000)_0_0/100%_calc(100%_-_8cqw)_no-repeat,radial-gradient(circle_34cqw_at_calc(60cqw_+_1rem)_calc(100%_-_34cqw),#000_99%,transparent_100%)_no-repeat] rtl:[mask:linear-gradient(#000,#000)_0_0/100%_calc(100%_-_8cqw)_no-repeat,radial-gradient(circle_34cqw_at_calc(60cqw_+_1rem)_calc(100%_-_34cqw),#000_99%,transparent_100%)_no-repeat]"
          />
        </div>

        {/* Content */}
        <div>
          <div data-anim="head">
            <span className="inline-flex items-center gap-2 rounded-full border border-white bg-gradient-to-b from-white to-[#f6f6f4] px-4 py-[7px] text-[13px] font-bold text-[#0b3d2e] shadow-[inset_0_2px_0_#fff,inset_0_-2px_3px_rgba(20,45,32,.08),0_3px_0_#e4e1d8,0_6px_0_rgba(186,145,61,.28),0_12px_18px_rgba(20,45,32,.16)]">
              <Star size={17} aria-hidden="true" /> {t.badge}
            </span>

            <h2
              id="why-heading"
              className="mt-3.5 mb-2.5 text-[1.6rem] leading-[1.18] font-bold tracking-tight text-[#0b3d2e] sm:text-[1.75rem] min-[901px]:text-[2rem] rtl:leading-[1.45] rtl:tracking-normal"
            >
              <span className="block">{t.title1}</span>
              <span className="block text-[#ba913d]">{t.title2}</span>
            </h2>

            <p className="max-w-[460px] text-[13.5px] leading-[1.55] text-[#5b6b62]">{t.sub}</p>
            <span className="mt-2.5 block h-[3px] w-[90px] rounded-sm bg-[#ba913d]" />
          </div>

          <ul data-anim="list" className="relative mt-5 flex flex-col gap-5 pb-8 max-sm:gap-[18px] sm:gap-0">
            {/* Desktop rows are exactly 88px tall (4 x 88 = 352), and the curve is drawn on the
                same 352px grid: it passes through each row centre (y = 44, 132, 220, 308)
                at x = 60, 80, 52, 12, which is where the dots sit. */}
            <svg
              className="absolute start-0 top-0 hidden h-[352px] w-[140px] overflow-visible sm:block rtl:-scale-x-100"
              viewBox="0 0 140 352"
              fill="none"
              aria-hidden="true"
            >
              <path d="M60 44C72 69 80 100 80 132S62 190 52 220 30 296 12 308" stroke="#ba913d" strokeWidth="1.5" />
            </svg>

            {t.items.map(([title, body], i) => {
              const Icon = icons[i];
              return (
                <li
                  key={i}
                  data-anim="item"
                  className={`group relative flex items-center gap-4 sm:h-[88px] ${offsets[i]}`}
                >
                  {/* connector line + dot (desktop only) */}
                  <span aria-hidden="true" className="absolute end-full top-1/2 hidden h-px w-10 bg-[#ba913d] sm:block" />
                  <span
                    aria-hidden="true"
                    className="absolute -start-12 top-1/2 hidden size-2 -translate-y-1/2 rounded-full bg-[#ba913d] ring-[3px] ring-[#ba913d]/20 sm:block"
                  />

                  <span
                    aria-hidden="true"
                    className="grid size-[50px] flex-none place-items-center rounded-full bg-gradient-to-br from-white to-[#f3ead8] text-[#0f5a40] shadow-[0_6px_0_#cfe0d5,0_10px_16px_rgba(20,45,32,.18)] transition-transform duration-300 group-hover:scale-110 sm:size-14"
                  >
                    <Icon size={26} strokeWidth={2.4} className="drop-shadow-[1px_2px_0_rgba(186,145,61,.55)]" />
                  </span>

                  <div>
                    <h3 className="mb-[3px] text-[15px] leading-[1.3] font-bold text-[#0b3d2e]">{title}</h3>
                    <p className="max-w-[280px] text-xs leading-[1.45]">{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}