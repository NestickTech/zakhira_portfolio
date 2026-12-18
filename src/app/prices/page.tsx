"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Check, HelpCircle, Plus, Sparkles } from "lucide-react";
import CtaSection from "../components/CtaSection";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

type Lang = "en" | "ar";
type Plan = { id: string; name: string; desc: string; price: number | null; features: string[] };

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

// FAQ ke left wali image (Unsplash, free to use). Apni image lagani ho to sirf yeh link badal dein
const FAQ_IMG = "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?w=1200&q=85&auto=format&fit=crop";
const POPULAR = "business";

// Billing filters: months aur discount yahan se badlein
const periods = [
  { id: "m1", months: 1, off: 0 },
  { id: "m3", months: 3, off: 0.1 },
  { id: "m6", months: 6, off: 0.15 },
  { id: "m12", months: 12, off: 0.2 },
];

const text = {
  en: {
    badge: "Simple, transparent pricing", title: "Pick the plan", highlight: "that fits", tail: "your business",
    sub: "Start small and grow. Every plan includes the core Zakhira modules, with no hidden fees.",
    labels: ["Monthly", "3 Months", "6 Months", "Yearly"],
    saveLine: (n: number, label: string) => (n ? `You save ${n}% with ${label} billing.` : "Pay month by month, no long commitment."),
    currency: "SAR", per: "/ month", custom: "Custom",
    bill: (total: number, months: number) => (months === 1 ? "Billed monthly" : months === 12 ? `Billed yearly: SAR ${total}` : `Billed every ${months} months: SAR ${total}`),
    popular: "Most Popular", start: "Get Started", sales: "Contact Sales",
    faqTitle: "Frequently asked questions", faqSub: "Quick answers to what people ask before they start.",
    imgFallback: "Questions? We are here to help.",
    plans: [
      { id: "starter", name: "Starter", desc: "For small shops getting organised.", price: 99,
        features: ["Sales & invoicing", "Inventory management", "1 branch", "Up to 3 users", "Email support"] },
      { id: "business", name: "Business", desc: "For growing teams that need the full picture.", price: 249,
        features: ["Everything in Starter", "Purchasing & vendors", "Accounting & finance", "Reports", "Up to 15 users", "Priority support"] },
      { id: "enterprise", name: "Enterprise", desc: "For multi-branch operations with special needs.", price: null,
        features: ["Everything in Business", "HR & employees", "Unlimited branches and users", "Custom setup and training", "Dedicated account manager"] },
    ] as Plan[],
    faqs: [
      ["Which billing periods are available?", "You can pay monthly, every 3 months, every 6 months or yearly. Longer periods get a bigger discount."],
      ["Can I change my plan later?", "Yes. You can move up or down at any time, and the change applies from your next billing period."],
      ["Is there a free trial?", "You can book a free demo and we will walk you through the system with your own business scenario."],
      ["Which languages are supported?", "Zakhira works in English and Arabic, and you can switch between them at any time."],
      ["How do I get Enterprise pricing?", "Contact our team with your requirements and we will prepare a quote that fits your operation."],
    ],
  },
  ar: {
    badge: "أسعار بسيطة وواضحة", title: "اختر الباقة", highlight: "المناسبة", tail: "لأعمالك",
    sub: "ابدأ صغيرًا ثم توسّع. كل باقة تشمل وحدات ذخيرة الأساسية دون رسوم مخفية.",
    labels: ["شهريًا", "3 أشهر", "6 أشهر", "سنويًا"],
    saveLine: (n: number, label: string) => (n ? `وفّر ${n}% عند الدفع ${label}.` : "ادفع شهريًا دون التزام طويل."),
    currency: "ر.س", per: "/ شهريًا", custom: "مخصص",
    bill: (total: number, months: number) => (months === 1 ? "تُحاسَب شهريًا" : months === 12 ? `تُحاسَب سنويًا: ${total} ر.س` : `تُحاسَب كل ${months} أشهر: ${total} ر.س`),
    popular: "الأكثر طلبًا", start: "ابدأ الآن", sales: "تواصل مع المبيعات",
    faqTitle: "الأسئلة الشائعة", faqSub: "إجابات سريعة عمّا يسأل عنه العملاء قبل البدء.",
    imgFallback: "لديك أسئلة؟ نحن هنا للمساعدة.",
    plans: [
      { id: "starter", name: "الأساسية", desc: "للمتاجر الصغيرة التي تبدأ بالتنظيم.", price: 99,
        features: ["المبيعات والفواتير", "إدارة المخزون", "فرع واحد", "حتى 3 مستخدمين", "دعم عبر البريد"] },
      { id: "business", name: "الأعمال", desc: "للفرق النامية التي تحتاج صورة كاملة.", price: 249,
        features: ["كل ما في الأساسية", "المشتريات والموردون", "المحاسبة والمالية", "التقارير", "حتى 15 مستخدمًا", "دعم ذو أولوية"] },
      { id: "enterprise", name: "المؤسسات", desc: "للأعمال متعددة الفروع ذات الاحتياجات الخاصة.", price: null,
        features: ["كل ما في الأعمال", "الموارد البشرية", "فروع ومستخدمون بلا حدود", "إعداد وتدريب مخصص", "مدير حساب مخصص"] },
    ] as Plan[],
    faqs: [
      ["ما فترات الدفع المتاحة؟", "يمكنك الدفع شهريًا أو كل 3 أشهر أو كل 6 أشهر أو سنويًا، وكلما طالت المدة زاد الخصم."],
      ["هل يمكنني تغيير الباقة لاحقًا؟", "نعم. يمكنك الترقية أو التخفيض في أي وقت، ويسري التغيير من فترة الفوترة القادمة."],
      ["هل توجد تجربة مجانية؟", "يمكنك حجز عرض مجاني ونستعرض لك النظام بحسب حالة عملك."],
      ["ما اللغات المدعومة؟", "تعمل ذخيرة بالعربية والإنجليزية ويمكنك التبديل بينهما في أي وقت."],
      ["كيف أحصل على سعر باقة المؤسسات؟", "تواصل مع فريقنا وأخبرنا بمتطلباتك وسنعد لك عرضًا يناسب عملك."],
    ],
  },
};

const css = `
  .pr{margin-top:-72px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .pr *{box-sizing:border-box}
  .pr p{margin:0;color:${c.muted};font-size:14px;line-height:1.6}

  /* Hero */
  .pr-hero{position:relative;isolation:isolate;overflow:hidden;padding:130px 20px 44px;text-align:center}
  .pr-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:url(/hero/back.png) center/cover no-repeat,${c.cream}}
  .pr[dir=rtl] .pr-hero::before{transform:scaleX(-1)}
  .pr-hero-in{max-width:700px;margin:0 auto}
  .pr-hero-in>*{animation:pr-rise .8s cubic-bezier(.2,.8,.2,1) both}
  .pr-hero-in>h1{animation-delay:.1s}.pr-hero-in>p{animation-delay:.2s}.pr-hero-in>.pr-toggle{animation-delay:.3s}.pr-hero-in>.pr-saveline{animation-delay:.4s}
  .pr-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:13px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 14px 22px rgba(20,45,32,.18)}
  .pr-badge svg{width:15px;height:15px;color:${c.gold}}
  .pr h1{margin:18px 0 12px;color:${c.forestDeep};font-size:clamp(28px,3.4vw,44px);font-weight:750;letter-spacing:-.035em;line-height:1.15}
  .pr h1 em{position:relative;display:inline-block;color:${c.gold};font-style:normal}
  .pr h1 em::after{position:absolute;right:0;bottom:-6px;left:12px;height:7px;border-top:3px solid ${c.gold};border-radius:50%;content:"";transform:rotate(-1deg)}
  .pr[dir=rtl] h1{letter-spacing:0;line-height:1.4}
  .pr-hero p{max-width:520px;margin:0 auto;color:${c.ink};font-size:clamp(14px,1.3vw,16px)}

  /* Billing filters */
  .pr-toggle{position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);width:min(100%,520px);margin:26px auto 0;padding:5px;border:1px solid rgba(201,162,77,.6);border-radius:999px;background:linear-gradient(180deg,#fdf8ec 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.1),0 1px 2px rgba(20,45,32,.05),0 4px 8px rgba(20,45,32,.07)}
  .pr-ind{position:absolute;top:5px;bottom:5px;inset-inline-start:5px;width:calc((100% - 10px) / var(--n));border-radius:999px;background:${c.forest};box-shadow:${e.button};transform:translateX(calc(var(--i) * 100%));transition:transform .5s cubic-bezier(.34,1.3,.64,1)}
  .pr[dir=rtl] .pr-ind{transform:translateX(calc(var(--i) * -100%))}
  .pr-toggle button{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 6px;border:0;border-radius:999px;background:none;color:${c.ink};font:650 13px ${theme.typography.primary};white-space:nowrap;cursor:pointer;transition:color .3s ease}
  .pr-toggle button[aria-pressed=true]{color:${c.white}}
  .pr-toggle button:not([aria-pressed=true]):hover{color:${c.forest}}
  .pr-chip{padding:1px 7px;border-radius:999px;background:${c.mint};color:${c.forestDeep};font-size:10.5px;font-weight:700}
  .pr-saveline{margin-top:14px!important;min-height:22px;color:${c.forestDeep}!important;font-size:13px!important;font-weight:600}

  /* Plans */
  .pr-wrap{width:100%;padding:28px max(20px,calc((100% - 1100px) / 2)) 0;background:${c.cream}}
  .pr-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;align-items:stretch;padding-bottom:48px}
  .pr-grid:not(.in) .pr-card{opacity:0}
  .pr-card{position:relative;display:flex;flex-direction:column;padding:28px 24px;border:1px solid rgba(201,162,77,.6);border-radius:20px;background:linear-gradient(180deg,#fdf8ec 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.1),0 1px 2px rgba(20,45,32,.05),0 4px 8px rgba(20,45,32,.07);transition:transform .4s cubic-bezier(.2,.8,.2,1),box-shadow .4s ease}
  .pr-grid.in .pr-card{animation:pr-rise .8s cubic-bezier(.2,.8,.2,1) var(--d) backwards}
  .pr-card:hover{transform:translateY(-6px);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.14),0 2px 4px rgba(20,45,32,.07),0 8px 14px rgba(20,45,32,.1)}
  .pr-card.pop{background:linear-gradient(180deg,#0a6a50 0%,${c.forest} 45%,${c.forestDeep} 100%);border-color:rgba(216,178,90,.75);color:${c.white};transform:translateY(-10px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 2px 0 rgba(255,255,255,.18),inset 0 -6px 10px -8px rgba(0,0,0,.2),0 2px 4px rgba(20,45,32,.1),0 8px 16px rgba(20,45,32,.16)}
  .pr-card.pop:hover{transform:translateY(-16px)}
  .pr-flag{position:absolute;top:-14px;inset-inline-start:50%;translate:-50% 0;padding:5px 14px;border-radius:999px;background:linear-gradient(180deg,#fff3d3,#f1dba6);color:${c.forestDeep};font-size:11.5px;font-weight:700;white-space:nowrap;box-shadow:0 3px 0 rgba(186,145,61,.5),0 8px 14px rgba(20,45,32,.2)}
  .pr[dir=rtl] .pr-flag{translate:50% 0}
  .pr-card h2{margin:0 0 4px;color:${c.forestDeep};font-size:1.15rem;font-weight:700}
  .pr-card.pop h2{color:${c.white}}
  .pr-card.pop p{color:rgba(255,255,255,.78)}
  .pr-price{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin:18px 0 2px;color:${c.forestDeep}}
  .pr-card.pop .pr-price{color:${c.white}}
  .pr-price b{display:inline-block;font-size:2.2rem;font-weight:750;letter-spacing:-.03em;line-height:1;animation:pr-pop .5s cubic-bezier(.2,.8,.2,1) both}
  .pr-price span{font-size:13px;font-weight:600;opacity:.75}
  .pr-old{font-size:13px;font-weight:600;text-decoration:line-through;opacity:.5;animation:pr-pop .5s both}
  .pr-bill{min-height:20px;font-size:12.5px!important;animation:pr-pop .5s both}
  .pr-list{flex:1;margin:18px 0 22px;padding:18px 0 0;border-top:1px solid ${c.creamDeep};list-style:none;font-size:13.5px;line-height:1.5}
  .pr-card.pop .pr-list{border-top-color:rgba(255,255,255,.18)}
  .pr-list li{display:flex;gap:9px;margin-bottom:9px}
  .pr-grid.in .pr-list li{animation:pr-rise .6s cubic-bezier(.2,.8,.2,1) calc(var(--d) + .3s + var(--k) * .06s) backwards}
  .pr-list svg{flex:none;width:16px;height:16px;margin-top:2px;color:${c.gold}}
  .pr-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 20px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 13px ${theme.typography.primary};text-decoration:none;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}
  .pr-btn:hover{transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .pr-btn:active{transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .pr-btn svg{width:15px;height:15px;transition:transform .2s ease}
  .pr-btn:hover svg{transform:translateX(4px)}
  .pr-card.pop .pr-btn{background:linear-gradient(180deg,#fff3d3,#f1dba6);color:${c.forestDeep}}
  .pr[dir=rtl] .pr-btn svg{transform:scaleX(-1)}
  .pr[dir=rtl] .pr-btn:hover svg{transform:scaleX(-1) translateX(4px)}

  .pr a,.pr button,.pr summary,.pr [role=button]{cursor:pointer}
  .pr button:disabled{cursor:not-allowed}

  /* Scroll reveal */
  .pr-reveal{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform 1s cubic-bezier(.16,1,.3,1)}
  .pr-reveal.in{opacity:1;transform:none}

  /* FAQ */
  .pr-faq{display:grid;grid-template-columns:5fr 6fr;gap:36px;align-items:center;max-width:1100px;margin:32px auto 0;padding:28px;border:1px solid rgba(201,162,77,.6);border-radius:22px;background:linear-gradient(180deg,#fdf8ec 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.1),0 1px 2px rgba(20,45,32,.05),0 4px 8px rgba(20,45,32,.07)}
  .pr-faq-img{position:relative;align-self:stretch;min-height:340px;border-radius:18px;overflow:hidden;background:linear-gradient(160deg,${c.forest},${c.forestDeep});border:1px solid rgba(186,145,61,.55);box-shadow:inset 0 0 0 1px rgba(255,255,255,.25),0 8px 16px rgba(20,45,32,.14);animation:pr-float 7s ease-in-out infinite}
  .pr-faq-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 25%}
  .pr-fallback{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;color:${c.white};text-align:center;font-size:15px;font-weight:600}
  .pr-fallback svg{width:68px;height:68px;color:${c.gold}}
  .pr-faq h2{margin:0 0 6px;color:${c.forestDeep};font-size:1.3rem;border-inline-start:4px solid ${c.gold};padding-inline-start:12px}
  .pr .pr-faq h2{margin:0 0 6px;font-size:1.3rem;font-weight:700;line-height:1.3;letter-spacing:0;text-align:start}
  .pr .pr-faq-sub{margin-bottom:12px!important;text-align:start}
  .pr-q{border-bottom:1px solid ${c.creamDeep}}
  .pr-q:last-child{border-bottom:0}
  .pr-q button{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;padding:14px 0;border:0;background:none;color:${c.forestDeep};font:650 14.5px ${theme.typography.primary};text-align:start;cursor:pointer;transition:color .25s ease}
  .pr-q button:hover{color:${c.green}}
  .pr-q i{display:grid;flex:none;place-items:center;width:28px;height:28px;border-radius:50%;background:${c.creamDeep};color:${c.forest};transition:transform .4s cubic-bezier(.34,1.3,.64,1),background .3s ease,color .3s ease}
  .pr-q i svg{width:15px;height:15px}
  .pr-q.open i{transform:rotate(135deg);background:${c.forest};color:${c.white}}
  .pr-a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.8,.2,1)}
  .pr-q.open .pr-a{grid-template-rows:1fr}
  .pr-a>div{overflow:hidden}
  .pr-a p{padding:0 0 14px;font-size:13.5px;opacity:0;transform:translateY(-6px);transition:opacity .35s ease .1s,transform .35s ease .1s}
  .pr-q.open .pr-a p{opacity:1;transform:none}
  .pr-bottom{height:48px}

  @keyframes pr-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes pr-pop{from{opacity:0;transform:translateY(10px) scale(.96)}}
  @keyframes pr-float{50%{transform:translateY(-8px)}}
  @media(prefers-reduced-motion:reduce){
    .pr *,.pr *::before{animation:none!important;transition:none!important}
    .pr-reveal,.pr-grid:not(.in) .pr-card{opacity:1;transform:none}
  }
  @media(max-width:1000px){
    .pr{margin-top:-84px}
    .pr-hero{padding-top:120px}
    .pr-grid{grid-template-columns:1fr;max-width:440px;margin:0 auto;gap:30px}
    .pr-card.pop,.pr-card.pop:hover{transform:none}
    .pr-faq{grid-template-columns:1fr;gap:24px}
    .pr-faq-img{min-height:260px}
  }
  @media(max-width:520px){
    .pr-chip{display:none}
    .pr-toggle button{font-size:12px;padding:10px 2px}
    .pr-faq{padding:20px}
  }
`;

export default function PricesPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const gridRef = useReveal<HTMLDivElement>();
  const faqRef = useReveal<HTMLElement>();

  const period = periods[idx];
  const label = t.labels[idx];

  const monthly = (p: Plan) => (p.price === null ? null : Math.round(p.price * (1 - period.off)));

  return (
    <>
      <main className="pr" dir={lang === "ar" ? "rtl" : "ltr"}>
        <style dangerouslySetInnerHTML={{ __html: css }} />

        <header className="pr-hero">
          <div className="pr-hero-in">
            <span className="pr-badge"><Sparkles strokeWidth={2.4} aria-hidden="true" /> {t.badge}</span>
            <h1>{t.title} <em>{t.highlight}</em> {t.tail}</h1>
            <p>{t.sub}</p>

            <div className="pr-toggle" role="group" aria-label="Billing period" style={{ "--i": idx, "--n": periods.length } as CSSProperties}>
              <span className="pr-ind" aria-hidden="true" />
              {periods.map((p, i) => (
                <button key={p.id} type="button" aria-pressed={idx === i} onClick={() => setIdx(i)}>
                  {t.labels[i]}
                  {p.off > 0 && <span className="pr-chip">-{Math.round(p.off * 100)}%</span>}
                </button>
              ))}
            </div>
            <p className="pr-saveline" key={period.id} aria-live="polite">{t.saveLine(Math.round(period.off * 100), label)}</p>
          </div>
        </header>

        <div className="pr-wrap">
          <div ref={gridRef} className="pr-grid">
            {t.plans.map((plan, i) => {
              const price = monthly(plan);
              const pop = plan.id === POPULAR;
              return (
                <article key={plan.id} className={`pr-card${pop ? " pop" : ""}`} style={{ "--d": `${i * 0.12}s` } as CSSProperties}>
                  {pop && <span className="pr-flag">{t.popular}</span>}
                  <h2>{plan.name}</h2>
                  <p>{plan.desc}</p>

                  <div className="pr-price">
                    {price === null ? (
                      <b>{t.custom}</b>
                    ) : (
                      <>
                        <b key={`${plan.id}-${period.id}`}>{price}</b>
                        <span>{t.currency} {t.per}</span>
                        {period.off > 0 && <span className="pr-old" key={`o-${period.id}`}>{plan.price}</span>}
                      </>
                    )}
                  </div>
                  <p className="pr-bill" key={`b-${period.id}`}>{price === null ? "" : t.bill(price * period.months, period.months)}</p>

                  <ul className="pr-list">
                    {plan.features.map((f, k) => (
                      <li key={f} style={{ "--k": k } as CSSProperties}><Check strokeWidth={2.6} />{f}</li>
                    ))}
                  </ul>

                  <Link className="pr-btn" href="/contact">
                    {price === null ? t.sales : t.start} <ArrowRight />
                  </Link>
                </article>
              );
            })}
          </div>

          <section ref={faqRef} className="pr-faq pr-reveal" aria-label={t.faqTitle}>
            <div className="pr-faq-img">
              {!imgFailed && <img src={FAQ_IMG} alt="Zakhira support team member" loading="lazy" onError={() => setImgFailed(true)} />}
              {imgFailed && (
                <div className="pr-fallback">
                  <HelpCircle strokeWidth={1.6} aria-hidden="true" />
                  <span>{t.imgFallback}</span>
                </div>
              )}
            </div>

            <div>
              <h2>{t.faqTitle}</h2>
              <p className="pr-faq-sub">{t.faqSub}</p>
              {t.faqs.map(([q, a], i) => (
                <div key={q} className={`pr-q${open === i ? " open" : ""}`}>
                  <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span>{q}</span>
                    <i><Plus strokeWidth={2.4} /></i>
                  </button>
                  <div className="pr-a"><div><p>{a}</p></div></div>
                </div>
              ))}
            </div>
          </section>

          <div className="pr-bottom" />
        </div>
      </main>
      <CtaSection />
    </>
  );
}