"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import theme from "../lib/theme"; // apne folder ke hisaab se path check karein

const c = theme.colors;
const e = theme.effects;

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

type Module = { id: string; name: string; about: string; problems: string[]; features: string[]; steps: string[] };

const text = {
  en: {
    title: "Four modules,",
    highlight: "one connected business",
    sub: "See how Zakhira helps you manage sales, stock, purchasing and accounts.",
    all: "All modules",
    problems: "Business challenges",
    features: "What Zakhira does",
    steps: "How you use it",
    demo: "Book a Demo",
    modules: [
      {
        id: "sales", name: "Sales & Invoicing",
        about: "Keep your quotations, invoices and payments in one place, so you can find any past sale without searching through scattered records.",
        problems: ["Quotations and invoices are difficult to organize.", "Payment records are scattered.", "Finding previous sales takes time."],
        features: ["Create and manage sales invoices.", "Prepare and manage quotations.", "Keep customer and payment records organized.", "Access invoice history."],
        steps: ["Prepare a quotation", "Create the invoice", "Record the payment", "Check the history"],
      },
      {
        id: "inventory", name: "Inventory Management",
        about: "Know which products you have and how many are left, and notice low stock before it becomes a problem.",
        problems: ["Product quantities are hard to track.", "Available stock is uncertain.", "Low stock can go unnoticed."],
        features: ["Organize product information.", "Monitor stock quantities.", "Check stock status.", "Identify low-stock products through alerts."],
        steps: ["Add your products", "Monitor quantities", "Check stock status", "Act on low-stock alerts"],
      },
      {
        id: "purchase", name: "Purchasing & Vendors",
        about: "Organize your suppliers and purchase orders, and keep vendor information easy to reach.",
        problems: ["Supplier information is hard to organize.", "Purchase records are scattered.", "Tracking purchases becomes complicated."],
        features: ["Maintain supplier records.", "Organize purchase orders.", "Manage purchasing activities.", "Keep vendor information accessible."],
        steps: ["Add a supplier", "Create a purchase order", "Follow the purchase", "Review records"],
      },
      {
        id: "accounting", name: "Accounting & Finance",
        about: "Record income and expenses and review financial reports to understand how your business is performing.",
        problems: ["Income and expenses are hard to track.", "Financial records become disorganized.", "Performance takes effort to understand."],
        features: ["Record business income.", "Manage expenses.", "Review financial reports.", "Monitor financial performance."],
        steps: ["Record income", "Enter expenses", "Open reports", "Review performance"],
      },
    ] as Module[],
  },
  ar: {
    title: "أربع وحدات،",
    highlight: "وعمل واحد متكامل",
    sub: "تعرّف على كيف تساعدك ذخيرة في إدارة المبيعات والمخزون والمشتريات والحسابات.",
    all: "كل الوحدات",
    problems: "تحديات العمل",
    features: "ما تقدمه ذخيرة",
    steps: "طريقة الاستخدام",
    demo: "احجز عرضًا",
    modules: [
      {
        id: "sales", name: "المبيعات والفواتير",
        about: "احتفظ بعروض الأسعار والفواتير والمدفوعات في مكان واحد لتجد أي عملية بيع سابقة بسهولة.",
        problems: ["صعوبة تنظيم عروض الأسعار والفواتير.", "سجلات المدفوعات متفرقة.", "البحث عن المبيعات السابقة يستغرق وقتًا."],
        features: ["إنشاء فواتير المبيعات وإدارتها.", "إعداد عروض الأسعار وإدارتها.", "تنظيم سجلات العملاء والمدفوعات.", "الوصول إلى سجل الفواتير."],
        steps: ["إعداد عرض السعر", "إنشاء الفاتورة", "تسجيل الدفعة", "مراجعة السجل"],
      },
      {
        id: "inventory", name: "إدارة المخزون",
        about: "اعرف منتجاتك والكميات المتبقية، وانتبه لانخفاض المخزون قبل أن يصبح مشكلة.",
        problems: ["صعوبة تتبع كميات المنتجات.", "عدم التأكد من المخزون المتوفر.", "قد لا يُلاحظ انخفاض المخزون."],
        features: ["تنظيم معلومات المنتجات.", "مراقبة كميات المخزون.", "التحقق من حالة المخزون.", "تنبيهات للمنتجات منخفضة المخزون."],
        steps: ["إضافة المنتجات", "مراقبة الكميات", "التحقق من الحالة", "متابعة التنبيهات"],
      },
      {
        id: "purchase", name: "المشتريات والموردون",
        about: "نظّم مورديك وأوامر الشراء، واجعل معلومات الموردين سهلة الوصول.",
        problems: ["صعوبة تنظيم معلومات الموردين.", "سجلات المشتريات متفرقة.", "تتبع المشتريات يصبح معقدًا."],
        features: ["الاحتفاظ بسجلات الموردين.", "تنظيم أوامر الشراء.", "إدارة أنشطة الشراء.", "سهولة الوصول إلى معلومات الموردين."],
        steps: ["إضافة مورد", "إنشاء أمر شراء", "متابعة الشراء", "مراجعة السجلات"],
      },
      {
        id: "accounting", name: "المحاسبة والمالية",
        about: "سجّل الدخل والمصروفات وراجع التقارير المالية لفهم أداء أعمالك.",
        problems: ["صعوبة تتبع الدخل والمصروفات.", "السجلات المالية غير منظمة.", "فهم الأداء المالي يتطلب جهدًا."],
        features: ["تسجيل دخل الأعمال.", "إدارة المصروفات.", "مراجعة التقارير المالية.", "متابعة الأداء المالي."],
        steps: ["تسجيل الدخل", "إدخال المصروفات", "فتح التقارير", "مراجعة الأداء"],
      },
    ] as Module[],
  },
};

const css = `
  .mp{background:${c.cream};color:${c.ink};font-family:${theme.typography.primary};padding-bottom:48px}
  .mp-hero{padding:56px 5vw 36px;text-align:center;background:radial-gradient(circle at 50% 30%,${c.white},${c.cream} 70%)}
  .mp h1{margin:0 0 10px;color:${c.forestDeep};font-size:2rem;line-height:1.2}
  .mp h1 em{display:block;color:${c.gold};font-style:normal}
  .mp p{margin:0;color:${c.muted};font-size:15px;line-height:1.6}
  .mp-filter{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 28px;margin:0 5vw;border-bottom:1px solid ${c.creamDeep}}
  .mp-filter button{padding:12px 0;border:0;border-bottom:3px solid transparent;background:none;color:${c.muted};font:700 13.5px ${theme.typography.primary};cursor:pointer}
  .mp-filter button[aria-pressed=true]{border-color:${c.gold};color:${c.forestDeep}}
  .mp article{max-width:1000px;margin:0 auto;padding:40px 5vw;border-bottom:1px solid ${c.creamDeep};animation:mp-in .7s cubic-bezier(.16,1,.3,1) both}
  .mp h2{margin:0 0 8px;color:${c.forestDeep};font-size:1.75rem}
  .mp h3{margin:0 0 8px;color:${c.gold};font-size:15.5px}
  .mp-cols{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin:24px 0}
  .mp ul{margin:0;padding-inline-start:18px;font-size:14px;line-height:2}
  .mp li::marker{color:${c.gold}}
  .mp ol{display:flex;flex-wrap:wrap;gap:8px 28px;margin:0;padding-inline-start:18px;color:${c.forestDeep};font-size:13.5px;font-weight:700}
  .mp-cta{display:flex;justify-content:center;margin-top:32px}
  .mp-cta a{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font-size:13px;font-weight:700;text-decoration:none}
  .mp[dir=rtl] .mp-cta svg{transform:scaleX(-1)}
  @keyframes mp-in{from{opacity:0;transform:translateY(24px)}}
  @media(max-width:700px){.mp-cols{grid-template-columns:1fr}}
  @media(prefers-reduced-motion:reduce){.mp article{animation:none}}
`;

export default function ModulesPage() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const [active, setActive] = useState("all");
  const shown = active === "all" ? t.modules : t.modules.filter((m) => m.id === active);

  return (
    <main className="mp" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <section className="mp-hero">
        <h1>{t.title} <em>{t.highlight}</em></h1>
        <p>{t.sub}</p>
      </section>

      <nav className="mp-filter" aria-label={t.all}>
        {[{ id: "all", name: t.all }, ...t.modules].map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>{name}</button>
        ))}
      </nav>

      {shown.map((m) => (
        <article key={m.id} id={m.id}>
          <h2>{m.name}</h2>
          <p>{m.about}</p>
          <div className="mp-cols">
            {([[t.problems, m.problems], [t.features, m.features]] as const).map(([heading, items]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
          <h3>{t.steps}</h3>
          <ol>{m.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </article>
      ))}

      <div className="mp-cta">
        <Link href="/contact">{t.demo} <ArrowRight size={14} /></Link>
      </div>
    </main>
  );
}