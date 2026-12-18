"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, Quote } from "lucide-react";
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

// Ring ke card ki chaurai (px). CSS mein bhi yahi value hai (.tm-card).
const CARD_W = 300;

const text = {
  en: {
    badge: "Customer Testimonials", title: "What Our Customers Say", sub: "Real Businesses. Real Success Stories.",
    prev: "Previous", next: "Next",
    items: [
      { quote: "Zakhira has completely transformed our business operations. It is powerful, easy to use and incredibly reliable.", name: "Ahmed Al-Farsi", role: "Retail Business Owner" },
      { quote: "A game-changer for our wholesale business. Zakhira helps us stay organized and grow faster.", name: "Sara Khan", role: "Wholesaler" },
      { quote: "Excellent support and amazing features. Zakhira is the perfect solution for modern businesses.", name: "Mohammad Al-Qahtani", role: "Distributor" },
    ],
  },
  ar: {
    badge: "آراء العملاء", title: "ماذا يقول عملاؤنا", sub: "أعمال حقيقية. قصص نجاح حقيقية.",
    prev: "السابق", next: "التالي",
    items: [
      { quote: "غيّرت ذخيرة عمليات أعمالنا بالكامل. إنها قوية وسهلة الاستخدام وموثوقة للغاية.", name: "أحمد الفارسي", role: "صاحب متجر تجزئة" },
      { quote: "نقلة نوعية لأعمال الجملة لدينا. تساعدنا ذخيرة على البقاء منظمين والنمو بشكل أسرع.", name: "سارة خان", role: "تاجرة جملة" },
      { quote: "دعم ممتاز وميزات رائعة. ذخيرة هي الحل المثالي للأعمال الحديثة.", name: "محمد القحطاني", role: "موزّع" },
    ],
  },
};

const css = `
  .tm-wrap{position:relative;isolation:isolate;overflow:hidden;padding:56px max(20px,calc((100% - 1100px) / 2));background:${c.cream};color:${c.ink};font-family:${theme.typography.primary};text-align:center}
  .tm-corner{position:absolute;z-index:0;width:188px;height:188px;pointer-events:none}
  .tm-tl{top:0;left:0}.tm-br{right:0;bottom:0;transform:rotate(180deg)}
  .tm-wrap>*:not(.tm-corner){position:relative;z-index:1}
  .tm-wrap *{box-sizing:border-box}
  .tm-reveal{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform 1s cubic-bezier(.16,1,.3,1)}
  .tm-reveal.in{opacity:1;transform:none}
  .tm-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:13px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 14px 22px rgba(20,45,32,.18)}
  .tm-badge svg{width:15px;height:15px;color:${c.gold}}
  .tm-wrap h2{margin:16px 0 10px;color:${c.forestDeep};font-size:clamp(26px,2.6vw,38px);font-weight:750;letter-spacing:-.03em;line-height:1.2}
  .tm-wrap[dir=rtl] h2{letter-spacing:0;line-height:1.4}
  .tm-lead{max-width:560px;margin:0 auto;color:${c.ink};font-size:clamp(14px,1.3vw,16px);line-height:1.6}

  /* Ring */
  .tm-ring-wrap{height:280px;margin-top:30px;transform-origin:top center}
  .tm-scene{height:260px;perspective:1400px}
  .tm-ring{position:relative;width:100%;height:230px;transform-style:preserve-3d;transition:transform 1s cubic-bezier(.4,0,.2,1)}
  .tm-card{position:absolute;top:0;left:50%;display:flex;flex-direction:column;gap:10px;width:${CARD_W}px;height:230px;margin-left:-${CARD_W / 2}px;padding:22px;border:1px solid rgba(201,162,77,.6);border-radius:20px;background:linear-gradient(180deg,#fdf8ec 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.1),0 1px 2px rgba(20,45,32,.05),0 4px 8px rgba(20,45,32,.07);text-align:start;backface-visibility:hidden;-webkit-backface-visibility:hidden;opacity:.5;transition:opacity .8s ease}
  .tm-card.on{opacity:1}
  .tm-card>svg{width:22px;height:22px;color:${c.green};fill:${c.green}}
  .tm-card p{flex:1;margin:0;color:${c.ink};font-size:13px;line-height:1.6}
  .tm-who{display:flex;align-items:center;gap:10px}
  .tm-who b{display:block;color:${c.forestDeep};font-size:13px;font-weight:700}
  .tm-who small{color:${c.muted};font-size:11.5px}
  .tm-av{display:grid;flex:none;place-items:center;width:42px;height:42px;border-radius:50%;background:linear-gradient(180deg,#0a6a50 0%,${c.forest} 100%);color:${c.white};font-size:15px;font-weight:700;box-shadow:inset 0 2px 0 rgba(255,255,255,.2),0 3px 6px rgba(20,45,32,.2)}

  /* Controls */
  .tm-ctrl{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:6px;direction:ltr}
  .tm-nav{display:grid;place-items:center;width:38px;height:38px;padding:0;border:1px solid rgba(201,162,77,.6);border-radius:50%;background:${c.white};color:${c.forest};box-shadow:${e.surface};cursor:pointer;transition:transform .2s ease}
  .tm-nav:hover{transform:translateY(-2px)}
  .tm-nav svg{width:18px;height:18px}
  .tm-dots{display:flex;gap:8px}
  .tm-dot{width:9px;height:9px;padding:0;border:0;border-radius:50%;background:rgba(201,162,77,.45);cursor:pointer;transition:all .3s ease}
  .tm-dot.on{width:22px;border-radius:999px;background:${c.forest}}

  @media(prefers-reduced-motion:reduce){
    .tm-wrap *{animation:none!important;transition:none!important}
    .tm-reveal{opacity:1;transform:none}
  }
  @media(max-width:700px){
    .tm-corner{width:96px;height:96px}
    .tm-ring-wrap{height:224px;transform:scale(.8)}
  }
  @media(max-width:520px){
    .tm-ring-wrap{height:190px;transform:scale(.66)}
  }
`;

const corner = (className: string) => (
  <svg className={`tm-corner ${className}`} viewBox="0 0 220 220" aria-hidden="true">
    <path d="M0 0H210C110 20 40 90 0 210Z" fill={c.gold} />
    <path d="M0 0H170C90 16 30 72 0 170Z" fill={c.forestDeep} />
  </svg>
);

export default function Testimonials() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const ref = useReveal<HTMLElement>();

  // Ring poori lagne ke liye kam se kam 6 card chahiye (items repeat hote hain)
  const items = t.items;
  const n = items.length >= 6 ? items.length : items.length * Math.ceil(6 / items.length);
  const ring = Array.from({ length: n }, (_, i) => items[i % items.length]);
  const step = 360 / n;
  const radius = Math.round(CARD_W / 2 / Math.tan(Math.PI / n)) + 24;

  const [rot, setRot] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = ((rot % n) + n) % n;
  const activeItem = active % items.length;

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setRot((r) => r + 1), 4500);
    return () => clearInterval(id);
  }, [paused]);

  const goTo = (j: number) => setRot((r) => r + ((j - activeItem + items.length) % items.length));

  return (
    <section ref={ref} className="tm-wrap tm-reveal" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {corner("tm-tl")}
      {corner("tm-br")}
      <span className="tm-badge"><MessageCircle strokeWidth={2.4} aria-hidden="true" /> {t.badge}</span>
      <h2>{t.title}</h2>
      <p className="tm-lead">{t.sub}</p>

      <div
        className="tm-ring-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="tm-scene">
          <div className="tm-ring" style={{ transform: `translateZ(${-radius}px) rotateY(${-rot * step}deg)` }}>
            {ring.map((item, i) => (
              <article
                key={i}
                className={`tm-card${i === active ? " on" : ""}`}
                style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
                aria-hidden={i !== active}
              >
                <Quote aria-hidden="true" />
                <p>{item.quote}</p>
                <div className="tm-who">
                  <span className="tm-av" aria-hidden="true">{item.name.trim().charAt(0)}</span>
                  <div>
                    <b>{item.name}</b>
                    <small>{item.role}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="tm-ctrl">
        <button type="button" className="tm-nav" aria-label={t.prev} onClick={() => setRot((r) => r - 1)}><ChevronLeft /></button>
        <div className="tm-dots">
          {items.map((item, j) => (
            <button key={item.name} type="button" className={`tm-dot${j === activeItem ? " on" : ""}`} aria-label={item.name} onClick={() => goTo(j)} />
          ))}
        </div>
        <button type="button" className="tm-nav" aria-label={t.next} onClick={() => setRot((r) => r + 1)}><ChevronRight /></button>
      </div>
    </section>
  );
}