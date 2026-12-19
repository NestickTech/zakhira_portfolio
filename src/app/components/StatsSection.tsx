"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import {
  Building2,
  Headphones,
  ShieldCheck,
  Store,
  TrendingUp,
} from "lucide-react";

type Lang = "en" | "ar";

const readLang = (): Lang => {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
};

const subscribe = (notify: () => void) => {
  window.addEventListener("lang-change", notify);
  window.addEventListener("storage", notify);

  return () => {
    window.removeEventListener("lang-change", notify);
    window.removeEventListener("storage", notify);
  };
};

const text = {
  en: {
    brand: "Zakhira",
    badge: "Trusted by Businesses",
    title1: "Numbers That Show",
    title2: "Our Growth",
    sub: "Thousands of businesses rely on Zakhira for dependable performance and dedicated support.",
    labels: [
      "Happy Businesses",
      "Uptime Reliability",
      "Dedicated Support",
      "Active Stores",
    ],
  },
  ar: {
    brand: "ذخيرة",
    badge: "موثوق من الأعمال",
    title1: "أرقام تعكس",
    title2: "نمونا",
    sub: "آلاف الأعمال تعتمد على ذخيرة لأداء موثوق ودعم مخصص.",
    labels: ["أعمال سعيدة", "موثوقية التشغيل", "دعم مخصص", "متجر نشط"],
  },
};

const STAGE_W = 1000;
const STAGE_H = 480;
const CX = 500;
const CY = 240;
const R = 165;

const stats = [
  {
    key: "top",
    Icon: Building2,
    to: 50,
    dec: 0,
    suffix: "K+",
    border: "#0b7658",
    iconBg: "#0b7658",
    iconFg: "#fffefa",
  },
  {
    key: "right",
    Icon: ShieldCheck,
    to: 99.9,
    dec: 1,
    suffix: "%",
    border: "#ba913d",
    iconBg: "#ba913d",
    iconFg: "#fffefa",
  },
  {
    key: "bottom",
    Icon: Headphones,
    fixed: "24/7",
    border: "#064733",
    iconBg: "#064733",
    iconFg: "#fffefa",
  },
  {
    key: "left",
    Icon: Store,
    to: 10,
    dec: 0,
    suffix: "K+",
    border: "rgba(6,71,51,.35)",
    iconBg: "#dfead4",
    iconFg: "#043b2d",
  },
];

const arcs: [number, number, string, string][] = [
  [-58, -20, "#0b7658", "#043b2d"],
  [20, 58, "#043b2d", "#0b7658"],
  [122, 160, "#0b7658", "#043b2d"],
  [200, 238, "#043b2d", "#0b7658"],
];

const pointOnCircle = (degree: number): [number, number] => [
  CX + R * Math.cos((degree * Math.PI) / 180),
  CY + R * Math.sin((degree * Math.PI) / 180),
];

const links = [
  {
    d: "M500 120V165",
    dot: [500, 143],
    color: "#0b7658",
  },
  {
    d: "M650 240H575",
    dot: [610, 240],
    color: "#0b7658",
  },
  {
    d: "M500 315V358",
    dot: [500, 337],
    color: "#064733",
  },
  {
    d: "M350 240H425",
    dot: [390, 240],
    color: "#043b2d",
  },
];

function Count({
  active,
  to,
  dec,
  suffix,
}: {
  active: boolean;
  to: number;
  dec: number;
  suffix: string;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    let frame = 0;

    frame = requestAnimationFrame(() => {
      setValue(0);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setValue(to);
        return;
      }

      const startTime = performance.now();

      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / 1500, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setValue(to * easedProgress);

        if (progress < 1) {
          frame = requestAnimationFrame(animate);
        }
      };

      frame = requestAnimationFrame(animate);
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [active, to]);

  return (
    <>
      {(active ? value : 0).toFixed(dec)}
      {suffix}
    </>
  );
}

export default function StatsSection() {
  const lang = useSyncExternalStore<Lang>(
    subscribe,
    readLang,
    () => "en",
  );

  const t = text[lang];
  const sectionRef = useRef<HTMLElement>(null);
  const stageContainerRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = sectionRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.25) {
          setInView(true);
        } else if (!entry.isIntersecting) {
          setInView(false);
        }
      },
      {
        threshold: [0, 0.25],
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = stageContainerRef.current;

    if (!element) {
      return;
    }

    const updateScale = () => {
      setScale(Math.min(1, element.clientWidth / STAGE_W));
    };

    updateScale();

    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(element);

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-label={`${t.title1} ${t.title2}`}
      className="relative overflow-visible bg-cream px-[5vw] pt-[70px] pb-11 text-ink max-[760px]:px-5 max-[760px]:pt-[70px] max-[760px]:pb-10"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center">
        <div
          className={`mx-auto mb-6 flex max-w-[680px] flex-col items-center text-center transition-all duration-700 motion-reduce:transition-none ${
            inView
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white bg-gradient-to-b from-white to-[#f6f6f4] px-4 py-2 text-[13px] font-semibold text-forest-deep shadow-[inset_0_2px_0_#fff,inset_0_-2px_3px_rgba(20,45,32,.08),0_3px_0_#e4e1d8,0_6px_0_rgba(186,145,61,.28),0_12px_18px_rgba(20,45,32,.16)]">
            <TrendingUp
              size={17}
              aria-hidden="true"
              className="text-gold"
            />
            {t.badge}
          </span>

          <h2 className="my-3 text-[2rem] font-bold leading-[1.18] tracking-[-.025em] text-forest-deep max-[760px]:text-[1.6rem] rtl:leading-[1.45] rtl:tracking-normal">
            <span className="block">{t.title1}</span>
            <span className="block text-gold">{t.title2}</span>
          </h2>

          <p className="m-0 max-w-[620px] text-[13.5px] leading-[1.55] text-muted">
            {t.sub}
          </p>

          <div className="mx-auto mt-2.5 h-[3px] w-[90px] rounded-full bg-gold" />
        </div>

        <div
          ref={stageContainerRef}
          className="w-full max-w-[1000px] overflow-visible"
          style={
            {
              "--stats-stage-height": `${STAGE_H * scale}px`,
            } as CSSProperties
          }
        >
          <div
            className="relative h-[var(--stats-stage-height)] w-[1000px] origin-top-left max-[760px]:grid max-[760px]:h-auto max-[760px]:w-full max-[760px]:grid-cols-2 max-[760px]:gap-x-3 max-[760px]:gap-y-8"
            style={
              {
                "--stats-scale": scale,
              } as CSSProperties
            }
          >
            <svg
              viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible fill-none max-[760px]:hidden"
              style={{
                transform: "scale(var(--stats-scale))",
                transformOrigin: "top left",
              }}
            >
              <defs>
                {arcs.map(([start, end, from, to], index) => {
                  const [x0, y0] = pointOnCircle(start);
                  const [x1, y1] = pointOnCircle(end);

                  return (
                    <linearGradient
                      key={index}
                      id={`stats-gradient-${index}`}
                      gradientUnits="userSpaceOnUse"
                      x1={x0}
                      y1={y0}
                      x2={x1}
                      y2={y1}
                    >
                      <stop offset="0" stopColor={from} />
                      <stop offset="1" stopColor={to} />
                    </linearGradient>
                  );
                })}
              </defs>

              <circle
                cx={CX}
                cy={CY}
                r={R + 36}
                className="stroke-[rgba(6,71,51,.2)] [stroke-dasharray:3_6] [stroke-width:.8]"
              />

              <circle
                cx={CX}
                cy={CY}
                r={R}
                className="stroke-[rgba(6,71,51,.12)] [stroke-width:.8]"
              />

              <circle
                cx={CX}
                cy={CY}
                r={108}
                className="stroke-[rgba(6,71,51,.12)] [stroke-width:.8]"
              />

              {arcs.map(([start, end], index) => {
                const [x0, y0] = pointOnCircle(start);
                const [x1, y1] = pointOnCircle(end);

                return (
                  <path
                    key={index}
                    d={`M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}`}
                    pathLength={1}
                    stroke={`url(#stats-gradient-${index})`}
                    className="stroke-[8] [stroke-dasharray:1] [stroke-linecap:round] transition-[stroke-dashoffset] duration-[1200ms] ease-out motion-reduce:transition-none"
                    style={{
                      strokeDashoffset: inView ? 0 : 1,
                      transitionDelay: `${0.3 + index * 0.15}s`,
                    }}
                  />
                );
              })}

              {links.map((link, index) => (
                <g
                  key={index}
                  className={`transition-opacity duration-500 motion-reduce:transition-none ${
                    inView ? "opacity-100" : "opacity-0"
                  }`}
                  style={{
                    transitionDelay: "900ms",
                  }}
                >
                  <path
                    d={link.d}
                    stroke={link.color}
                    className="stroke-2 [stroke-linecap:round]"
                  />

                  <circle
                    cx={link.dot[0]}
                    cy={link.dot[1]}
                    r="5"
                    fill={link.color}
                    className="stroke-white [stroke-width:2]"
                  />
                </g>
              ))}
            </svg>

            <div
              className={`absolute left-[425px] top-[165px] z-[2] flex size-[150px] flex-col items-center justify-center rounded-full border border-cream-deep bg-white text-center shadow-[inset_0_2px_0_#fff,0_0_0_7px_rgba(6,71,51,.07),0_0_0_15px_rgba(6,71,51,.04),0_14px_28px_rgba(20,45,32,.12)] transition-all duration-700 motion-reduce:transition-none max-[760px]:relative max-[760px]:left-auto max-[760px]:top-auto max-[760px]:col-span-2 max-[760px]:mx-auto max-[760px]:size-32 ${
                inView
                  ? "scale-100 opacity-100"
                  : "scale-90 opacity-0"
              }`}
              aria-hidden="true"
            >
              <span className="pointer-events-none absolute inset-[-2%] rounded-full border-[1.5px] border-green animate-[stats-ripple_2.6s_ease-out_infinite] motion-reduce:animate-none" />

              <span className="relative text-[44px] font-black leading-[.95] text-forest max-[760px]:text-[40px]">
                Z
              </span>

              <span className="relative mt-0.5 text-base font-extrabold text-forest-deep max-[760px]:text-[15px]">
                {t.brand}
              </span>
            </div>

            {stats.map((stat, index) => {
              const Icon = stat.Icon;

              const cardPosition =
                stat.key === "top"
                  ? "left-[415px] top-7"
                  : stat.key === "right"
                    ? "left-[650px] top-[199px]"
                    : stat.key === "bottom"
                      ? "left-[415px] top-[358px]"
                      : "left-[180px] top-[199px]";

              return (
                <div
                  key={stat.key}
                  className={`absolute z-[2] flex h-[82px] w-[170px] flex-col items-center justify-center rounded-[18px] border-2 bg-white pt-2.5 text-center shadow-[inset_0_2px_0_#fff,0_8px_18px_rgba(20,45,32,.1)] transition-all duration-700 motion-reduce:transition-none ${cardPosition} ${
                    inView
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-[18px] scale-95 opacity-0"
                  } max-[760px]:relative max-[760px]:left-auto max-[760px]:top-auto max-[760px]:h-[78px] max-[760px]:w-auto`}
                  style={{
                    borderColor: stat.border,
                    transitionDelay: `${0.15 + index * 0.12}s`,
                  }}
                >
                  <span
                    className="absolute -top-5 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full shadow-[0_5px_10px_rgba(20,45,32,.16)]"
                    style={{
                      backgroundColor: stat.iconBg,
                      color: stat.iconFg,
                    }}
                    aria-hidden="true"
                  >
                    <Icon className="size-5 stroke-[2.2]" />
                  </span>

                  <b className="text-[21px] font-extrabold leading-none tabular-nums text-forest-deep">
                    {"fixed" in stat && stat.fixed ? (
                      stat.fixed
                    ) : (
                      <Count
                        active={inView}
                        to={stat.to!}
                        dec={stat.dec!}
                        suffix={stat.suffix!}
                      />
                    )}
                  </b>

                  <span className="mt-0.5 text-xs font-medium text-ink max-[760px]:text-[11px]">
                    {t.labels[index]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}