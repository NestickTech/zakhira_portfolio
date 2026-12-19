"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Globe, Monitor, Smartphone } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;
const IMAGE = "/person/one.png";

const text = {
  en: {
    heading: "Access Zakhira",
    highlight: "Everywhere",
    sub: "Use Zakhira on web, desktop and mobile, with support for multiple languages.",
    apps: [["Web App", "Access via browser"], ["Desktop App", "For a powerful experience"], ["Mobile App", "On the go, always"]],
  },
  ar: {
    heading: "استخدم ذخيرة",
    highlight: "في أي مكان",
    sub: "استخدم ذخيرة على الويب وسطح المكتب والجوال، مع دعم لغات متعددة.",
    apps: [["تطبيق الويب", "عبر المتصفح"], ["تطبيق سطح المكتب", "لتجربة قوية"], ["تطبيق الجوال", "معك دائمًا"]],
  },
};
type Lang = keyof typeof text;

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

const appIcons = [Globe, Monitor, Smartphone];

export default function AccessSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = ref.current?.querySelector(".za-card");
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.25) card.classList.add("za-in");
      else if (!entry.isIntersecting) card.classList.remove("za-in");
    }, { threshold: [0, 0.25] });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="za" dir={lang === "ar" ? "rtl" : "ltr"} aria-labelledby="za-heading">
      <style dangerouslySetInnerHTML={{ __html: `
        .za{overflow:hidden;padding:70px 5vw 48px;background:radial-gradient(circle at 60% 35%,${c.white},${c.cream} 75%);color:${c.ink};font-family:${theme.typography.primary}}
        .za-card{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center;gap:32px;max-width:1200px;margin:0 auto;padding:32px;border:1px solid ${c.creamDeep};border-radius:28px;background:${c.white};box-shadow:${e.surface}}
        .za-copy{text-align:start}
        .za h2{margin:0 0 10px;color:${c.forestDeep};font-size:1.75rem;font-weight:${theme.typography.displayWeight};line-height:1.2}
        .za-copy p{margin:0;color:${c.muted};font-size:14px;line-height:1.5}
        .za-image{display:block;width:100%;height:auto;border-radius:18px}
        .za-apps{display:grid;gap:12px;margin:24px 0 0;padding:0;list-style:none}
        .za-apps li{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:16px;background:${c.cream};color:${c.forest}}
        .za-apps b{display:block;color:${c.forestDeep};font-size:15.5px}
        .za-apps span{color:${c.muted};font-size:12.5px}

        .za h2 span,.za h2 em{display:block}
        .za h2 em{color:${c.gold};font-style:normal}
        .za-copy>h2,.za-copy>p,.za-apps li,.za-image{opacity:0;translate:-60vw 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
        .za-image{translate:60vw 0}
        .za[dir=rtl] .za-copy>h2,.za[dir=rtl] .za-copy>p,.za[dir=rtl] .za-apps li{translate:60vw 0}
        .za[dir=rtl] .za-image{translate:-60vw 0}
        .za .za-card.za-in h2,.za .za-card.za-in p,.za .za-card.za-in li,.za .za-card.za-in .za-image{opacity:1;translate:none}
        .za-copy>p{transition-delay:.12s}
        .za-apps li:nth-child(1){transition-delay:.24s}.za-apps li:nth-child(2){transition-delay:.36s}.za-apps li:nth-child(3){transition-delay:.48s}
        @media(prefers-reduced-motion:reduce){.za .za-card h2,.za .za-card p,.za .za-card li,.za .za-card .za-image{opacity:1;translate:none;transition:none}}
        @media(min-width:640px){.za h2{font-size:2rem}.za-copy p{font-size:15px}}
        @media(min-width:1024px){.za h2{font-size:2.125rem}}
        @media(max-width:860px){.za-card{grid-template-columns:minmax(0,1fr);padding:20px}}
      ` }} />

      <div className="za-card">
        <div className="za-copy">
          <h2 id="za-heading"><span>{t.heading}</span> <em>{t.highlight}</em></h2>
          <p>{t.sub}</p>
          <ul className="za-apps">
          {t.apps.map(([title, desc], i) => {
            const Icon = appIcons[i];
            return (
              <li key={title}>
                <Icon size={28} aria-hidden="true" />
                <div><b>{title}</b><span>{desc}</span></div>
              </li>
            );
          })}
          </ul>
        </div>
        <img className="za-image" src={IMAGE} alt={`${t.heading} ${t.highlight}`} />
      </div>
    </section>
  );
}