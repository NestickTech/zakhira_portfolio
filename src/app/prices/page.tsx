"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ElementType, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, HelpCircle, Plus, Sparkles } from "lucide-react";
import CtaSection from "../components/CtaSection";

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

// Element screen par aate hi ek baar "shown" ho jata hai
function useShown<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown] as const;
}

// Tailwind-only reveal: opacity + transform transition, delay in ms.
// `from` = starting offset (full class names, e.g. "translate-y-[26px]").
// Do not put hover transforms on the same element, put them on a child.
function Reveal({
  as: Tag = "div",
  delay = 0,
  from = "translate-y-[26px]",
  duration = "duration-[800ms]",
  className = "",
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  from?: string;
  duration?: string;
  className?: string;
  children?: ReactNode;
  [k: string]: unknown;
}) {
  const [ref, shown] = useShown<HTMLElement>();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all ${duration} ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
        shown ? "translate-y-0 scale-100 opacity-100" : `opacity-0 ${from}`
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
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

// Shared strings (Tailwind needs full class names)
const cardShadow =
  "shadow-[inset_0_2px_0_#fffaf0,inset_0_-5px_8px_-7px_rgba(186,145,61,.1),0_1px_2px_rgba(20,45,32,.05),0_4px_8px_rgba(20,45,32,.07)]";
const cardHoverShadow =
  "hover:shadow-[inset_0_2px_0_#fffaf0,inset_0_-5px_8px_-7px_rgba(186,145,61,.14),0_2px_4px_rgba(20,45,32,.07),0_8px_14px_rgba(20,45,32,.1)]";
const btnShadow = "shadow-[0_5px_0_#0a3d2b,0_10px_16px_rgba(20,45,32,.25)]";
const btnInteract =
  "hover:-translate-y-0.5 hover:shadow-[0_7px_0_#0a3d2b,0_14px_20px_rgba(20,45,32,.3)] active:translate-y-0.5 active:shadow-[0_1px_0_#0a3d2b,0_3px_6px_rgba(20,45,32,.2)]";

export default function PricesPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const rtl = lang === "ar";
  const [idx, setIdx] = useState(0);
  const [open, setOpen] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const period = periods[idx];
  const label = t.labels[idx];

  const monthly = (p: Plan) => (p.price === null ? null : Math.round(p.price * (1 - period.off)));

  return (
    <>
      <main
        dir={rtl ? "rtl" : "ltr"}
        className="-mt-[72px] bg-[#fdf8ef] text-[#1a2b22] max-[1000px]:-mt-[84px]"
      >
        {/* ===== Hero =====
            Same box as the Features hero: pt-[132px] (72px navbar overlap + 60px gap), pb-11,
            and the same minimum height (132 + the 320-420px orbit stage + 44). */}
        <header className="relative isolate flex min-h-[calc(176px+clamp(320px,30vw,420px))] items-center justify-center overflow-hidden px-5 pt-[132px] pb-11 text-center max-[1000px]:min-h-0 max-[1000px]:pt-36">
          {/* background image (mirrored in RTL) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[#fdf8ef] bg-[url('/hero/back.png')] bg-cover bg-center bg-no-repeat rtl:-scale-x-100"
          />

          <div className="w-full max-w-[700px]">
            <Reveal
              as="span"
              className="inline-flex items-center gap-2 rounded-full border border-white bg-gradient-to-b from-white to-[#f6f6f4] px-4 py-2 text-[13px] font-bold text-[#0b3d2e] shadow-[inset_0_2px_0_#fff,inset_0_-2px_3px_rgba(20,45,32,.08),0_3px_0_#e4e1d8,0_6px_0_rgba(186,145,61,.28),0_14px_22px_rgba(20,45,32,.18)]"
            >
              <Sparkles className="size-[15px] text-[#ba913d]" strokeWidth={2.4} aria-hidden="true" /> {t.badge}
            </Reveal>

            <Reveal
              as="h1"
              delay={100}
              className="mt-[18px] mb-3 text-[clamp(28px,3.4vw,44px)] leading-[1.15] font-bold tracking-[-0.035em] text-[#0b3d2e] rtl:leading-[1.4] rtl:tracking-normal"
            >
              {t.title}{" "}
              <em className="relative inline-block text-[#ba913d] not-italic after:absolute after:right-0 after:-bottom-1.5 after:left-3 after:h-[7px] after:-rotate-1 after:rounded-[50%] after:border-t-[3px] after:border-[#ba913d] after:content-['']">
                {t.highlight}
              </em>{" "}
              {t.tail}
            </Reveal>

            <Reveal as="p" delay={200} className="mx-auto max-w-[520px] text-[clamp(14px,1.3vw,16px)] leading-[1.6] text-[#1a2b22]">
              {t.sub}
            </Reveal>

            {/* Billing filters */}
            <Reveal
              delay={300}
              role="group"
              aria-label="Billing period"
              className="relative mx-auto mt-[26px] grid w-[min(100%,520px)] grid-cols-4 rounded-full border border-[#c9a24d]/60 bg-gradient-to-b from-[#fdf8ec] to-[#fcf6e8] p-[5px] shadow-[inset_0_2px_0_#fffaf0,inset_0_-5px_8px_-7px_rgba(186,145,61,.1),0_1px_2px_rgba(20,45,32,.05),0_4px_8px_rgba(20,45,32,.07)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-[5px] start-[5px] w-[calc((100%-10px)/4)] rounded-full bg-[#0f5a40] shadow-[0_3px_0_#0a3d2b,0_6px_10px_rgba(20,45,32,.25)] transition-transform duration-500 ease-[cubic-bezier(.34,1.3,.64,1)]"
                style={{ transform: `translateX(${idx * 100 * (rtl ? -1 : 1)}%)` }}
              />
              {periods.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={idx === i}
                  onClick={() => setIdx(i)}
                  className={`relative z-[1] inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-1.5 py-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 max-[520px]:px-0.5 max-[520px]:text-xs ${
                    idx === i ? "text-white" : "text-[#1a2b22] hover:text-[#0f5a40]"
                  }`}
                >
                  {t.labels[i]}
                  {p.off > 0 && (
                    <span className="rounded-full bg-[#d4ebdd] px-[7px] py-px text-[10.5px] font-bold text-[#0b3d2e] max-[520px]:hidden">
                      -{Math.round(p.off * 100)}%
                    </span>
                  )}
                </button>
              ))}
            </Reveal>

            <Reveal as="p" delay={400} aria-live="polite" className="mt-3.5 min-h-[22px] text-[13px] font-semibold text-[#0b3d2e]">
              {t.saveLine(Math.round(period.off * 100), label)}
            </Reveal>
          </div>
        </header>

        {/* ===== Plans + FAQ ===== */}
        <div className="w-full bg-[#fdf8ef] px-[max(20px,calc((100%_-_1100px)_/_2))] pt-7">
          <div className="grid grid-cols-3 items-stretch gap-[22px] pb-12 max-[1000px]:mx-auto max-[1000px]:max-w-[440px] max-[1000px]:grid-cols-1 max-[1000px]:gap-[30px]">
            {t.plans.map((plan, i) => {
              const price = monthly(plan);
              const pop = plan.id === POPULAR;
              return (
                // wrapper = reveal, article = hover lift (kept apart so their transitions don't clash)
                <Reveal key={plan.id} delay={i * 120} className="h-full">
                  <article
                    className={`relative flex h-full flex-col rounded-[20px] border px-6 py-7 transition-[transform,box-shadow] duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
                      pop
                        ? "border-[#d8b25a]/75 bg-gradient-to-b from-[#0a6a50] via-[#0f5a40] via-[45%] to-[#0b3d2e] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.1),inset_0_2px_0_rgba(255,255,255,.18),inset_0_-6px_10px_-8px_rgba(0,0,0,.2),0_2px_4px_rgba(20,45,32,.1),0_8px_16px_rgba(20,45,32,.16)] min-[1001px]:-translate-y-2.5 min-[1001px]:hover:-translate-y-4"
                        : `border-[#c9a24d]/60 bg-gradient-to-b from-[#fdf8ec] to-[#fcf6e8] hover:-translate-y-1.5 ${cardShadow} ${cardHoverShadow}`
                    }`}
                  >
                    {pop && (
                      <span className="absolute -top-3.5 start-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#fff3d3] to-[#f1dba6] px-3.5 py-[5px] text-[11.5px] font-bold whitespace-nowrap text-[#0b3d2e] shadow-[0_3px_0_rgba(186,145,61,.5),0_8px_14px_rgba(20,45,32,.2)] rtl:translate-x-1/2">
                        {t.popular}
                      </span>
                    )}

                    <h2 className={`mb-1 text-[1.15rem] font-bold ${pop ? "text-white" : "text-[#0b3d2e]"}`}>{plan.name}</h2>
                    <p className={`text-sm leading-[1.6] ${pop ? "text-white/80" : "text-[#5b6b62]"}`}>{plan.desc}</p>

                    <div className={`mt-[18px] mb-0.5 flex flex-wrap items-baseline gap-1.5 ${pop ? "text-white" : "text-[#0b3d2e]"}`}>
                      {price === null ? (
                        <b className="inline-block text-[2.2rem] leading-none font-bold tracking-[-0.03em]">{t.custom}</b>
                      ) : (
                        <>
                          {/* key = remount on period change, so the number pops in again */}
                          <Reveal
                            as="b"
                            key={`${plan.id}-${period.id}`}
                            from="translate-y-2.5 scale-95"
                            duration="duration-500"
                            className="inline-block text-[2.2rem] leading-none font-bold tracking-[-0.03em]"
                          >
                            {price}
                          </Reveal>
                          <span className="text-[13px] font-semibold opacity-75">{t.currency} {t.per}</span>
                          {period.off > 0 && (
                            <Reveal
                              as="span"
                              key={`o-${period.id}`}
                              from="translate-y-2.5 scale-95"
                              duration="duration-500"
                              className="text-[13px] font-semibold line-through !opacity-50"
                            >
                              {plan.price}
                            </Reveal>
                          )}
                        </>
                      )}
                    </div>
                    <Reveal
                      as="p"
                      key={`b-${period.id}`}
                      from="translate-y-2.5 scale-95"
                      duration="duration-500"
                      className={`min-h-5 text-[12.5px] leading-[1.6] ${pop ? "text-white/80" : "text-[#5b6b62]"}`}
                    >
                      {price === null ? "" : t.bill(price * period.months, period.months)}
                    </Reveal>

                    <ul className={`mt-[18px] mb-[22px] flex-1 list-none border-t pt-[18px] text-[13.5px] leading-normal ${pop ? "border-white/20" : "border-[#f3ead8]"}`}>
                      {plan.features.map((f, k) => (
                        <Reveal as="li" key={f} delay={i * 120 + 300 + k * 60} duration="duration-[600ms]" className="mb-[9px] flex gap-[9px]">
                          <Check className="mt-0.5 size-4 flex-none text-[#ba913d]" strokeWidth={2.6} />
                          {f}
                        </Reveal>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-[11px] text-[13px] font-bold no-underline transition-all duration-200 ${btnShadow} ${btnInteract} ${
                        pop ? "bg-gradient-to-b from-[#fff3d3] to-[#f1dba6] text-[#0b3d2e]" : "bg-[#0f5a40] text-white"
                      }`}
                    >
                      {price === null ? t.sales : t.start}
                      <ArrowRight className="size-[15px] transition-transform duration-200 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* ===== FAQ ===== */}
          <Reveal
            as="section"
            from="translate-y-[34px]"
            duration="duration-[900ms]"
            aria-label={t.faqTitle}
            className={`mx-auto mt-8 grid max-w-[1100px] grid-cols-[5fr_6fr] items-center gap-9 rounded-[22px] border border-[#c9a24d]/60 bg-gradient-to-b from-[#fdf8ec] to-[#fcf6e8] p-7 max-[1000px]:grid-cols-1 max-[1000px]:gap-6 max-[520px]:p-5 ${cardShadow}`}
          >
            <div className="relative min-h-[340px] self-stretch overflow-hidden rounded-[18px] border border-[#ba913d]/55 bg-gradient-to-br from-[#0f5a40] to-[#0b3d2e] shadow-[inset_0_0_0_1px_rgba(255,255,255,.25),0_8px_16px_rgba(20,45,32,.14)] max-[1000px]:min-h-[260px]">
              {!imgFailed && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={FAQ_IMG}
                  alt="Zakhira support team member"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="absolute inset-0 size-full object-cover object-[center_25%]"
                />
              )}
              {imgFailed && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 p-6 text-center text-[15px] font-semibold text-white">
                  <HelpCircle className="size-[68px] text-[#ba913d]" strokeWidth={1.6} aria-hidden="true" />
                  <span>{t.imgFallback}</span>
                </div>
              )}
            </div>

            <div>
              <h2 className="mb-1.5 border-s-4 border-[#ba913d] ps-3 text-start text-[1.3rem] leading-[1.3] font-bold text-[#0b3d2e]">
                {t.faqTitle}
              </h2>
              <p className="mb-3 text-start text-sm leading-[1.6] text-[#5b6b62]">{t.faqSub}</p>

              {t.faqs.map(([q, a], i) => {
                const isOpen = open === i;
                return (
                  <div key={q} className="border-b border-[#f3ead8] last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3.5 py-3.5 text-start text-[14.5px] font-semibold text-[#0b3d2e] transition-colors duration-[250ms] hover:text-[#1f6b45]"
                    >
                      <span>{q}</span>
                      <i
                        className={`grid size-7 flex-none place-items-center rounded-full transition-all duration-[400ms] ease-[cubic-bezier(.34,1.3,.64,1)] ${
                          isOpen ? "rotate-[135deg] bg-[#0f5a40] text-white" : "bg-[#f3ead8] text-[#0f5a40]"
                        }`}
                      >
                        <Plus className="size-[15px]" strokeWidth={2.4} />
                      </i>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)] ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p
                          className={`pb-3.5 text-[13.5px] leading-[1.6] text-[#5b6b62] transition-all delay-100 duration-[350ms] ${
                            isOpen ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0"
                          }`}
                        >
                          {a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div className="h-12" />
        </div>
      </main>
      <CtaSection />
    </>
  );
}