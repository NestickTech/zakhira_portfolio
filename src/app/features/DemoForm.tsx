"use client";
/* eslint-disable react-hooks/set-state-in-effect */

import { useEffect, useState, type FormEvent } from "react";
import { Check, Clock, Send, ShieldCheck } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;

type Lang = "en" | "ar";

// ---- Apni sizes yahan se badlein ----
const FORM_WIDTH = "80%";        // form ki width (window ka 80%)
const FORM_PADDING = "26px";     // card ke andar padding
const FIELD_HEIGHT = "44px";     // har input / select ki height
const FIELD_GAP = "14px";        // fields ke beech gap
const TEXTAREA_HEIGHT = "100px"; // message box ki height
const SECTION_PAD_TOP = "70px";  // section ke upar ka gap (baaki sections jaisa)
const SECTION_PAD_BOTTOM = "40px"; // section ke neeche ka gap

// Backend ka URL (POST, JSON). Khali hai to sirf success message dikhta hai.
const DEMO_ENDPOINT = "";

const text = {
  en: {
    pill: "Book a Demo",
    title: "Book Your", gold: "Free Demo",
    desc: "Fill in your details and we will get back to you.",
    name: "Full name", namePh: "e.g. Ahmed Al-Harbi",
    business: "Business name", businessPh: "e.g. Al-Noor Trading",
    email: "Email", emailPh: "you@company.com",
    phone: "Phone / WhatsApp", phonePh: "+966 5X XXX XXXX",
    city: "City", cityPh: "e.g. Riyadh",
    type: "Business type", typePh: "Select type",
    types: ["Retail / Shop", "Wholesale", "Restaurant / Cafe", "Services", "Other"],
    branches: "Number of branches", branchesPh: "Select",
    branchOpts: ["1", "2 - 5", "6 - 20", "20+"],
    date: "Preferred date",
    time: "Preferred time", timePh: "Select time",
    times: ["Morning (9 - 12)", "Afternoon (12 - 4)", "Evening (4 - 8)"],
    msg: "Anything we should know?", msgPh: "Tell us what you want to see in the demo (optional)",
    submit: "Book my demo", sending: "Sending...",
    privacy: "Your details stay private and are only used to arrange your demo.",
    okTitle: "Demo request received",
    okDesc: "Thank you! Our team will contact you shortly to confirm your demo.",
    again: "Send another request",
    error: "Something went wrong. Please try again.",
  },
  ar: {
    pill: "احجز عرضاً تجريبياً",
    title: "احجز", gold: "عرضك المجاني",
    desc: "املأ بياناتك وسنتواصل معك.",
    name: "الاسم الكامل", namePh: "مثال: أحمد الحربي",
    business: "اسم النشاط التجاري", businessPh: "مثال: مؤسسة النور",
    email: "البريد الإلكتروني", emailPh: "you@company.com",
    phone: "الجوال / واتساب", phonePh: "+966 5X XXX XXXX",
    city: "المدينة", cityPh: "مثال: الرياض",
    type: "نوع النشاط", typePh: "اختر النوع",
    types: ["تجزئة / متجر", "جملة", "مطعم / مقهى", "خدمات", "أخرى"],
    branches: "عدد الفروع", branchesPh: "اختر",
    branchOpts: ["1", "2 - 5", "6 - 20", "أكثر من 20"],
    date: "التاريخ المفضل",
    time: "الوقت المفضل", timePh: "اختر الوقت",
    times: ["صباحاً (9 - 12)", "ظهراً (12 - 4)", "مساءً (4 - 8)"],
    msg: "هل هناك ما تود إخبارنا به؟", msgPh: "أخبرنا بما تريد رؤيته في العرض (اختياري)",
    submit: "احجز عرضي", sending: "جارٍ الإرسال...",
    privacy: "بياناتك سرية وتُستخدم فقط لترتيب العرض التجريبي.",
    okTitle: "تم استلام طلب العرض",
    okDesc: "شكراً لك! سيتواصل معك فريقنا قريباً لتأكيد الموعد.",
    again: "إرسال طلب آخر",
    error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
  },
};

const chevron = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${color}' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>`
  )}")`;

const css = `
  .dm{--w:${FORM_WIDTH};--pad:${FORM_PADDING};--fh:${FIELD_HEIGHT};--gap:${FIELD_GAP};--ta:${TEXTAREA_HEIGHT};
    width:100%;padding:${SECTION_PAD_TOP} 0 ${SECTION_PAD_BOTTOM};background:${c.cream};color:${c.ink};font-family:${theme.typography.primary};overflow-x:clip}
  .dm *{box-sizing:border-box}
  .dm-wrap{width:var(--w);margin:0 auto}

  /* Form card */
  .dm-card{width:100%;padding:var(--pad);border-radius:22px;border:1px solid rgba(201,162,77,.45);background:linear-gradient(180deg,#fffdf6 0%,#fbf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,0 2px 4px rgba(20,45,32,.05),0 24px 48px rgba(20,45,32,.14)}
  .dm-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--gap)}
  .dm-f{display:grid;gap:5px;min-width:0}
  .dm-f.full{grid-column:1/-1}
  .dm-f label{color:${c.forestDeep};font-size:12px;font-weight:700}
  .dm-f label sup{color:${c.gold};font-size:12px}
  .dm-f input,.dm-f select,.dm-f textarea{width:100%;height:var(--fh);padding:0 12px;border:1.5px solid rgba(201,162,77,.45);border-radius:14px;background:${c.white};color:${c.ink};font:500 13px ${theme.typography.primary};box-shadow:inset 0 2px 3px rgba(20,45,32,.05);transition:border-color .2s ease,box-shadow .2s ease}
  .dm-f textarea{height:var(--ta);padding:10px 12px;resize:vertical;line-height:1.5}
  .dm-f select{appearance:none;-webkit-appearance:none;padding-inline-end:36px;background-image:${chevron(c.forest)};background-repeat:no-repeat;background-position:right 12px center;cursor:pointer}
  .dm[dir=rtl] .dm-f select{background-position:left 12px center}
  .dm-f select:invalid{color:${c.muted}}
  .dm-f input::placeholder,.dm-f textarea::placeholder{color:${c.muted};opacity:.8}
  .dm-f input:focus,.dm-f select:focus,.dm-f textarea:focus{outline:0;border-color:${c.forest};box-shadow:0 0 0 4px rgba(31,107,69,.14)}
  .dm[dir=rtl] .dm-f input[dir=ltr]{text-align:right}

  .dm-foot{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:18px 24px;margin-top:6px}
  .dm-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:46px;padding:0 28px;border:0;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 14px ${theme.typography.primary};cursor:pointer;transition:transform .2s ease,box-shadow .2s ease,opacity .2s ease}
  .dm-btn:hover{transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .dm-btn:active{transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .dm-btn:disabled{opacity:.7;cursor:progress;transform:none}
  .dm-btn svg{width:18px;height:18px}
  .dm[dir=rtl] .dm-btn svg{transform:scaleX(-1)}
  .dm-priv{display:flex;flex:1;align-items:center;gap:8px;min-width:200px;margin:0;color:${c.muted};font-size:12.5px;line-height:1.45}
  .dm-priv svg{flex:none;width:16px;height:16px;color:${c.forest}}
  .dm-err{grid-column:1/-1;margin:0;color:#d64545;font-size:13.5px;font-weight:600}

  /* Success */
  .dm-ok{display:grid;justify-items:center;gap:12px;padding:36px 8px;text-align:center}
  .dm-ok h3{margin:0;color:${c.forestDeep};font-size:1.5rem;font-weight:750}
  .dm-ok>i{display:grid;place-items:center;width:84px;height:84px;border-radius:26px;background:linear-gradient(150deg,${c.green} 0%,${c.forestDeep} 100%);color:#fff;box-shadow:inset 0 2px 0 rgba(255,255,255,.28),0 5px 0 ${c.forestDeep},0 16px 24px rgba(20,45,32,.3);transform:rotate(-8deg)}
  .dm-ok>i svg{width:42px;height:42px;stroke-width:3}
  .dm-ok p{max-width:380px;margin:0;color:${c.muted};font-size:15px;line-height:1.55}
  .dm-link{margin-top:6px;padding:0;border:0;background:none;color:${c.forest};font:700 14px ${theme.typography.primary};text-decoration:underline;text-underline-offset:3px;cursor:pointer}

  @media(prefers-reduced-motion:reduce){.dm *{transition:none!important}}
  @media(max-width:1000px){
    .dm{--w:92%;--pad:30px;padding:${SECTION_PAD_TOP} 0 56px}
    .dm-form{grid-template-columns:repeat(2,minmax(0,1fr))}
  }
  @media(max-width:620px){
    .dm{--pad:22px}
    .dm-form{grid-template-columns:1fr}
    .dm-btn{width:100%}
  }
`;

export default function DemoForm({ lang = "en" }: { lang?: Lang }) {
  const t = text[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [today, setToday] = useState("");

  useEffect(() => {
    const now = new Date();
    const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    setToday(localDate);
  }, []);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      if (DEMO_ENDPOINT) {
        const res = await fetch(DEMO_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...data, lang }),
        });
        if (!res.ok) throw new Error("request failed");
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="dm" id="demo" dir={dir} aria-label={t.pill}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="dm-wrap">
        {/* ===== Compact Form (heading intentionally removed) ===== */}
        <div className="dm-card">
          {status === "sent" ? (
            <div className="dm-ok" role="status">
              <i><Check aria-hidden="true" /></i>
              <h3>{t.okTitle}</h3>
              <p>{t.okDesc}</p>
              <button type="button" className="dm-link" onClick={() => setStatus("idle")}>{t.again}</button>
            </div>
          ) : (
            <form className="dm-form" onSubmit={onSubmit}>
              <div className="dm-f">
                <label htmlFor="dm-name">{t.name} <sup>*</sup></label>
                <input id="dm-name" name="name" required autoComplete="name" placeholder={t.namePh} />
              </div>
              <div className="dm-f">
                <label htmlFor="dm-biz">{t.business} <sup>*</sup></label>
                <input id="dm-biz" name="business" required autoComplete="organization" placeholder={t.businessPh} />
              </div>
              <div className="dm-f">
                <label htmlFor="dm-email">{t.email} <sup>*</sup></label>
                <input id="dm-email" name="email" type="email" required autoComplete="email" dir="ltr" placeholder={t.emailPh} />
              </div>
              <div className="dm-f">
                <label htmlFor="dm-phone">{t.phone} <sup>*</sup></label>
                <input id="dm-phone" name="phone" type="tel" required autoComplete="tel" dir="ltr" placeholder={t.phonePh} />
              </div>
              <div className="dm-f">
                <label htmlFor="dm-city">{t.city}</label>
                <input id="dm-city" name="city" autoComplete="address-level2" placeholder={t.cityPh} />
              </div>
              <div className="dm-f">
                <label htmlFor="dm-type">{t.type}</label>
                <select id="dm-type" name="type" defaultValue="" required>
                  <option value="" disabled>{t.typePh}</option>
                  {t.types.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="dm-f">
                <label htmlFor="dm-br">{t.branches}</label>
                <select id="dm-br" name="branches" defaultValue="" required>
                  <option value="" disabled>{t.branchesPh}</option>
                  {t.branchOpts.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="dm-f">
                <label htmlFor="dm-date">{t.date}</label>
                <input id="dm-date" name="date" type="date" min={today} />
              </div>
              <div className="dm-f">
                <label htmlFor="dm-time"><Clock aria-hidden="true" style={{ width: 13, height: 13, verticalAlign: "-2px", marginInlineEnd: 5 }} />{t.time}</label>
                <select id="dm-time" name="time" defaultValue="" required>
                  <option value="" disabled>{t.timePh}</option>
                  {t.times.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="dm-f full">
                <label htmlFor="dm-msg">{t.msg}</label>
                <textarea id="dm-msg" name="message" placeholder={t.msgPh} />
              </div>

              {status === "error" && <p className="dm-err" role="alert">{t.error}</p>}

              <div className="dm-foot">
                <button className="dm-btn" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? t.sending : t.submit}
                  <Send aria-hidden="true" />
                </button>
                <p className="dm-priv"><ShieldCheck aria-hidden="true" />{t.privacy}</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}