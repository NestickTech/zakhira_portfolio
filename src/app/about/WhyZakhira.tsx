"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import { Globe, Handshake, Maximize2, Rocket, ShieldCheck, Sparkles, Users } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;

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

// Left side ki laptop image: public/system/watts.png
const VISUAL_IMG = "/system/watts.png";

const featIcons = [Rocket, ShieldCheck, Maximize2, Users, Globe, Handshake];

const text = {
  en: {
    badge: "What Makes Zakhira Different?", title: "More Than Just Business Software",
    sub: "Zakhira is designed to simplify your operations, boost productivity, and help you grow with confidence.",
    imgAlt: "Zakhira dashboard on a laptop",
    feats: [
      { title: "Smart & Powerful", text: "Advanced tools to manage your business with ease and speed." },
      { title: "Secure & Reliable", text: "Your data is always protected with enterprise-grade security." },
      { title: "Flexible & Scalable", text: "Grows with your business, from small to enterprise." },
      { title: "Dedicated Support", text: "A committed team always here to support you." },
      { title: "Accessible Anywhere", text: "Manage your business from anywhere, anytime." },
      { title: "Built for Your Success", text: "Your growth is our main priority." },
    ],
  },
  ar: {
    badge: "ما الذي يميّز ذخيرة؟", title: "أكثر من مجرد برنامج لإدارة الأعمال",
    sub: "صُمّمت ذخيرة لتبسيط عملياتك ورفع إنتاجيتك ومساعدتك على النمو بثقة.",
    imgAlt: "لوحة تحكم ذخيرة على جهاز لابتوب",
    feats: [
      { title: "ذكي وقوي", text: "أدوات متقدمة لإدارة أعمالك بسهولة وسرعة." },
      { title: "آمن وموثوق", text: "بياناتك محمية دائمًا بأمان بمستوى المؤسسات." },
      { title: "مرن وقابل للتوسع", text: "ينمو مع أعمالك، من الصغيرة إلى المؤسسات الكبيرة." },
      { title: "دعم مخصص", text: "فريق ملتزم موجود دائمًا لدعمك." },
      { title: "متاح في أي مكان", text: "أدِر أعمالك من أي مكان وفي أي وقت." },
      { title: "مصمم لنجاحك", text: "نموك هو أولويتنا الأولى." },
    ],
  },
};

const css = `
  .wz-wrap{padding:48px max(20px,calc((100% - 1000px) / 2));background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .wz-wrap *{box-sizing:border-box}
  .wz-reveal{opacity:0;transform:translateY(34px);transition:opacity .8s ease,transform 1s cubic-bezier(.16,1,.3,1)}
  .wz-reveal.in{opacity:1;transform:none}

  /* Panel: kone mein green wash + gold curve */
  .wz{position:relative;isolation:isolate;overflow:hidden;padding:32px 30px 34px;border:1px solid rgba(201,162,77,.6);border-radius:32px;background:linear-gradient(180deg,#fffdf6 0%,${c.cream} 100%);box-shadow:inset 0 2px 0 #fffaf0,0 2px 4px rgba(20,45,32,.05),0 10px 24px rgba(20,45,32,.08)}
  .wz::before{content:"";position:absolute;z-index:-1;inset-inline-start:-110px;top:-120px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(10,106,80,.16),transparent 70%)}
  .wz::after{content:"";position:absolute;z-index:-1;inset-inline-end:-120px;bottom:-150px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(10,106,80,.2),transparent 68%)}

  /* Head */
  .wz-head{display:flex;align-items:center;justify-content:center;gap:18px}
  .wz-line{flex:1;max-width:240px;height:1px}
  .wz-line:first-child{background:linear-gradient(to right,transparent,${c.gold})}
  .wz-line:last-child{background:linear-gradient(to left,transparent,${c.gold})}
  .wz[dir=rtl] .wz-line:first-child{background:linear-gradient(to left,transparent,${c.gold})}
  .wz[dir=rtl] .wz-line:last-child{background:linear-gradient(to right,transparent,${c.gold})}
  .wz-badge{display:inline-flex;align-items:center;gap:8px;padding:8px 18px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:13px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 14px 22px rgba(20,45,32,.18)}
  .wz-badge svg{width:15px;height:15px;color:${c.gold}}
  .wz h2{margin:14px 0 8px;color:${c.forestDeep};font-size:clamp(24px,2.8vw,36px);font-weight:750;letter-spacing:-.035em;line-height:1.15;text-align:center}
  .wz[dir=rtl] h2{letter-spacing:0;line-height:1.4}
  .wz-sub{max-width:560px;margin:0 auto;color:${c.ink};font-size:clamp(13px,1.15vw,14.5px);line-height:1.6;text-align:center}
  .wz-gold{display:block;width:70px;height:3px;margin:16px auto 0;border-radius:3px;background:${c.gold}}

  /* Head animation (backwards fill: text hide nahi hoga) */
  .wz-reveal.in .wz-head,.wz-reveal.in h2,.wz-reveal.in .wz-sub{animation:wz-rise .8s cubic-bezier(.2,.8,.2,1) backwards}
  .wz-reveal.in h2{animation-delay:.1s}
  .wz-reveal.in .wz-sub{animation-delay:.2s}
  .wz-reveal.in .wz-gold{animation:wz-grow .7s cubic-bezier(.2,.8,.2,1) .35s backwards}

  /* Body */
  .wz-body{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:24px;align-items:center;margin-top:26px}

  /* Laptop image */
  .wz-visual{display:grid;place-items:center}
  .wz-img{display:block;width:min(100%,430px);height:auto;filter:drop-shadow(0 18px 24px rgba(20,45,32,.18))}
  .wz-reveal.in .wz-visual{animation:wz-slide .9s cubic-bezier(.2,.8,.2,1) .3s backwards}
  .wz-reveal.in .wz-img{animation:wz-float 6s ease-in-out 1.2s infinite}
  .wz[dir=rtl] .wz-visual{--x:30px}
  .wz-visual{--x:-30px}

  /* Features */
  .wz-feats{display:grid;grid-template-columns:1fr 1fr;gap:20px 0}
  .wz-feat{display:flex;align-items:center;gap:12px;padding:0 4px;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
  .wz-reveal.in .wz-feat{animation:wz-rise .7s cubic-bezier(.2,.8,.2,1) calc(.45s + var(--k) * .09s) backwards}
  .wz-feat:hover{transform:translateY(-4px)}
  .wz-feat:nth-child(even){padding-inline-start:20px;border-inline-start:1px solid rgba(201,162,77,.45)}
  .wz-ico{display:grid;flex:none;place-items:center;width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 30% 25%,#0f7a5c,${c.forestDeep});color:${c.white};box-shadow:inset 0 2px 0 rgba(255,255,255,.2),0 6px 12px rgba(20,45,32,.25);transition:transform .4s cubic-bezier(.34,1.3,.64,1)}
  .wz-ico svg{width:22px;height:22px}
  .wz-feat:hover .wz-ico{transform:scale(1.08) rotate(-6deg)}
  .wz-feat h3{margin:0 0 3px;color:${c.forestDeep};font-size:14px;font-weight:700;line-height:1.3}
  .wz-feat p{margin:0;color:${c.muted};font-size:12px;line-height:1.5}

  @keyframes wz-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes wz-slide{from{opacity:0;transform:translateX(var(--x))}}
  @keyframes wz-grow{from{opacity:0;transform:scaleX(0)}}
  @keyframes wz-float{50%{transform:translateY(-8px)}}
  @media(prefers-reduced-motion:reduce){
    .wz-wrap *{animation:none!important;transition:none!important}
    .wz-reveal{opacity:1;transform:none}
  }
  @media(max-width:1000px){
    .wz-body{grid-template-columns:1fr;gap:30px}
  }
  @media(max-width:560px){
    .wz{padding:32px 18px}
    .wz-line{display:none}
    .wz-feats{grid-template-columns:1fr;gap:22px}
    .wz-feat:nth-child(even){padding-inline-start:4px;border-inline-start:0}
  }
`;

export default function WhyZakhira() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="wz-wrap wz-reveal" id="why">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="wz" dir={lang === "ar" ? "rtl" : "ltr"}>
        <div className="wz-head">
          <span className="wz-line" />
          <span className="wz-badge"><Sparkles strokeWidth={2.4} aria-hidden="true" /> {t.badge}</span>
          <span className="wz-line" />
        </div>
        <h2>{t.title}</h2>
        <p className="wz-sub">{t.sub}</p>
        <span className="wz-gold" aria-hidden="true" />

        <div className="wz-body">
          <div className="wz-visual">
            <img className="wz-img" src={VISUAL_IMG} alt={t.imgAlt} />
          </div>

          <div className="wz-feats">
            {t.feats.map((f, i) => {
              const Icon = featIcons[i];
              return (
                <div className="wz-feat" key={f.title} style={{ "--k": i } as CSSProperties}>
                  <span className="wz-ico"><Icon strokeWidth={2} aria-hidden="true" /></span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}