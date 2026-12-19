"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, Clock, HelpCircle, Mail, MapPin, Phone, Sparkles } from "lucide-react";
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

// Form ka data jahan bhejna hai (apni API ya form service ka URL)
const FORM_URL = "";

// Side image: public/contact/c3.png (na mile to fallback card dikhega)
const SIDE_IMG = "/contact/c3.png";

const infoIcons = [Mail, Phone, MapPin, Clock];

const text = {
  en: {
    badge: "We would love to hear from you", title: "Get in", highlight: "touch", tail: "with Zakhira",
    sub: "Tell us what you need and our team will get back to you with the right plan and a demo.",
    info: [
      { label: "Email us", value: "info@zakhira.com", hint: "We reply within one business day.", href: "mailto:info@zakhira.com", ltr: true },
      { label: "Call us", value: "+966 11 123 4567", hint: "Talk to our sales team.", href: "tel:+966111234567", ltr: true },
      { label: "Visit us", value: "Riyadh, Saudi Arabia", hint: "By appointment only.", href: "", ltr: false },
      { label: "Working hours", value: "Sun to Thu", hint: "9:00 AM to 6:00 PM", href: "", ltr: false },
    ],
    formTitle: "Send us a message", formSub: "Fill in the form and tell us what you need.",
    fields: ["Full name", "Business name", "Phone number", "Email", "Module of interest", "Your requirements"],
    choose: "Choose a module",
    interests: ["Sales & Invoicing", "Inventory Management", "Purchasing & Vendors", "Accounting & Finance", "Reports", "HR & Employees", "Not sure yet"],
    send: "Send request", sending: "Sending...", sent: "Thank you. Your request has been sent.", error: "Could not send. Please try again.", offline: "This form is not connected yet.",
    nextTitle: "What happens next", nextSub: "A simple path from your message to a working system.",
    steps: ["We review your request", "We call you to understand your business", "We book a demo built around your needs"],
    imgFallback: "Questions? We are here to help.",
  },
  ar: {
    badge: "يسعدنا سماعك", title: "تواصل", highlight: "معنا", tail: "في ذخيرة",
    sub: "أخبرنا بما تحتاج وسيعود إليك فريقنا بالباقة المناسبة وعرض توضيحي.",
    info: [
      { label: "راسلنا", value: "info@zakhira.com", hint: "نرد خلال يوم عمل واحد.", href: "mailto:info@zakhira.com", ltr: true },
      { label: "اتصل بنا", value: "+966 11 123 4567", hint: "تحدث مع فريق المبيعات.", href: "tel:+966111234567", ltr: true },
      { label: "زرنا", value: "الرياض، المملكة العربية السعودية", hint: "بموعد مسبق فقط.", href: "", ltr: false },
      { label: "ساعات العمل", value: "من الأحد إلى الخميس", hint: "9:00 صباحًا إلى 6:00 مساءً", href: "", ltr: false },
    ],
    formTitle: "أرسل لنا رسالة", formSub: "املأ النموذج وأخبرنا بما تحتاج.",
    fields: ["الاسم الكامل", "اسم النشاط", "رقم الهاتف", "البريد الإلكتروني", "الوحدة المهتم بها", "متطلباتك"],
    choose: "اختر وحدة",
    interests: ["المبيعات والفواتير", "إدارة المخزون", "المشتريات والموردون", "المحاسبة والمالية", "التقارير", "الموارد البشرية", "لست متأكدًا بعد"],
    send: "إرسال الطلب", sending: "جارٍ الإرسال...", sent: "شكرًا. تم إرسال طلبك.", error: "تعذّر الإرسال. حاول مرة أخرى.", offline: "النموذج غير متصل بعد.",
    nextTitle: "ماذا يحدث بعد ذلك", nextSub: "طريق بسيط من رسالتك إلى نظام يعمل.",
    steps: ["نراجع طلبك", "نتصل بك لنفهم نشاطك", "نحجز عرضًا مبنيًا على احتياجاتك"],
    imgFallback: "لديك أسئلة؟ نحن هنا للمساعدة.",
  },
};

const css = `
  .ct{margin-top:-72px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .ct *{box-sizing:border-box}
  .ct p{margin:0;color:${c.muted};font-size:14px;line-height:1.6}
  .ct a,.ct button,.ct select,.ct [role=button]{cursor:pointer}
  .ct button:disabled{cursor:not-allowed}

  /* Hero (80% window height) */
  .ct-hero{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:center;min-height:80vh;min-height:80svh;padding:130px 20px 60px;text-align:center}
  .ct-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:url(/hero/back.png) center/cover no-repeat,${c.cream}}
  .ct[dir=rtl] .ct-hero::before{transform:scaleX(-1)}
  .ct-hero-in{width:100%;max-width:700px;margin:0 auto}
  .ct-hero-in>*{animation:ct-rise .8s cubic-bezier(.2,.8,.2,1) both}
  .ct-hero-in>h1{animation-delay:.1s}.ct-hero-in>p{animation-delay:.2s}
  .ct-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:13px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 14px 22px rgba(20,45,32,.18)}
  .ct-badge svg{width:15px;height:15px;color:${c.gold}}
  .ct h1{margin:18px 0 12px;color:${c.forestDeep};font-size:clamp(28px,3.4vw,44px);font-weight:750;letter-spacing:-.035em;line-height:1.15}
  .ct h1 em{position:relative;display:inline-block;color:${c.gold};font-style:normal}
  .ct h1 em::after{position:absolute;right:0;bottom:-6px;left:12px;height:7px;border-top:3px solid ${c.gold};border-radius:50%;content:"";transform:rotate(-1deg)}
  .ct[dir=rtl] h1{letter-spacing:0;line-height:1.4}
  .ct-hero p{max-width:520px;margin:0 auto;color:${c.ink};font-size:clamp(14px,1.3vw,16px)}

  /* Shared 3D card look (same as pricing cards) */
  .ct-card{border:1px solid rgba(201,162,77,.6);border-radius:20px;background:linear-gradient(180deg,#fdf8ec 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.1),0 1px 2px rgba(20,45,32,.05),0 4px 8px rgba(20,45,32,.07)}

  /* Layout */
  .ct-wrap{width:100%;padding:28px max(20px,calc((100% - 1100px) / 2)) 0;background:${c.cream}}
  .ct-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;align-items:stretch}
  .ct-grid:not(.in) .ct-info{opacity:0}
  /* Flip cards: front = icon + label, back = data */
  .ct-info{position:relative;height:170px;perspective:1000px;outline:0}
  .ct-grid.in .ct-info{animation:ct-rise .8s cubic-bezier(.2,.8,.2,1) var(--d) backwards}
  .ct-flip{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.2,.8,.2,1)}
  .ct-info:hover .ct-flip,.ct-info:focus .ct-flip,.ct-info:focus-within .ct-flip{transform:rotateY(180deg)}
  .ct-face{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:16px;text-align:center;text-decoration:none;color:inherit;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .ct-back{transform:rotateY(180deg)}
  .ct-ico{display:grid;place-items:center;width:48px;height:48px;margin-bottom:4px;border-radius:50%;background:linear-gradient(180deg,#0a6a50 0%,${c.forest} 100%);color:${c.white};box-shadow:inset 0 2px 0 rgba(255,255,255,.2),0 3px 6px rgba(20,45,32,.2)}
  .ct-ico svg{width:21px;height:21px}
  .ct-info h2{margin:0;color:${c.forestDeep};font-size:1rem;font-weight:700}
  .ct-info b{color:${c.forestDeep};font-size:15px;font-weight:700;line-height:1.5;overflow-wrap:anywhere}
  .ct-info p{font-size:12.5px}

  .ct-main{display:grid;grid-template-columns:7fr 5fr;gap:22px;align-items:stretch;margin-top:26px;padding-bottom:56px}

  /* Scroll reveal */
  .ct-reveal{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform 1s cubic-bezier(.16,1,.3,1)}
  .ct-reveal.in{opacity:1;transform:none}

  /* Form */
  .ct-form-card{padding:28px}
  .ct h3{margin:0 0 6px;color:${c.forestDeep};font-size:1.3rem;font-weight:700;line-height:1.3;border-inline-start:4px solid ${c.gold};padding-inline-start:12px}
  .ct-form-sub{margin-bottom:18px!important}
  .ct-form{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .ct-field{display:grid;gap:6px;color:${c.forestDeep};font-size:13px;font-weight:700}
  .ct-field.full,.ct-form>.ct-btn,.ct-form>.ct-status{grid-column:1/-1}
  .ct-field input,.ct-field select,.ct-field textarea{width:100%;padding:11px 13px;border:1px solid rgba(201,162,77,.5);border-radius:12px;background:${c.white};color:${c.ink};font:500 14px ${theme.typography.primary};transition:border-color .25s ease,box-shadow .25s ease}
  .ct-field textarea{resize:vertical;min-height:110px}
  .ct-field input:focus,.ct-field select:focus,.ct-field textarea:focus{outline:0;border-color:${c.forest};box-shadow:0 0 0 3px rgba(4,59,45,.12)}
  .ct-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 22px;border:0;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 13px ${theme.typography.primary};transition:transform .2s ease,box-shadow .2s ease}
  .ct-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .ct-btn:active:not(:disabled){transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .ct-btn svg{width:15px;height:15px;transition:transform .2s ease}
  .ct-btn:hover:not(:disabled) svg{transform:translateX(4px)}
  .ct[dir=rtl] .ct-btn svg{transform:scaleX(-1)}
  .ct[dir=rtl] .ct-btn:hover:not(:disabled) svg{transform:scaleX(-1) translateX(4px)}
  .ct-status{min-height:20px;font-size:13px!important;font-weight:600;animation:ct-pop .4s both}
  .ct-status.ok{color:${c.green}!important}
  .ct-status.bad{color:#b3261e!important}

  /* Side card */
  .ct-side{display:flex;flex-direction:column;gap:20px;padding:20px 20px 24px}
  .ct-img{position:relative;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,${c.forest},${c.forestDeep});border:1px solid rgba(201,162,77,.6);box-shadow:0 8px 16px rgba(20,45,32,.14)}
  .ct-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 25%}
  .ct-fallback{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;color:${c.white};text-align:center;font-size:14px;font-weight:600}
  .ct-fallback svg{width:56px;height:56px;color:${c.gold}}
  .ct-steps{margin:14px 0 0;padding:0;list-style:none;counter-reset:s}
  .ct-steps li{position:relative;display:flex;align-items:center;gap:12px;padding:10px 0;color:${c.ink};font-size:13.5px;font-weight:600;counter-increment:s}
  .ct-steps li+li{border-top:1px solid rgba(201,162,77,.3)}
  .ct-steps li::before{content:counter(s);display:grid;flex:none;place-items:center;width:28px;height:28px;border-radius:50%;background:${c.forest};color:${c.white};font-size:12.5px;font-weight:700;box-shadow:inset 0 2px 0 rgba(255,255,255,.2)}

  @keyframes ct-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes ct-pop{from{opacity:0;transform:translateY(8px)}}
  @media(prefers-reduced-motion:reduce){
    .ct *,.ct *::before{animation:none!important;transition:none!important}
    .ct-reveal,.ct-grid:not(.in) .ct-info{opacity:1;transform:none}
  }
  @media(max-width:1000px){
    .ct{margin-top:-84px}
    .ct-hero{padding-top:128px}
    .ct-grid{grid-template-columns:1fr 1fr}
    .ct-main{grid-template-columns:1fr}
  }
  @media(max-width:520px){
    .ct-grid{grid-template-columns:1fr}
    .ct-form{grid-template-columns:1fr}
    .ct-form-card{padding:20px}
  }
`;

export default function ContactPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const [status, setStatus] = useState<"" | "sending" | "sent" | "error" | "offline">("");
  const [imgFailed, setImgFailed] = useState(false);
  const gridRef = useReveal<HTMLDivElement>();
  const mainRef = useReveal<HTMLDivElement>();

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

  const names = ["name", "business", "phone", "email", "interest", "message"] as const;

  return (
    <main className="ct" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="ct-hero">
        <div className="ct-hero-in">
          <span className="ct-badge relative -top-6"><Sparkles strokeWidth={2.4} aria-hidden="true" /> {t.badge}</span>
          <h1 className="relative -top-6">{t.title} <em>{t.highlight}</em> {t.tail}</h1>
          <p className="relative -top-4">{t.sub}</p>
        </div>
      </header>

      <div className="ct-wrap">
        <div ref={gridRef} className="ct-grid">
          {t.info.map((item, i) => {
            const Icon = infoIcons[i];
            const style = { "--d": `${i * 0.1}s` } as CSSProperties;
            const back = (
              <>
                <b dir={item.ltr ? "ltr" : undefined}>{item.value}</b>
                <p>{item.hint}</p>
              </>
            );
            return (
              <div key={item.label} className="ct-info" tabIndex={0} style={style}>
                <div className="ct-flip">
                  <div className="ct-face ct-front ct-card">
                    <span className="ct-ico"><Icon strokeWidth={2.2} aria-hidden="true" /></span>
                    <h2>{item.label}</h2>
                  </div>
                  {item.href ? (
                    <a className="ct-face ct-back ct-card" href={item.href}>{back}</a>
                  ) : (
                    <div className="ct-face ct-back ct-card">{back}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div ref={mainRef} className="ct-main ct-reveal">
          <section className="ct-form-card ct-card" aria-label={t.formTitle}>
            <h3>{t.formTitle}</h3>
            <p className="ct-form-sub">{t.formSub}</p>

            <form className="ct-form" onSubmit={send}>
              {names.map((name, i) => {
                const full = name === "message";
                return (
                  <label key={name} className={`ct-field${full ? " full" : ""}`}>
                    {t.fields[i]}
                    {name === "message" ? (
                      <textarea name={name} rows={4} />
                    ) : name === "interest" ? (
                      <select name={name} defaultValue="">
                        <option value="" disabled>{t.choose}</option>
                        {t.interests.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input
                        name={name}
                        type={name === "email" ? "email" : name === "phone" ? "tel" : "text"}
                        required={name !== "business"}
                      />
                    )}
                  </label>
                );
              })}
              <button className="ct-btn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? t.sending : t.send} <ArrowRight />
              </button>
              <p
                className={`ct-status${status === "sent" ? " ok" : status === "error" || status === "offline" ? " bad" : ""}`}
                role="status"
                key={status}
              >
                {status && status !== "sending" ? t[status] : ""}
              </p>
            </form>
          </section>

          <aside className="ct-side ct-card" aria-label={t.nextTitle}>
            <div className="ct-img">
              {!imgFailed && <img src={SIDE_IMG} alt="" loading="lazy" onError={() => setImgFailed(true)} />}
              {imgFailed && (
                <div className="ct-fallback">
                  <HelpCircle strokeWidth={1.6} aria-hidden="true" />
                  <span>{t.imgFallback}</span>
                </div>
              )}
            </div>
            <div>
              <h3>{t.nextTitle}</h3>
              <p>{t.nextSub}</p>
              <ol className="ct-steps">
                {t.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
