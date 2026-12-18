"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { HeartHandshake } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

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

// Scroll par element andar aata hai (sirf ek baar)
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("in");
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

const text = {
  en: {
    badge: "Our Commitment", title: "Your Business Growth Matters",
    sub: "Customer support, onboarding, training and long-term assistance.",
  },
  ar: {
    badge: "التزامنا", title: "نمو أعمالك يهمنا",
    sub: "دعم العملاء، والتهيئة، والتدريب، والمساعدة طويلة الأمد.",
  },
};

const css = `
  .cm-wrap{padding:20px max(20px,calc((100% - 1100px) / 2)) 56px;background:${c.cream};font-family:${theme.typography.primary}}
  .cm-wrap *{box-sizing:border-box}
  .cm-reveal{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform 1s cubic-bezier(.16,1,.3,1)}
  .cm-reveal.in{opacity:1;transform:none}
  .cm{padding:52px 24px;border:3px solid ${c.gold};border-radius:36px;color:${c.white};text-align:center;background:linear-gradient(120deg,${c.forestDeep},${c.forest})}
  .cm-gold{display:inline-flex;align-items:center;gap:8px;padding:7px 18px;border-radius:999px;background:#efc878;color:${c.ink};font-size:13px;font-weight:700;box-shadow:${e.badge}}
  .cm-gold svg{width:15px;height:15px}
  .cm h2{max-width:520px;margin:16px auto 10px;color:${c.white};font-size:clamp(26px,2.6vw,38px);font-weight:750;letter-spacing:-.03em;line-height:1.2}
  .cm-wrap[dir=rtl] h2{letter-spacing:0;line-height:1.4}
  .cm p{max-width:520px;margin:0 auto;color:rgba(255,255,255,.9);font-size:clamp(14px,1.3vw,16px);line-height:1.6}
  @media(prefers-reduced-motion:reduce){
    .cm-wrap *{animation:none!important;transition:none!important}
    .cm-reveal{opacity:1;transform:none}
  }
  @media(max-width:520px){
    .cm{padding:40px 18px}
  }
`;

export default function Commitment() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="cm-wrap cm-reveal" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="cm">
        <span className="cm-gold"><HeartHandshake aria-hidden="true" /> {t.badge}</span>
        <h2>{t.title}</h2>
        <p>{t.sub}</p>
      </div>
    </section>
  );
}