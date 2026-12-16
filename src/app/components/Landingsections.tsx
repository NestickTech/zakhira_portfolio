"use client";

import { useSyncExternalStore } from "react";
import {
  ArrowRight, BarChart3, Bell, Box, Check, ClipboardList, Headphones,
  MessageCircle, ShoppingCart, Truck, Users, Zap,
} from "lucide-react";
import theme from "../lib/theme";

// Apni real images aane par sirf yeh links badal dein
const images = {
  dashboard: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=85&auto=format&fit=crop",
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

function setLang(lang: Lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {}
  window.dispatchEvent(new Event("lang-change"));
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

type L = (en: string, ar: string) => string;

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

function Showcase({ L }: { L: L }) {
  return (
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
  );
}

function Features({ L }: { L: L }) {
  const items = [
    [Zap, L("Smart Invoicing", "فوترة ذكية")],
    [Bell, L("Stock Alerts", "تنبيهات المخزون")],
    [Users, L("Customer & Vendor Records", "سجلات العملاء والموردين")],
    [MessageCircle, L("WhatsApp Sharing", "المشاركة عبر واتساب")],
    [BarChart3, L("Business Insights", "تحليلات الأعمال")],
  ] as const;
  return (
    <section className="ls ls-center" id="smart-features">
      <Heading badge={L("Key Features", "أهم المميزات")} title={L("Smart Features for Smarter Business", "مميزات ذكية لأعمال أذكى")} />
      <div className="ls-five">
        {items.map(([Icon, label]) => (
          <div className="ls-card" key={label}>
            <span className="ls-icon"><Icon size={24} /></span>
            <b>{label}</b>
          </div>
        ))}
      </div>
    </section>
  );
}

function Steps({ L }: { L: L }) {
  const steps = [
    [Box, L("Set Up", "الإعداد"), L("Add products, customers and vendors.", "أضف المنتجات والعملاء والموردين.")],
    [ShoppingCart, L("Sell", "البيع"), L("Create quotations and invoices.", "أنشئ عروض الأسعار والفواتير.")],
    [ClipboardList, L("Collect", "التحصيل"), L("Record payments and update status.", "سجّل المدفوعات وحدّث الحالة.")],
    [Truck, L("Restock", "إعادة التخزين"), L("Record purchases and update stock.", "سجّل المشتريات وحدّث المخزون.")],
    [BarChart3, L("Review", "المراجعة"), L("Check dashboards and reports.", "راجع لوحات التحكم والتقارير.")],
  ] as const;
  return (
    <section className="ls ls-split" id="how">
      <div>
        <Heading
          badge={L("How It Works", "كيف يعمل")}
          title={L("Get Started in 5 Simple Steps", "ابدأ في 5 خطوات بسيطة")}
          text={L("From setup to growth, Zakhira makes business management effortless.", "من الإعداد إلى النمو، ذخيرة تجعل الإدارة سهلة.")}
        />
        <Button label={L("Start Now", "ابدأ الآن")} />
      </div>
      <div className="ls-five">
        {steps.map(([Icon, title, text], i) => (
          <div className="ls-step" key={title}>
            <span className="ls-num">{i + 1}</span>
            <Icon size={28} />
            <b>{title}</b>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Pricing({ L }: { L: L }) {
  const plans = [
    { name: L("Basic", "الأساسية"), price: "1,500", list: [L("1 Branch, 2 Users", "فرع واحد، مستخدمان"), L("Invoices and Quotations", "الفواتير وعروض الأسعار"), L("Inventory and Stock Alerts", "المخزون والتنبيهات"), L("WhatsApp Sharing", "المشاركة عبر واتساب"), L("Onboarding Videos", "فيديوهات البداية")] },
    { name: L("Professional", "الاحترافية"), price: "2,900", popular: true, list: [L("1 Branch, 5 Users", "فرع واحد، 5 مستخدمين"), L("Purchasing and Vendors", "المشتريات والموردون"), L("Weekly and Monthly Reports", "تقارير أسبوعية وشهرية"), L("Mobile App Access", "تطبيق الجوال")] },
    { name: L("Enterprise", "المؤسسات"), price: "4,900", list: [L("Up to 3 Branches, 10 Users", "حتى 3 فروع و10 مستخدمين"), L("Custom Workflows", "سير عمل مخصص"), L("AI Voice Assistant", "مساعد صوتي ذكي"), L("Physical Support", "دعم ميداني")] },
  ];
  return (
    <section className="ls ls-split" id="pricing">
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
  );
}

function SupportAndCta({ L }: { L: L }) {
  return (
    <>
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
      <section className="ls" id="contact">
        <div className="ls-cta" style={{ backgroundImage: `linear-gradient(rgba(4,59,45,.86),rgba(4,59,45,.86)),url(${images.city})` }}>
          <div>
            <h2>{L("Ready to Take Control of Your Business?", "هل أنت مستعد للتحكم في أعمالك؟")}</h2>
            <p>{L("Discover a smarter, simpler way to manage your operations with Zakhira.", "اكتشف طريقة أذكى وأسهل لإدارة عملياتك مع ذخيرة.")}</p>
          </div>
          <Button label={L("Book Your Free Demo", "احجز عرضك المجاني")} href="mailto:info@zakhira.com" kind="gold" />
        </div>
      </section>
    </>
  );
}

function Footer({ L, lang }: { L: L; lang: Lang }) {
  const columns = [
    [L("Quick Links", "روابط سريعة"), [[L("Home", "الرئيسية"), "#home"], [L("Products", "المنتجات"), "#products"], [L("Features", "المميزات"), "#smart-features"], [L("Pricing", "الأسعار"), "#pricing"]]],
    [L("Resources", "الموارد"), [[L("About Us", "من نحن"), "#about"], [L("Contact", "اتصل بنا"), "#contact"], [L("Support", "الدعم"), "#support"]]],
    [L("Contact Us", "تواصل معنا"), [["info@zakhira.com", "mailto:info@zakhira.com"], ["\u2066+966 11 123 4567\u2069", "tel:+966111234567"], [L("Riyadh, Saudi Arabia", "الرياض، السعودية"), "#contact"]]],
  ] as const;
  return (
    <footer className="ls-footer" id="about">
      <div className="ls-cols">
        <div>
          <h2>{L("Zakhira", "ذخيرة")}</h2>
          <p>{L("Your business, your control.", "أعمالك تحت سيطرتك.")}</p>
        </div>
        {columns.map(([title, links]) => (
          <div key={title}>
            <b>{title}</b>
            {links.map(([label, href]) => (
              <a key={label} href={href}>{label}</a>
            ))}
          </div>
        ))}
        <div>
          <button type="button" onClick={() => setLang(lang === "en" ? "ar" : "en")}>
            {lang === "en" ? "العربية" : "English"}
          </button>
        </div>
      </div>
      <small>© {new Date().getFullYear()} Zakhira. {L("All rights reserved.", "جميع الحقوق محفوظة.")}</small>
    </footer>
  );
}

const css = `
  html{scroll-behavior:smooth}
  .ls{padding:44px 5vw;background:${theme.colors.cream};color:${theme.colors.ink}}
  .ls h2{margin:16px 0 10px;color:${theme.colors.forestDeep};font-size:clamp(26px,2.6vw,38px);line-height:1.2}
  .ls p{margin:0 0 18px;line-height:1.55}
  .ls-center{text-align:center}
  .ls-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr);gap:36px;align-items:center}
  .ls-badge{display:inline-block;padding:7px 18px;border-radius:999px;background:${theme.colors.creamDeep};box-shadow:${theme.effects.badge};font-size:13px;font-weight:650}
  .ls-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 24px;border-radius:999px;background:${theme.colors.forest};box-shadow:${theme.effects.button};color:#fff;font-weight:650;text-decoration:none;cursor:pointer;transition:transform .2s ease}
  .ls-btn:hover{transform:translateY(-2px)}
  .ls-btn:active{transform:translateY(2px);box-shadow:${theme.effects.buttonPressed}}
  .ls-btn.light{background:#fff;color:${theme.colors.forest};box-shadow:${theme.effects.surface}}
  .ls-btn.gold{background:#efc878;color:${theme.colors.ink};box-shadow:${theme.effects.badge}}
  [dir=rtl] .ls-btn svg{transform:scaleX(-1)}
  .ls-shot{display:block;width:100%;height:380px;object-fit:cover;border-radius:22px;background:${theme.colors.mint};box-shadow:${theme.effects.surface}}
  .ls-five{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:18px;margin-top:20px;text-align:center}
  .ls-card{display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 14px;border-radius:18px;background:${theme.colors.white};box-shadow:${theme.effects.surface};transition:transform .25s ease}
  .ls-card:hover{transform:translateY(-6px)}
  .ls-icon,.ls-num{display:grid;place-items:center;border-radius:50%}
  .ls-icon{width:52px;height:52px;background:${theme.colors.creamDeep};box-shadow:${theme.effects.badge};color:${theme.colors.gold}}
  .ls-step{display:flex;flex-direction:column;align-items:center;gap:10px}
  .ls-num{width:34px;height:34px;background:${theme.colors.forest};box-shadow:${theme.effects.button};color:#fff;font-weight:700}
  .ls-plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
  .ls-plan{position:relative;align-items:stretch;padding:28px 20px}
  .ls-plan.popular{border:2px solid ${theme.colors.gold}}
  .ls-plan em{position:absolute;top:-13px;align-self:center;padding:4px 16px;border-radius:999px;background:#efc878;font-size:13px;font-style:normal;font-weight:650}
  .ls-plan h3{margin:0}
  .ls-plan strong{font-size:23px}
  .ls ul{flex:1;margin:0;padding:0;list-style:none;font-size:14px;line-height:2}
  .ls li svg{vertical-align:middle;color:${theme.colors.green}}
  .ls-support,.ls-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;border-radius:22px}
  .ls-support{padding:24px 32px;background:${theme.colors.creamDeep};box-shadow:${theme.effects.surface}}
  .ls-support p{margin:4px 0 0}
  .ls-support ul{display:grid;flex:0 1 auto;grid-template-columns:1fr 1fr;column-gap:30px}
  .ls-cta{padding:36px 44px;background-color:${theme.colors.forestDeep};background-size:cover;background-position:center}
  .ls-cta h2,.ls-cta p{margin:0 0 6px;color:#fff}
  .ls-footer{padding:48px 5vw 24px;background:${theme.colors.forestDeep};color:#fff}
  .ls-cols{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.4fr auto;gap:28px;padding-bottom:28px;border-bottom:1px solid rgba(255,255,255,.15)}
  .ls-cols h2{margin:0;font-size:34px}
  .ls-cols a{display:block;margin-top:10px;color:#dbe7e2;text-decoration:none}
  .ls-cols a:hover{color:#efc878}
  .ls-cols button{padding:9px 20px;border:1px solid rgba(255,255,255,.3);border-radius:999px;background:transparent;color:#fff;cursor:pointer}
  .ls-footer small{display:block;padding-top:20px}
  @media(max-width:1100px){.ls-split{grid-template-columns:1fr}.ls-five{grid-template-columns:repeat(3,minmax(0,1fr))}.ls-cols{grid-template-columns:1fr 1fr 1fr}}
  @media(max-width:700px){.ls-five{grid-template-columns:1fr 1fr}.ls-plans,.ls-cols,.ls-support ul{grid-template-columns:1fr}.ls-shot{height:230px}}
`;

export default function LandingSections() {
  const { lang, L } = useText();
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <Showcase L={L} />
      <Features L={L} />
      <Steps L={L} />
      <Pricing L={L} />
      <SupportAndCta L={L} />
      <Footer L={L} lang={lang} />
    </>
  );
}