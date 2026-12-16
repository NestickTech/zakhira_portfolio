"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import theme from "../lib/theme";

// Apni image aane par sirf yeh link badal dein
const images = {
  dashboard: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=85&auto=format&fit=crop",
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

function useText() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  return { lang, L: (en: string, ar: string) => (lang === "ar" ? ar : en) };
}

function Button({ label, href = "#contact", kind = "" }: { label: string; href?: string; kind?: string }) {
  return (
    <a className={`ls-btn ${kind}`} href={href}>
      {label} <ArrowRight size={16} />
    </a>
  );
}

function Heading({ badge, title, text }: { badge: string; title: string; text?: string }) {
  return (
    <div>
      <span className="ls-badge">{badge}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

const css = `
  html{scroll-behavior:smooth}
  .ls{padding:44px 5vw;background:${theme.colors.cream};color:${theme.colors.ink}}
  .ls h2{margin:16px 0 10px;color:${theme.colors.forestDeep};font-size:clamp(26px,2.6vw,38px);line-height:1.2}
  .ls p{margin:0 0 18px;line-height:1.55}
  .ls-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr);gap:36px;align-items:center}
  .ls-badge{display:inline-block;padding:7px 18px;border-radius:999px;background:${theme.colors.creamDeep};box-shadow:${theme.effects.badge};font-size:13px;font-weight:650}
  .ls-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 24px;border-radius:999px;background:${theme.colors.forest};box-shadow:${theme.effects.button};color:#fff;font-weight:650;text-decoration:none;cursor:pointer;transition:transform .2s ease}
  .ls-btn:hover{transform:translateY(-2px)}
  .ls-btn:active{transform:translateY(2px);box-shadow:${theme.effects.buttonPressed}}
  .ls-btn.light{background:#fff;color:${theme.colors.forest};box-shadow:${theme.effects.surface}}
  .ls-btn.gold{background:#efc878;color:${theme.colors.ink};box-shadow:${theme.effects.badge}}
  [dir=rtl] .ls-btn svg{transform:scaleX(-1)}
  .ls-shot{display:block;width:100%;height:380px;object-fit:cover;border-radius:22px;background:${theme.colors.mint};box-shadow:${theme.effects.surface}}
  .ls ul{flex:1;margin:0;padding:0;list-style:none;font-size:14px;line-height:2}
  .ls li svg{vertical-align:middle;color:${theme.colors.green}}
  @media(max-width:1100px){.ls-split{grid-template-columns:1fr}}
  @media(max-width:700px){.ls-shot{height:230px}}
`;

export default function ShowcaseSection() {
  const { L } = useText();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
    <section className="ls ls-split" id="solutions">
      <div>
        <Heading
          badge={L("Product Showcase", "عرض المنتج")}
          title={L("A Complete Business Dashboard", "لوحة تحكم متكاملة لأعمالك")}
          text={L("Get real-time insights into your business performance with beautiful charts and reports.", "احصل على رؤى فورية لأداء أعمالك من خلال رسوم وتقارير واضحة.")}
        />
        <Button label={L("Explore Dashboard", "استكشف لوحة التحكم")} />
      </div>
      <img className="ls-shot" src={images.dashboard} alt={L("Business dashboard", "لوحة التحكم")} loading="lazy" />
    </section>
    </>
  );
}