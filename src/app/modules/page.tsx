"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ArrowRight, Calculator, Check, ChevronRight, Package, ShoppingCart, TrendingUp, BarChart3, Users, Settings, Mail } from "lucide-react";
import CtaSection from "../components/CtaSection";
import theme from "../lib/theme"; // apne folder ke hisaab se path check karein

const c = theme.colors;
const e = theme.effects;

type Lang = "en" | "ar";
type Module = { id: string; name: string; head: string; about: string; problems: string[]; features: string[]; steps: string[] };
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
// public/system = module images, public/person/p.png = hero image
const IMG_DIR = "/system";
const images: Record<string, string> = { sales: "l1.png", inventory: "l2.png", purchase: "r1.png", accounting: "r2.png", reports: "l1.png", hr: "l2.png", settings: "l1.png" };
const HERO_IMG = "/person/p1.png";

// Form ka data jahan bhejna hai (apni API ya form service ka URL)
const FORM_URL = "";

const icons = { sales: TrendingUp, inventory: Package, purchase: ShoppingCart, accounting: Calculator, reports: BarChart3, hr: Users, settings: Settings };

const text = {
  en: {
    badge: "Powerful Business Management System", title: "One system,", highlight: "every move", tail: "in sync", points: ["Easy to Use", "All-in-One Solution", "Boost Productivity"], explore: "Explore Modules", start: "Get Started Free", watch: "Watch Demo", grow: "Grow Your Business", growSub: "with Zakhira", contact: "Contact", short: ["Sales", "Inventory", "Purchases", "Accounting", "Reports", "HR & Employees", "Settings"], getIt: "Get Zakhira for your business", fill: "Fill in the form and tell us what you need.", fields: ["Full name", "Business name", "Phone number", "Email", "Your requirements"], send: "Send request", sending: "Sending...", sent: "Thank you. Your request has been sent.", error: "Could not send. Please try again.", offline: "This form is not connected yet.",
    sub: "Everything you need to manage your business efficiently in one powerful platform.",
    side: "Modules menu", sideTitle: "Modules", sideSub: "Explore all Zakhira modules", problems: "Business challenges", features: "What Zakhira does", steps: "How you use it", demo: "Book a Demo",
    modules: [
      { id: "sales", name: "Sales & Invoicing", head: "Every sale leaves a clear trail", about: "From the first quotation to the final payment, see what was promised, what was billed and what is still due.",
        problems: ["Quotations and invoices are difficult to organize.", "Payment records are scattered.", "Finding previous sales takes time."],
        features: ["Create and manage sales invoices.", "Prepare and manage quotations.", "Keep customer and payment records organized.", "Access invoice history."],
        steps: ["Prepare a quotation", "Create the invoice", "Record the payment", "Check the history"] },
      { id: "inventory", name: "Inventory Management", head: "Your shelves, visible at a glance", about: "Know what is in stock, what is running low and what needs your attention before a customer asks.",
        problems: ["Product quantities are hard to track.", "Available stock is uncertain.", "Low stock can go unnoticed."],
        features: ["Organize product information.", "Monitor stock quantities.", "Check stock status.", "Identify low-stock products through alerts."],
        steps: ["Add your products", "Monitor quantities", "Check stock status", "Act on low-stock alerts"] },
      { id: "purchase", name: "Purchasing & Vendors", head: "Buy with a plan, not from memory", about: "Keep suppliers, orders and purchase history together, so your next order starts with facts.",
        problems: ["Supplier information is hard to organize.", "Purchase records are scattered.", "Tracking purchases becomes complicated."],
        features: ["Maintain supplier records.", "Organize purchase orders.", "Manage purchasing activities.", "Keep vendor information accessible."],
        steps: ["Add a supplier", "Create a purchase order", "Follow the purchase", "Review records"] },
      { id: "accounting", name: "Accounting & Finance", head: "Know where every rupee goes", about: "Bring income and expenses into one record and read your business performance without the guesswork.",
        problems: ["Income and expenses are hard to track.", "Financial records become disorganized.", "Performance takes effort to understand."],
        features: ["Record business income.", "Manage expenses.", "Review financial reports.", "Monitor financial performance."],
        steps: ["Record income", "Enter expenses", "Open reports", "Review performance"] },
      { id: "reports", name: "Reports", head: "Turn daily entries into decisions", about: "Put sales, stock and finance figures side by side and spot what deserves your next move.",
        problems: ["Data is spread across places.", "Preparing reports takes time."],
        features: ["Review sales and stock reports.", "Review financial reports."],
        steps: ["Open reports", "Choose a period", "Review results"] },
      { id: "hr", name: "HR & Employees", head: "Your team, organised in one place", about: "Keep employee details tidy and easy to find, without digging through files and chats.",
        problems: ["Staff records are scattered.", "Finding employee details takes time."],
        features: ["Maintain employee records.", "Keep staff details accessible."],
        steps: ["Add an employee", "Update details", "Review records"] },
      { id: "settings", name: "Settings", head: "Make Zakhira work your way", about: "Set your business details and language so the system feels familiar from the first day.",
        problems: ["Every business works differently."],
        features: ["Manage business details.", "Choose your language."],
        steps: ["Open settings", "Update preferences", "Save changes"] },
    ] as Module[],
  },
  ar: {
    badge: "نظام قوي لإدارة الأعمال", title: "نظام واحد،", highlight: "وكل خطوة", tail: "بتناغم", points: ["سهلة الاستخدام", "حل متكامل", "إنتاجية أعلى"], explore: "استكشف الوحدات", start: "ابدأ مجانًا", watch: "شاهد العرض", grow: "نمِّ أعمالك", growSub: "مع ذخيرة", contact: "اتصل بنا", short: ["المبيعات", "المخزون", "المشتريات", "المحاسبة", "التقارير", "الموارد البشرية", "الإعدادات"], getIt: "احصل على ذخيرة لعملك", fill: "املأ النموذج وأخبرنا بما تحتاج.", fields: ["الاسم الكامل", "اسم النشاط", "رقم الهاتف", "البريد الإلكتروني", "متطلباتك"], send: "إرسال الطلب", sending: "جارٍ الإرسال...", sent: "شكرًا. تم إرسال طلبك.", error: "تعذّر الإرسال. حاول مرة أخرى.", offline: "النموذج غير متصل بعد.",
    sub: "كل ما تحتاجه لإدارة أعمالك بكفاءة في منصة واحدة قوية.",
    side: "قائمة الوحدات", sideTitle: "الوحدات", sideSub: "استكشف جميع وحدات ذخيرة", problems: "تحديات العمل", features: "ما تقدمه ذخيرة", steps: "طريقة الاستخدام", demo: "احجز عرضًا",
    modules: [
      { id: "sales", name: "المبيعات والفواتير", head: "كل عملية بيع لها أثر واضح", about: "من عرض السعر الأول حتى الدفعة الأخيرة، اعرف ما تم الاتفاق عليه وما تمت فوترته وما لم يُدفع بعد.",
        problems: ["صعوبة تنظيم عروض الأسعار والفواتير.", "سجلات المدفوعات متفرقة.", "البحث عن المبيعات السابقة يستغرق وقتًا."],
        features: ["إنشاء فواتير المبيعات وإدارتها.", "إعداد عروض الأسعار وإدارتها.", "تنظيم سجلات العملاء والمدفوعات.", "الوصول إلى سجل الفواتير."],
        steps: ["إعداد عرض السعر", "إنشاء الفاتورة", "تسجيل الدفعة", "مراجعة السجل"] },
      { id: "inventory", name: "إدارة المخزون", head: "رفوفك أمامك بنظرة واحدة", about: "اعرف المتوفر وما أوشك على النفاد وما يحتاج إلى انتباهك قبل أن يسأل العميل.",
        problems: ["صعوبة تتبع كميات المنتجات.", "عدم التأكد من المخزون المتوفر.", "قد لا يُلاحظ انخفاض المخزون."],
        features: ["تنظيم معلومات المنتجات.", "مراقبة كميات المخزون.", "التحقق من حالة المخزون.", "تنبيهات للمنتجات منخفضة المخزون."],
        steps: ["إضافة المنتجات", "مراقبة الكميات", "التحقق من الحالة", "متابعة التنبيهات"] },
      { id: "purchase", name: "المشتريات والموردون", head: "اشترِ بخطة لا من الذاكرة", about: "اجمع الموردين والأوامر وسجل المشتريات معًا ليبدأ طلبك القادم بالمعلومات.",
        problems: ["صعوبة تنظيم معلومات الموردين.", "سجلات المشتريات متفرقة.", "تتبع المشتريات يصبح معقدًا."],
        features: ["الاحتفاظ بسجلات الموردين.", "تنظيم أوامر الشراء.", "إدارة أنشطة الشراء.", "سهولة الوصول إلى معلومات الموردين."],
        steps: ["إضافة مورد", "إنشاء أمر شراء", "متابعة الشراء", "مراجعة السجلات"] },
      { id: "accounting", name: "المحاسبة والمالية", head: "اعرف أين يذهب كل مبلغ", about: "اجمع الدخل والمصروفات في سجل واحد وافهم أداء أعمالك دون تخمين.",
        problems: ["صعوبة تتبع الدخل والمصروفات.", "السجلات المالية غير منظمة.", "فهم الأداء المالي يتطلب جهدًا."],
        features: ["تسجيل دخل الأعمال.", "إدارة المصروفات.", "مراجعة التقارير المالية.", "متابعة الأداء المالي."],
        steps: ["تسجيل الدخل", "إدخال المصروفات", "فتح التقارير", "مراجعة الأداء"] },
      { id: "reports", name: "التقارير", head: "حوّل بياناتك اليومية إلى قرارات", about: "ضع أرقام المبيعات والمخزون والمالية جنبًا إلى جنب وحدد خطوتك القادمة.",
        problems: ["البيانات متفرقة.", "إعداد التقارير يستغرق وقتًا."],
        features: ["مراجعة تقارير المبيعات والمخزون.", "مراجعة التقارير المالية."],
        steps: ["فتح التقارير", "اختيار الفترة", "مراجعة النتائج"] },
      { id: "hr", name: "الموارد البشرية", head: "فريقك منظم في مكان واحد", about: "احتفظ ببيانات الموظفين مرتبة وسهلة الوصول دون البحث في الملفات والمحادثات.",
        problems: ["سجلات الموظفين متفرقة.", "البحث عن بيانات الموظف يستغرق وقتًا."],
        features: ["الاحتفاظ بسجلات الموظفين.", "سهولة الوصول إلى البيانات."],
        steps: ["إضافة موظف", "تحديث البيانات", "مراجعة السجلات"] },
      { id: "settings", name: "الإعدادات", head: "اجعل ذخيرة تعمل بطريقتك", about: "اضبط بيانات نشاطك ولغتك ليصبح النظام مألوفًا من اليوم الأول.",
        problems: ["لكل عمل طريقته الخاصة."],
        features: ["إدارة بيانات النشاط.", "اختيار اللغة."],
        steps: ["فتح الإعدادات", "تحديث التفضيلات", "حفظ التغييرات"] },
    ] as Module[],
  },
};

const css = `
  .mp{margin-top:-72px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .mp-wrap{width:min(1180px,calc(100% - 40px));margin:0 auto;padding-bottom:48px}
  .mp-badge{display:inline-block;padding:8px 16px;border-radius:999px;background:${c.creamDeep};color:${c.forestDeep};font-size:13px;font-weight:700}
  
  .mp-detail{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center}
  .mp-detail .mp-cols{grid-template-columns:1fr;gap:16px;margin:18px 0}
  .mp-shot{display:block;width:100%;height:auto;border-radius:14px;box-shadow:0 10px 24px rgba(20,45,32,.14)}
  .mp p{margin:0;color:${c.muted};font-size:15px;line-height:1.6}
  .mp-layout{scroll-margin-top:16px;display:grid;grid-template-columns:260px 1fr;gap:24px;margin-top:28px;align-items:start}
  .mp-side,.mp-panel{background:${c.white};border:1px solid ${c.creamDeep};border-radius:18px}
  .mp-side{display:flex;flex-direction:column;gap:4px;padding:10px;position:sticky;top:16px}
  .mp-side button{display:flex;align-items:center;gap:12px;padding:12px;border:0;border-radius:11px;background:none;color:${c.ink};font:600 14px ${theme.typography.primary};text-align:start;cursor:pointer}
  .mp-side button span{flex:1}
  .mp-side button:hover{background:${c.creamDeep}}
  .mp-side button[aria-current=page]{background:${c.forest};color:${c.white}}
  .mp-side hr{width:100%;border:0;border-top:1px solid ${c.creamDeep}}
  .mp-panel{padding:32px}
  .mp h2{margin:0 0 8px;color:${c.forestDeep};font-size:1.6rem}
  .mp h3{margin:0 0 8px;color:${c.forestDeep};font-size:15px}
  .mp-cols{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin:24px 0}
  .mp ul,.mp ol{margin:0;padding:0;font-size:14px;line-height:1.7}
  .mp ul{list-style:none}
  .mp ul li{display:flex;gap:8px;margin-bottom:6px}
  .mp ul svg{flex:none;margin-top:4px;color:${c.gold}}
  .mp ol{padding-inline-start:18px}
  .mp-btn{display:inline-flex;align-items:center;gap:8px;margin-top:24px;padding:11px 22px;border:0;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 13px ${theme.typography.primary};text-decoration:none;cursor:pointer}
  .mp[dir=rtl] .mp-btn svg,.mp[dir=rtl] .mp-side>button>svg:last-child{transform:scaleX(-1)}
  .mp-wrap{padding-top:32px}
  .mp-get form{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:20px}
  .mp-get label{display:grid;gap:6px;font-size:13px;font-weight:700}
  .mp-get label:nth-of-type(5),.mp-get form>.mp-btn,.mp-get form>p{grid-column:1/-1}
  .mp-get input,.mp-get textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid ${c.creamDeep};border-radius:10px;font:inherit}
  .mp-get .mp-btn{justify-content:center;margin-top:0}
  .mp-badge,.mp-side,.mp-panel,.mp-shot{box-shadow:inset 0 1px 0 ${c.white},0 4px 0 rgba(186,145,61,.3),0 14px 26px rgba(20,45,32,.16)}
  .mp-side{overflow:hidden}
  .mp-side-head{margin:-10px -10px 8px;padding:18px 20px;background:${c.forest};border-bottom:4px solid ${c.gold};border-radius:0 0 50% 8px/0 0 22px 8px;color:${c.white}}
  .mp-side-head b{display:block;font-size:18px}
  .mp-side-head small{font-size:12px}
  .mp-side button[aria-current=page]{background:${c.creamDeep};color:${c.forestDeep};box-shadow:0 3px 0 rgba(186,145,61,.45),0 8px 14px rgba(20,45,32,.14);transform:translateY(-2px)}
  .mp-side-foot{height:36px;margin:12px -10px -10px;background:${c.forest};border-top:5px solid ${c.gold};border-radius:0 100% 0 0/0 100% 0 0}
  .mp-panel .mp-badge{display:inline-flex;align-items:center;gap:8px;margin-bottom:14px}
  .mp-panel h3{border-inline-start:4px solid ${c.gold};padding-inline-start:10px}
  .mp-detail{align-items:start}
  .mp-panel .mp-cols{grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin:28px 0 0}
  .mp-hero{--u:min(calc(100vw / 1672),max(calc(100svh / 941),.74px));position:relative;isolation:isolate;overflow:hidden;min-height:max(calc(830 * var(--u)),560px);box-sizing:border-box;display:flex;padding-top:84px}
  .mp-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:url(/hero/back.png) center/cover no-repeat}
  .mp[dir=rtl] .mp-hero::before{transform:scaleX(-1)}
  .mp-hero-in{width:calc(1672 * var(--u));max-width:100%;margin:0 auto;box-sizing:border-box;display:grid;grid-template-columns:calc(730 * var(--u)) 1fr;gap:calc(30 * var(--u));align-items:center;padding-inline:calc(91 * var(--u) + 2.5rem) calc(91 * var(--u))}
  .mp .mp-copy .mp-badge{display:inline-flex;height:calc(38 * var(--u));align-items:center;gap:calc(9 * var(--u));padding:0 calc(16 * var(--u));border:1px solid #fff4d6;background:linear-gradient(180deg,#fff3d3,#f1dba6);box-shadow:${theme.effects.badge};color:${c.forestDeep};font-size:max(12px,calc(15.5 * var(--u)));font-weight:650}
  .mp-badge svg{width:calc(21 * var(--u));height:calc(21 * var(--u));color:${c.gold}}
  .mp h1{margin:calc(20 * var(--u)) 0 calc(28 * var(--u));color:${c.forestDeep};font-size:calc(54 * var(--u));font-weight:750;letter-spacing:-.04em;line-height:1.12}
  .mp h1 span{display:block}
  .mp h1 em{position:relative;display:inline-block;color:${c.gold};font-style:normal}
  .mp h1 em::after{position:absolute;right:0;bottom:calc(-9 * var(--u));left:calc(18 * var(--u));height:calc(9 * var(--u));border-top:calc(3 * var(--u)) solid ${c.gold};border-radius:50%;content:"";transform:rotate(-1deg)}
  .mp[dir=rtl] h1{letter-spacing:0;line-height:1.4}
  .mp .mp-copy p{color:${c.ink};font-size:max(14px,calc(20.5 * var(--u)));letter-spacing:-.025em;line-height:1.38}
  .mp[dir=rtl] .mp-copy p{letter-spacing:0}
  .mp-points{display:flex;flex-wrap:wrap;gap:12px 22px;margin-top:calc(24 * var(--u));font-size:max(13px,calc(17 * var(--u)));font-weight:520}
  .mp-points span{display:inline-flex;align-items:center;gap:8px}
  .mp-points svg{box-sizing:content-box;padding:3px;border-radius:50%;background:${c.mint};color:${c.forestDeep}}
  .mp-demo{border:0;cursor:pointer;width:calc(208 * var(--u));min-width:170px;height:max(44px,calc(54 * var(--u)));font-family:inherit;font-size:max(13px,calc(18.5 * var(--u)))}
  .mp-demo svg{width:max(16px,calc(19 * var(--u)));height:max(16px,calc(19 * var(--u)))}
  .mp-visual{align-self:end;display:flex;justify-content:flex-end;min-width:0}
  .mp-visual img{display:block;width:100%;max-height:calc(720 * var(--u));object-fit:contain;object-position:bottom}
  .mp .mp-hero-in{align-self:center;align-items:start}
  .mp .mp-visual{align-self:start;flex-direction:column;align-items:center;justify-content:flex-start;gap:16px}
  .mp .mp-visual img{max-height:calc(520 * var(--u));object-position:top}
  .mp-copy>*{animation:mp-rise .8s cubic-bezier(.2,.8,.2,1) both}
  .mp-copy>h1{animation-delay:.1s}.mp-copy>p{animation-delay:.2s}.mp-points{animation-delay:.3s}.mp-actions{animation-delay:.4s}
  .mp .mp-actions{margin-top:calc(32 * var(--u))}
  .mp-visual{animation:mp-appear 1s .25s ease both}
  .mp-visual img{animation:mp-float 6s ease-in-out infinite}
  @keyframes mp-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes mp-appear{from{opacity:0;transform:translateX(40px)}}
  @keyframes mp-float{50%{transform:translateY(-10px)}}
  @media(prefers-reduced-motion:reduce){.mp-hero *{animation:none!important}}
  .mp .mp-wrap{width:100%;margin:0;box-sizing:border-box;overflow-x:clip;padding:36px max(20px,calc((100% - 1180px) / 2)) 0;background:${c.cream}}
  .mp-layout>.mp-side,.mp-layout>.mp-panel{opacity:0;translate:-80px 0;transition:opacity .9s ease,translate 1.2s cubic-bezier(.16,1,.3,1)}
  .mp-layout>.mp-panel{translate:80px 0;transition-delay:.15s}
  .mp[dir=rtl] .mp-layout>.mp-side{translate:80px 0}
  .mp[dir=rtl] .mp-layout>.mp-panel{translate:-80px 0}
  .mp .mp-layout.mp-in>.mp-side,.mp .mp-layout.mp-in>.mp-panel{opacity:1;translate:none}
  .mp-in .mp-swap>*,.mp-in .mp-swap .mp-cols>*{animation:mp-rise .6s cubic-bezier(.2,.8,.2,1) both}
  .mp-in .mp-swap>:nth-child(2),.mp-in .mp-swap .mp-cols>:nth-child(2){animation-delay:.12s}
  .mp-in .mp-swap>:nth-child(3),.mp-in .mp-swap .mp-cols>:nth-child(3){animation-delay:.24s}
  @media(prefers-reduced-motion:reduce){.mp .mp-layout>*{opacity:1;translate:none!important;transition:none}.mp-swap *{animation:none!important}}
  @media(max-width:1000px){.mp{margin-top:-84px}.mp-detail{grid-template-columns:1fr}.mp-hero-in{grid-template-columns:1fr;padding:24px 20px 0}.mp h1{font-size:clamp(30px,7.5vw,48px)}.mp-visual{justify-content:center}.mp-visual img{max-height:420px}}
  @media(max-width:800px){
    .mp-side-head,.mp-side-foot{display:none}
    .mp-get form{grid-template-columns:1fr;padding:18px}
    .mp-get label{grid-column:1/-1}
    .mp-layout{grid-template-columns:1fr}
    .mp-side{position:static;flex-direction:row;overflow-x:auto}
    .mp-side button{flex:none}
    .mp-side hr,.mp-side button>svg:last-child{display:none}
    .mp-cols{grid-template-columns:1fr}
    .mp-panel{padding:22px}
  }

  /* ===== White 3D badges ===== */
  .mp .mp-badge,
  .mp .mp-copy .mp-badge,
  .mp .mp-panel .mp-badge{
    background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);
    border:1px solid #ffffff;
    color:${c.forestDeep};
    box-shadow:
      inset 0 2px 0 #ffffff,
      inset 0 -2px 3px rgba(20,45,32,.08),
      0 3px 0 #e4e1d8,
      0 6px 0 rgba(186,145,61,.28),
      0 14px 22px rgba(20,45,32,.18);
    transform:translateY(-2px);
    transition:transform .25s ease, box-shadow .25s ease;
  }
  .mp .mp-badge:hover{
    transform:translateY(-4px);
    box-shadow:
      inset 0 2px 0 #ffffff,
      inset 0 -2px 3px rgba(20,45,32,.08),
      0 4px 0 #e4e1d8,
      0 8px 0 rgba(186,145,61,.28),
      0 18px 26px rgba(20,45,32,.2);
  }
`;

export default function ModulesPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const [active, setActive] = useState("sales");
  const current = t.modules.find((m) => m.id === active) ?? t.modules[0];

  const [status, setStatus] = useState<"" | "sending" | "sent" | "error" | "offline">("");

  const send = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    if (!FORM_URL) return setStatus("offline");
    setStatus("sending");
    try {
      const res = await fetch(FORM_URL, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const layoutRef = useRef<HTMLDivElement>(null);

  // scroll par sidebar aur panel andar aate hain
  useEffect(() => {
    const el = layoutRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.classList.add("mp-in");
      else el.classList.remove("mp-in");
    }, { threshold: 0.12 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <main className="mp" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <header className="mp-hero">
        <div className="mp-hero-in">
          <div className="mp-copy relative -top-8">
            <span className="mp-badge"><BarChart3 strokeWidth={2.6} aria-hidden="true" /> {t.badge}</span>
            <h1><span>{t.title} <em>{t.highlight}</em></span><span>{t.tail}</span></h1>
            <p>{t.sub}</p>
            <div className="mp-points">{t.points.map((x) => <span key={x}><Check size={12} />{x}</span>)}</div>
            <div className="mp-actions">
              <button type="button" className="mp-demo flex items-center justify-center gap-2 rounded-full bg-forest px-5 font-semibold text-white shadow-[0_8px_16px_rgba(6,71,51,.22)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none" onClick={() => { setActive("contact"); document.getElementById("modules")?.scrollIntoView({ behavior: "smooth" }); }}>{t.contact} <ArrowRight className="size-[max(16px,calc(19*var(--u)))] rtl:scale-x-[-1]" /></button>
            </div>
          </div>
          <div className="mp-visual">
            <img src={HERO_IMG} alt="" />
          </div>
        </div>
      </header>

      <div className="mp-wrap">

        <div ref={layoutRef} className="mp-layout" id="modules">
          <nav className="mp-side" aria-label={t.side}>
            <div className="mp-side-head"><b>{t.sideTitle}</b><small>{t.sideSub}</small></div>
            {t.modules.map((m) => {
              const Icon = icons[m.id as keyof typeof icons];
              return (
                <button key={m.id} type="button" aria-current={active === m.id ? "page" : undefined} onClick={() => setActive(m.id)}>
                  <Icon size={18} />
                  <span>{m.name}</span>
                  <ChevronRight size={15} />
                </button>
              );
            })}
            <button type="button" aria-current={active === "contact" ? "page" : undefined} onClick={() => setActive("contact")}>
              <Mail size={18} />
              <span>{t.contact}</span>
              <ChevronRight size={15} />
            </button>
            <div className="mp-side-foot" />
          </nav>

          <section className="mp-panel">
            <div className="mp-swap" key={active}>
            {active === "contact" ? (
              <div className="mp-get">
                <h2>{t.getIt}</h2>
                <p>{t.fill}</p>
                <form onSubmit={send}>
          {["name", "business", "phone", "email", "message"].map((name, i) => (
            <label key={name}>
              {t.fields[i]}
              {name === "message" ? <textarea name={name} rows={4} /> : <input name={name} type={name === "email" ? "email" : name === "phone" ? "tel" : "text"} required />}
            </label>
          ))}
          <button className="mp-btn" type="submit" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>
          <p role="status">{status && status !== "sending" && t[status]}</p>
        </form>
              </div>
            ) : (
              <>
            <div className={images[current.id] ? "mp-detail" : undefined}>
              <div>
                <span className="mp-badge">✦ {current.name}</span>
                <h2>{current.head}</h2>
                <p>{current.about}</p>
              </div>
              {images[current.id] && <img className="mp-shot" src={`${IMG_DIR}/${images[current.id]}`} alt={current.name} />}
            </div>
            <div className="mp-cols">
              {([[t.problems, current.problems], [t.features, current.features], [t.steps, current.steps]] as const).map(([heading, list]) => (
                <div key={heading}>
                  <h3>{heading}</h3>
                  <ul>{list.map((x) => <li key={x}><Check size={15} />{x}</li>)}</ul>
                </div>
              ))}
            </div>
              </>
            )}
            </div>
          </section>
        </div>
      </div>
    </main>
    <CtaSection />
    </>
  );
}
