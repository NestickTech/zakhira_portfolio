"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight, Check, Headphones } from "lucide-react";
import theme from "../lib/theme";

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

const css = `
  html{scroll-behavior:smooth}
  .ls{padding:44px 5vw;background:${theme.colors.cream};color:${theme.colors.ink}}
  .ls h2{margin:16px 0 10px;color:${theme.colors.forestDeep};font-size:clamp(26px,2.6vw,38px);line-height:1.2}
  .ls p{margin:0 0 18px;line-height:1.55}
  .ls-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 24px;border-radius:999px;background:${theme.colors.forest};box-shadow:${theme.effects.button};color:#fff;font-weight:650;text-decoration:none;cursor:pointer;transition:transform .2s ease}
  .ls-btn:hover{transform:translateY(-2px)}
  .ls-btn:active{transform:translateY(2px);box-shadow:${theme.effects.buttonPressed}}
  .ls-btn.light{background:#fff;color:${theme.colors.forest};box-shadow:${theme.effects.surface}}
  .ls-btn.gold{background:#efc878;color:${theme.colors.ink};box-shadow:${theme.effects.badge}}
  [dir=rtl] .ls-btn svg{transform:scaleX(-1)}
  .ls ul{flex:1;margin:0;padding:0;list-style:none;font-size:14px;line-height:2}
  .ls li svg{vertical-align:middle;color:${theme.colors.green}}
  .ls-support,.ls-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;border-radius:22px}
  .ls-support{padding:24px 32px;background:${theme.colors.creamDeep};box-shadow:${theme.effects.surface}}
  .ls-support p{margin:4px 0 0}
  .ls-support ul{display:grid;flex:0 1 auto;grid-template-columns:1fr 1fr;column-gap:30px}
  @media(max-width:700px){.ls-support ul{grid-template-columns:1fr}}
`;

export default function SupportSection() {
  const { L } = useText();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="ls" id="support">
        <div className="ls-support">
          <Headphones size={46} />
          <div>
            <b>{L("Support & Onboarding", "الدعم والتهيئة")}</b>
            <p>{L("We’re with you every step of the way.", "نحن معك في كل خطوة.")}</p>
          </div>
          <ul>
            {[L("Guided Business Setup", "إعداد موجّه"), L("Training Videos", "فيديوهات تدريبية"), L("User Training & Support", "تدريب ودعم المستخدمين"), L("Launch Assistance", "المساعدة في الإطلاق")].map((item) => (
              <li key={item}><Check size={16} /> {item}</li>
            ))}
          </ul>
          <Button label={L("Contact Support", "تواصل مع الدعم")} kind="gold" />
        </div>
      </section>
    </>
  );
}