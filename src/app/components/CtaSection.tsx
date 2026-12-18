"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

// Apni image aane par sirf yeh link badal dein
const images = {
  city: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1800&q=85&auto=format&fit=crop",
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

const css = `
  html{scroll-behavior:smooth}
  .ls{margin:0;padding:48px 5vw 56px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .ls-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;max-width:1060px;margin:0 auto;padding:28px 32px;border:1px solid ${c.white};border-radius:20px;background-size:cover;background-position:center;box-shadow:${e.surface}}
  .ls h2{margin:0 0 10px;color:${c.forestDeep};font-size:1.75rem;font-weight:${theme.typography.displayWeight};line-height:1.2}
  .ls h2 em{color:${c.gold};font-style:normal}
  .ls p{margin:0;color:${c.muted};font-size:14px;line-height:1.5}
  .ls-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font-size:13px;font-weight:${theme.typography.displayWeight};text-decoration:none;transition:transform .2s ease}
  .ls-btn:hover{transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .ls-btn:active{transform:translateY(2px);box-shadow:${e.buttonPressed}}
  [dir=rtl] .ls-btn svg{transform:scaleX(-1)}
  @media(min-width:640px){.ls h2{font-size:2rem}.ls p{font-size:15px}}
  @media(min-width:1024px){.ls h2{font-size:2.125rem}}
`;

export default function CtaSection() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const L = (en: string, ar: string) => (lang === "ar" ? ar : en);
  const veil = `linear-gradient(rgba(251,242,230,.92),rgba(251,242,230,.92)),url(${images.city})`;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="ls" id="contact" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="ls-cta" style={{ backgroundImage: veil }}>
          <div>
            <h2>
              {L("Ready to Take Control of", "هل أنت مستعد للتحكم في")} <em>{L("Your Business?", "أعمالك؟")}</em>
            </h2>
            <p>{L("Discover a smarter, simpler way to manage your operations with Zakhira.", "اكتشف طريقة أذكى وأسهل لإدارة عملياتك مع ذخيرة.")}</p>
          </div>
          <a className="ls-btn" href="mailto:info@zakhira.com">
            {L("Book Your Free Demo", "احجز عرضك المجاني")} <ArrowRight size={14} />
          </a>
        </div>
      </section>
    </>
  );
}