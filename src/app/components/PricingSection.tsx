"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight, Check } from "lucide-react";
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
  .ls-pricing{background:${theme.colors.cream} url("/hero/planhero.png") center/cover no-repeat}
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
  .ls-card{display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 14px;border-radius:18px;background:${theme.colors.white};box-shadow:${theme.effects.surface};transition:transform .25s ease}
  .ls-card:hover{transform:translateY(-6px)}
  .ls-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
  .ls-plan{position:relative;align-items:stretch;padding:28px 20px}
  .ls-plan.popular{border:2px solid ${theme.colors.gold}}
  .ls-plan em{position:absolute;top:-13px;align-self:center;padding:4px 16px;border-radius:999px;background:#efc878;font-size:13px;font-style:normal;font-weight:650}
  .ls-plan h3{margin:0}
  .ls-plan strong{font-size:23px}
  .ls ul{flex:1;margin:0;padding:0;list-style:none;font-size:14px;line-height:2}
  .ls li svg{vertical-align:middle;color:${theme.colors.green}}
  @media(max-width:1100px){.ls-split{grid-template-columns:1fr}}
  @media(max-width:700px){.ls-plans{grid-template-columns:1fr}}
`;

export default function PricingSection() {
  const { L } = useText();
  const plans = [
    { name: L("Basic", "الأساسية"), price: "1,500", list: [L("1 Branch, 2 Users", "فرع واحد، مستخدمان"), L("Invoices and Quotations", "الفواتير وعروض الأسعار"), L("Inventory and Stock Alerts", "المخزون والتنبيهات"), L("WhatsApp Sharing", "المشاركة عبر واتساب"), L("Onboarding Videos", "فيديوهات البداية")] },
    { name: L("Professional", "الاحترافية"), price: "2,900", popular: true, list: [L("1 Branch, 5 Users", "فرع واحد، 5 مستخدمين"), L("Purchasing and Vendors", "المشتريات والموردون"), L("Weekly and Monthly Reports", "تقارير أسبوعية وشهرية"), L("Mobile App Access", "تطبيق الجوال")] },
    { name: L("Enterprise", "المؤسسات"), price: "4,900", list: [L("Up to 3 Branches, 10 Users", "حتى 3 فروع و10 مستخدمين"), L("Custom Workflows", "سير عمل مخصص"), L("AI Voice Assistant", "مساعد صوتي ذكي"), L("Physical Support", "دعم ميداني")] },
  ];
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="ls ls-split ls-pricing" id="pricing">
        <div>
          <Heading badge={L("Pricing & Packages", "الأسعار والباقات")} title={L("Choose the Perfect Plan", "اختر الباقة المناسبة")} text={L("Flexible pricing plans for businesses of all sizes.", "باقات مرنة للأعمال بجميع أحجامها.")} />
          <Button label={L("View All Features", "عرض كل المميزات")} href="#smart-features" />
        </div>
        <div className="ls-plans">
          {plans.map((plan) => (
            <div className={`ls-card ls-plan${plan.popular ? " popular" : ""}`} key={plan.price}>
              {plan.popular && <em>{L("Most Popular", "الأكثر طلبًا")}</em>}
              <h3>{plan.name}</h3>
              <strong>{L("SAR", "ر.س")} {plan.price} <small>/ {L("year", "سنويًا")}</small></strong>
              <ul>
                {plan.list.map((item) => (
                  <li key={item}><Check size={16} /> {item}</li>
                ))}
              </ul>
              <Button label={L("Get Started", "ابدأ الآن")} kind={plan.popular ? "" : "light"} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}