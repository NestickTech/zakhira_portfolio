"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { ArrowRight, BarChart3, Check, FileCode, FileText, MapPin, Package, QrCode, ShieldCheck, Store } from "lucide-react";
import gsap from "gsap";
import MultiBranch from "./MultiBranch";
import AIIntegration from "./AIIntegration";
import InventoryMobile from "./InventoryMobile";
import DemoForm from "./DemoForm";
import GrowGlobally from "./GrowGlobally";

type Lang = "en" | "ar";

const read = (key: string) => {
  try { return localStorage.getItem(key) ?? ""; } catch { return ""; }
};
const subscribe = (notify: () => void) => {
  window.addEventListener("lang-change", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("lang-change", notify);
    window.removeEventListener("storage", notify);
  };
};
const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => "");

// Hero me laptop wali image: public/hero/dash.png
const DASH_IMG = "/hero/dash.png";

// Orbit ek chakkar kitne seconds me poora kare (kam = tez)
const ORBIT_SECONDS = 26;

const pointIcons = [ShieldCheck, Package, FileText];

const text = {
  en: {
    badge: "Complete Business Platform",
    lines: ["One Business.", "Every Branch."], gold: "Complete Control.",
    points: [["Multi-Branch", "Management"], ["Smart", "Inventory"], ["E-Invoicing", "(ZATCA / FATOORA)"]],
    explore: "Explore Features",
    saudi: "Saudi Arabia",
    branchTitle: "Multi-Branch", branchSub: "Central Control", branchStatus: "All Synced",
    zatcaTitle: "ZATCA / FATOORA", zatcaSub: "E-Invoicing", zatcaStatus: "Integrated",
    invTag: "e-Invoice", invTitle: "Tax Invoice",
    invRows: [["No:", "INV-0125"], ["Date:", "17/12/26"], ["Client:", "ABC Co."]],
    invOk: "ZATCA Cleared", invXml: ["XML", "Ready"],
  },
  ar: {
    badge: "منصة أعمال متكاملة",
    lines: ["عمل واحد.", "كل فرع."], gold: "تحكم كامل.",
    points: [["إدارة الفروع", "المتعددة"], ["مخزون", "ذكي"], ["الفوترة الإلكترونية", "(زاتكا / فاتورة)"]],
    explore: "استكشف المميزات",
    saudi: "السعودية",
    branchTitle: "فروع متعددة", branchSub: "تحكم مركزي", branchStatus: "متزامنة",
    zatcaTitle: "زاتكا / فاتورة", zatcaSub: "فوترة إلكترونية", zatcaStatus: "متكامل",
    invTag: "إلكترونية", invTitle: "فاتورة ضريبية",
    invRows: [["رقم:", "INV-0125"], ["التاريخ:", "17/12/26"], ["العميل:", "ABC"]],
    invOk: "تم الإقرار", invXml: ["XML", "جاهز"],
  },
};

// Shared look for the floating cards (Tailwind needs the full string, so it lives in one constant)
const card =
  "border border-[#c9a24d]/60 bg-gradient-to-b from-[#fdf8ec] to-[#fcf6e8] shadow-[inset_0_2px_0_#fffaf0,inset_0_-5px_8px_-7px_rgba(186,145,61,.1),0_1px_2px_rgba(20,45,32,.05),0_6px_12px_rgba(20,45,32,.1)]";

// Satellite i sits at 0 / 90 / 180 / 270deg on the orbit.
// "sat" rotates the arm out to its position, "back" rotates the card straight again.
const sats = [
  { sat: "rotate-0", back: "rotate-0" },
  { sat: "rotate-90", back: "-rotate-90" },
  { sat: "rotate-180", back: "-rotate-180" },
  { sat: "rotate-[270deg]", back: "-rotate-[270deg]" },
];

/**
 * One satellite = 3 layers, none of them share a transform with GSAP:
 *  1. arm    (Tailwind rotate)        -> puts the card at its angle on the circle
 *  2. anchor (Tailwind centre+counter)-> centres the card and cancels the arm's angle
 *  3. data-ft=counter (GSAP)          -> cancels the orbit's spin so the card stays upright
 */
function Sat({ i, children }: { i: number; children: ReactNode }) {
  return (
    <div className={`absolute inset-0 ${sats[i].sat}`}>
      <div
        className={`absolute top-0 left-1/2 w-max -translate-x-1/2 -translate-y-1/2 ${sats[i].back} max-[560px]:scale-[.72]`}
      >
        <div data-ft="counter">{children}</div>
      </div>
    </div>
  );
}

function Status({ children }: { children: ReactNode }) {
  return (
    <span className="mt-[3px] inline-flex items-center gap-[5px] rounded-full bg-[#d4ebdd] py-0.5 ps-[3px] pe-2 text-[9.5px] font-bold text-[#0b3d2e]">
      <i className="grid size-3 place-items-center rounded-full bg-[#0f5a40] text-white">
        <Check className="size-[7px]" strokeWidth={3.4} aria-hidden="true" />
      </i>
      {children}
    </span>
  );
}

function Chip({ icon, title, sub, status }: { icon: ReactNode; title: string; sub: string; status: string }) {
  return (
    <div className={`flex items-center gap-2 rounded-xl px-2.5 py-[7px] ${card}`}>
      <i className="grid size-7 flex-none place-items-center rounded-[9px] bg-[#0f5a40] text-white [&_svg]:size-[15px]">
        {icon}
      </i>
      <div>
        <b className="block text-[11.5px] leading-[1.25] font-bold whitespace-nowrap text-[#0b3d2e]">{title}</b>
        <small className="block text-[10.5px] font-semibold text-[#1a2b22]">{sub}</small>
        <Status>{status}</Status>
      </div>
    </div>
  );
}

export default function FeaturesPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);
  const orbitTl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dir = lang === "ar" ? -1 : 1;

    const ctx = gsap.context(() => {
      // Entrance
      gsap.from("[data-ft=copy] > *", { opacity: 0, y: 26, duration: 0.8, stagger: 0.1, ease: "power3.out" });
      gsap.from("[data-ft=visual]", { opacity: 0, x: 44 * dir, duration: 1, delay: 0.25, ease: "power3.out" });

      // Orbit: ring spins one way, every card spins the other way, so cards stay upright
      const tl = gsap.timeline({ repeat: -1, defaults: { ease: "none", duration: ORBIT_SECONDS } });
      tl.to("[data-ft=orbit]", { rotation: 360 }, 0).to("[data-ft=counter]", { rotation: -360 }, 0);
      orbitTl.current = tl;
    }, ref);

    return () => {
      orbitTl.current = null;
      ctx.revert();
    };
  }, [lang]);

  // Hover = ease the orbit to a stop, leave = ease back to full speed
  const setSpeed = (scale: number) => {
    if (orbitTl.current) gsap.to(orbitTl.current, { timeScale: scale, duration: 0.5, overwrite: true });
  };

  return (
    <main
      ref={ref}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="relative isolate -mt-[72px] w-full min-w-0 overflow-x-clip bg-[#fdf8ef] text-[#1a2b22] max-[1000px]:-mt-[84px]"
    >
      {/* ===== Hero ===== */}
      <header className="relative flex items-center overflow-hidden bg-[#fdf8ef] pt-[132px] pb-11 max-[1000px]:pt-36">
        <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6 ps-28 pe-20 max-[1000px]:grid-cols-1 max-[1000px]:gap-7 max-[1000px]:px-5">
          {/* Copy */}
          <div data-ft="copy">
            <span className="inline-flex items-center gap-2 rounded-full border border-white bg-gradient-to-b from-white to-[#f6f6f4] py-[5px] ps-1.5 pe-3.5 text-xs font-bold text-[#0b3d2e] shadow-[inset_0_2px_0_#fff,inset_0_-2px_3px_rgba(20,45,32,.08),0_3px_0_#e4e1d8,0_6px_0_rgba(186,145,61,.28),0_12px_18px_rgba(20,45,32,.16)]">
              <i className="grid size-6 place-items-center rounded-full bg-[#d4ebdd] text-[#0b3d2e]">
                <BarChart3 className="size-[13px]" strokeWidth={2.4} aria-hidden="true" />
              </i>
              {t.badge}
            </span>

            <h1 className="mt-5 mb-[22px] text-[clamp(28px,3.4vw,44px)] leading-[1.15] font-bold tracking-[-0.035em] text-[#0b3d2e] rtl:leading-[1.35] rtl:tracking-normal">
              {t.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
              <span className="block">
                <em className="relative inline-block text-[#ba913d] not-italic after:absolute after:right-0 after:-bottom-2 after:left-3.5 after:h-2 after:-rotate-1 after:rounded-[50%] after:border-t-[3px] after:border-[#ba913d] after:content-['']">
                  {t.gold}
                </em>
              </span>
            </h1>

            <div className="flex flex-wrap gap-y-3.5">
              {t.points.map(([a, b], i) => {
                const Icon = pointIcons[i];
                return (
                  <div
                    key={a}
                    className="flex items-center gap-2.5 border-s border-[#c9a24d]/45 px-5 text-[13px] leading-[1.35] font-semibold text-[#0b3d2e] first:border-s-0 first:ps-0 max-[560px]:px-3 max-[560px]:text-[12.5px]"
                  >
                    <Icon className="size-[26px] flex-none text-[#0f5a40] max-[560px]:size-6" strokeWidth={1.7} aria-hidden="true" />
                    <span className="block">{a}<br />{b}</span>
                  </div>
                );
              })}
            </div>

            <div className="mt-[26px]">
              <a
                href="#features"
                className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0f5a40] px-[22px] text-[13px] font-bold text-white no-underline shadow-[0_5px_0_#0a3d2b,0_10px_16px_rgba(20,45,32,.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_7px_0_#0a3d2b,0_14px_20px_rgba(20,45,32,.3)] active:translate-y-0.5 active:shadow-[0_1px_0_#0a3d2b,0_3px_6px_rgba(20,45,32,.2)]"
              >
                {t.explore}
                <ArrowRight className="size-[15px] transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </a>
            </div>
          </div>

          {/* Visual */}
          <div data-ft="visual" className="px-[50px] max-[1000px]:w-full max-[1000px]:justify-self-center max-[1000px]:px-0">
            <div
              className="relative aspect-square w-[clamp(320px,30vw,420px)] max-[1000px]:mx-auto max-[1000px]:w-[min(100%,400px)]"
              onMouseEnter={() => setSpeed(0)}
              onMouseLeave={() => setSpeed(1)}
            >
              <span className="absolute inset-[4%] rounded-full border-[1.5px] border-[#c9a24d]/35" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={DASH_IMG}
                alt="Zakhira dashboard"
                className="absolute top-1/2 left-1/2 h-auto w-[54%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_24px_rgba(20,45,32,.2)]"
              />

              <div data-ft="orbit" className="absolute inset-[4%]">
                {/* Tax invoice - top */}
                <Sat i={0}>
                  <div className={`w-[136px] rounded-xl px-[9px] pt-2 pb-[9px] ${card}`}>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0b3d2e]">
                        <i className="grid size-3.5 place-items-center rounded bg-[#0f5a40] text-[9px] font-extrabold text-[#ba913d] not-italic">Z</i>
                        Zakhira
                      </span>
                      <small className="text-[8px] font-semibold text-[#5b6b62]">{t.invTag}</small>
                    </div>
                    <b className="mt-[5px] mb-1 block text-[11px] font-bold text-[#0b3d2e]">{t.invTitle}</b>
                    <div className="flex items-center justify-between gap-1.5">
                      <ul className="m-0 list-none p-0 text-[8.5px] leading-[1.5] font-semibold whitespace-nowrap text-[#1a2b22]">
                        {t.invRows.map(([k, v]) => (
                          <li key={k}><span className="font-medium text-[#5b6b62]">{k}</span> <bdi>{v}</bdi></li>
                        ))}
                      </ul>
                      <QrCode className="size-[30px] flex-none text-[#0b3d2e]" strokeWidth={1.4} aria-hidden="true" />
                    </div>
                    <span className="mt-1.5 flex items-center gap-[5px] rounded-lg bg-[#d4ebdd] px-[7px] py-1 text-[9px] font-bold text-[#0b3d2e]">
                      <i className="grid size-3 flex-none place-items-center rounded-full bg-[#0f5a40] text-white">
                        <Check className="size-[7px]" strokeWidth={3.4} aria-hidden="true" />
                      </i>
                      {t.invOk}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 rounded-lg bg-[#c9a24d]/15 px-[7px] py-1 text-[9px] font-bold text-[#0b3d2e]">
                      <FileCode className="size-3 text-[#0f5a40]" aria-hidden="true" />
                      <span>{t.invXml[0]}<small className="block text-[7.5px] font-medium text-[#5b6b62]">{t.invXml[1]}</small></span>
                    </span>
                  </div>
                </Sat>

                {/* Saudi Arabia - right */}
                <Sat i={1}>
                  <div className={`inline-flex items-center gap-[5px] rounded-full px-2.5 py-[5px] text-[11px] font-bold whitespace-nowrap text-[#0b3d2e] ${card}`}>
                    <MapPin className="size-[13px] text-[#ba913d]" aria-hidden="true" />
                    {t.saudi}
                  </div>
                </Sat>

                {/* Multi-branch - bottom */}
                <Sat i={2}>
                  <Chip icon={<Store aria-hidden="true" />} title={t.branchTitle} sub={t.branchSub} status={t.branchStatus} />
                </Sat>

                {/* ZATCA / FATOORA - left */}
                <Sat i={3}>
                  <Chip icon={<FileText aria-hidden="true" />} title={t.zatcaTitle} sub={t.zatcaSub} status={t.zatcaStatus} />
                </Sat>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* "Explore Features" button is anchor par scroll karta hai */}
      <div id="features" />

      <MultiBranch lang={lang} />
      <InventoryMobile lang={lang} />
      <AIIntegration lang={lang} />
      <GrowGlobally lang={lang} />
      <DemoForm lang={lang} />

      {/* Agle sections yahan aayenge */}
    </main>
  );
}