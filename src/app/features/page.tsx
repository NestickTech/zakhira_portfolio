"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { ArrowRight, BarChart3, Check, FileCode, FileText, MapPin, Package, QrCode, ShieldCheck, Store } from "lucide-react";
import theme from "../lib/theme";
import MultiBranch from "./MultiBranch";
import AIIntegration from "./AIIntegration";
import InventoryMobile from "./InventoryMobile";
import CtaSection from "../components/CtaSection";
import DemoForm from "./DemoForm";
import GrowGlobally from "./GrowGlobally";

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

// Hero me laptop wali image: public/hero/dash.png
const DASH_IMG = "/hero/dash.png";

// Orbit ek chakkar kitne seconds me poora kare (kam = tez)
const ORBIT_SECONDS = 26;

const pointIcons = [ShieldCheck, Package, FileText];

const text = {
  en: {
    badge: "Complete Business Platform",
    lines: ["One Business.", "Every Branch."], gold: "Complete Control.",
    points: [["Multi-Branch", "Management"], ["Smart", "Inventory"], ["E-Invoicing", "(ZATCA / FATOORA)"]],
    explore: "Explore Features",
    saudi: "Saudi Arabia",
    branchTitle: "Multi-Branch", branchSub: "Central Control", branchStatus: "All Synced",
    zatcaTitle: "ZATCA / FATOORA", zatcaSub: "E-Invoicing", zatcaStatus: "Integrated",
    invTag: "e-Invoice", invTitle: "Tax Invoice",
    invRows: [["No:", "INV-0125"], ["Date:", "17/12/26"], ["Client:", "ABC Co."]],
    invOk: "ZATCA Cleared", invXml: ["XML", "Ready"],
  },
  ar: {
    badge: "منصة أعمال متكاملة",
    lines: ["عمل واحد.", "كل فرع."], gold: "تحكم كامل.",
    points: [["إدارة الفروع", "المتعددة"], ["مخزون", "ذكي"], ["الفوترة الإلكترونية", "(زاتكا / فاتورة)"]],
    explore: "استكشف المميزات",
    saudi: "السعودية",
    branchTitle: "فروع متعددة", branchSub: "تحكم مركزي", branchStatus: "متزامنة",
    zatcaTitle: "زاتكا / فاتورة", zatcaSub: "فوترة إلكترونية", zatcaStatus: "متكامل",
    invTag: "إلكترونية", invTitle: "فاتورة ضريبية",
    invRows: [["رقم:", "INV-0125"], ["التاريخ:", "17/12/26"], ["العميل:", "ABC"]],
    invOk: "تم الإقرار", invXml: ["XML", "جاهز"],
  },
};

const css = `
  .ft{position:relative;isolation:isolate;width:100%;min-width:0;overflow-x:clip;margin-top:-72px;background:${c.cream};color:${c.ink};font-family:${theme.typography.primary}}
  .ft *{box-sizing:border-box}
  .ft a,.ft button{cursor:pointer}

  /* Hero (background me koi image nahi) */
  .ft-hero{position:relative;overflow:hidden;display:flex;align-items:center;padding:104px 0 44px;background:radial-gradient(circle at 72% 45%,${c.white} 0,${c.cream} 62%)}
  .ft-hero-in{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:center;width:100%;max-width:none;margin:0;padding-block:0;padding-inline-start:7rem;padding-inline-end:5rem}

  /* Copy */
  .ft-copy>*{animation:ft-rise .8s cubic-bezier(.2,.8,.2,1) both}
  .ft-copy>h1{animation-delay:.1s}.ft-points{animation-delay:.2s}.ft-actions{animation-delay:.3s}
  .ft-badge{display:inline-flex;align-items:center;gap:8px;padding:5px 14px 5px 6px;border-radius:999px;background:linear-gradient(180deg,#ffffff 0%,#f6f6f4 100%);border:1px solid #fff;color:${c.forestDeep};font-size:12px;font-weight:700;box-shadow:inset 0 2px 0 #fff,inset 0 -2px 3px rgba(20,45,32,.08),0 3px 0 #e4e1d8,0 6px 0 rgba(186,145,61,.28),0 12px 18px rgba(20,45,32,.16)}
  .ft[dir=rtl] .ft-badge{padding:5px 6px 5px 14px}
  .ft-badge i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:${c.mint};color:${c.forestDeep}}
  .ft-badge svg{width:13px;height:13px}
  .ft h1{margin:20px 0 22px;color:${c.forestDeep};font-size:clamp(28px,3.4vw,44px);font-weight:750;letter-spacing:-.035em;line-height:1.15}
  .ft h1 span{display:block}
  .ft h1 em{position:relative;display:inline-block;color:${c.gold};font-style:normal}
  .ft h1 em::after{position:absolute;right:0;bottom:-8px;left:14px;height:8px;border-top:3px solid ${c.gold};border-radius:50%;content:"";transform:rotate(-1deg)}
  .ft[dir=rtl] h1{letter-spacing:0;line-height:1.35}

  .ft-points{display:flex;flex-wrap:wrap;gap:14px 0}
  .ft-point{display:flex;align-items:center;gap:10px;padding-inline:20px;border-inline-start:1px solid rgba(201,162,77,.45);color:${c.forestDeep};font-size:13px;font-weight:650;line-height:1.35}
  .ft-point:first-child{padding-inline-start:0;border-inline-start:0}
  .ft-point svg{flex:none;width:26px;height:26px;color:${c.forest};stroke-width:1.7}
  .ft-point span{display:block}

  .ft-actions{margin-top:26px}
  .ft-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 22px;border-radius:999px;background:${c.forest};box-shadow:${e.button};color:${c.white};font:700 13px ${theme.typography.primary};text-decoration:none;transition:transform .2s ease,box-shadow .2s ease}
  .ft-btn:hover{transform:translateY(-2px);box-shadow:${e.buttonHover}}
  .ft-btn:active{transform:translateY(2px);box-shadow:${e.buttonPressed}}
  .ft-btn svg{width:15px;height:15px;transition:transform .2s ease}
  .ft-btn:hover svg{transform:translateX(4px)}
  .ft[dir=rtl] .ft-btn svg{transform:scaleX(-1)}
  .ft[dir=rtl] .ft-btn:hover svg{transform:scaleX(-1) translateX(4px)}

  /* Visual: laptop beech me, 4 badges ek circle me laptop ke gird ghoomte hain */
  .ft-visual{animation:ft-appear 1s .25s cubic-bezier(.2,.8,.2,1) both;padding-inline:50px}
  .ft-stage{position:relative;width:clamp(320px,30vw,420px);aspect-ratio:1/1;margin:0}
  .ft-track{position:absolute;inset:4%;border:1.5px solid rgba(201,162,77,.35);border-radius:50%}
  .ft-laptop{position:absolute;top:50%;left:50%;width:54%;height:auto;transform:translate(-50%,-50%);filter:drop-shadow(0 18px 24px rgba(20,45,32,.2))}

  .ft-orbit{position:absolute;inset:4%;animation:ft-orbit ${ORBIT_SECONDS}s linear infinite}
  .ft-sat{position:absolute;inset:0;transform:rotate(var(--a))}
  .ft-sat>div{position:absolute;top:0;left:50%;width:max-content;transform:translate(-50%,-50%) rotate(calc(var(--a) * -1)) scale(var(--k,1));animation:ft-counter ${ORBIT_SECONDS}s linear infinite}
  .ft-stage:hover .ft-orbit,.ft-stage:hover .ft-sat>div{animation-play-state:paused}

  .ft-card{border:1px solid rgba(201,162,77,.6);background:linear-gradient(180deg,#fdf8ec 0%,#fcf6e8 100%);box-shadow:inset 0 2px 0 #fffaf0,inset 0 -5px 8px -7px rgba(186,145,61,.1),0 1px 2px rgba(20,45,32,.05),0 6px 12px rgba(20,45,32,.1)}

  .ft-saudi{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:999px;color:${c.forestDeep};font-size:11px;font-weight:750;white-space:nowrap}
  .ft-saudi svg{width:13px;height:13px;color:${c.gold}}

  .ft-chip{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:12px}
  .ft-chip>i{display:grid;flex:none;place-items:center;width:28px;height:28px;border-radius:9px;background:${c.forest};color:${c.white}}
  .ft-chip>i svg{width:15px;height:15px}
  .ft-chip b{display:block;color:${c.forestDeep};font-size:11.5px;font-weight:750;line-height:1.25;white-space:nowrap}
  .ft-chip small{display:block;color:${c.ink};font-size:10.5px;font-weight:600}
  .ft-status{display:inline-flex;align-items:center;gap:5px;margin-top:3px;padding:2px 8px 2px 3px;border-radius:999px;background:${c.mint};color:${c.forestDeep};font-size:9.5px;font-weight:700}
  .ft[dir=rtl] .ft-status{padding:2px 3px 2px 8px}
  .ft-status i{display:grid;place-items:center;width:12px;height:12px;border-radius:50%;background:${c.forest};color:${c.white}}
  .ft-status svg{width:7px;height:7px;stroke-width:3.4}

  .ft-invoice{width:136px;padding:8px 9px 9px;border-radius:12px}
  .ft-inv-head{display:flex;align-items:center;justify-content:space-between;gap:6px}
  .ft-brand{display:inline-flex;align-items:center;gap:4px;color:${c.forestDeep};font-size:10px;font-weight:750}
  .ft-brand i{display:grid;place-items:center;width:14px;height:14px;border-radius:4px;background:${c.forest};color:${c.gold};font-size:9px;font-style:normal;font-weight:800}
  .ft-inv-head small{color:${c.muted};font-size:8px;font-weight:600}
  .ft-inv-title{display:block;margin:5px 0 4px;color:${c.forestDeep};font-size:11px;font-weight:750}
  .ft-inv-body{display:flex;align-items:center;justify-content:space-between;gap:6px}
  .ft-inv-body ul{margin:0;padding:0;list-style:none;color:${c.ink};font-size:8.5px;font-weight:600;line-height:1.5;white-space:nowrap}
  .ft-inv-body li span{color:${c.muted};font-weight:500}
  .ft-inv-body>svg{flex:none;width:30px;height:30px;color:${c.forestDeep};stroke-width:1.4}
  .ft-inv-ok{display:flex;align-items:center;gap:5px;margin-top:6px;padding:4px 7px;border-radius:8px;background:${c.mint};color:${c.forestDeep};font-size:9px;font-weight:700}
  .ft-inv-ok i{display:grid;flex:none;place-items:center;width:12px;height:12px;border-radius:50%;background:${c.forest};color:${c.white}}
  .ft-inv-ok svg{width:7px;height:7px;stroke-width:3.4}
  .ft-inv-xml{display:flex;align-items:center;gap:6px;margin-top:4px;padding:4px 7px;border-radius:8px;background:rgba(201,162,77,.14);color:${c.forestDeep};font-size:9px;font-weight:700}
  .ft-inv-xml svg{width:12px;height:12px;color:${c.forest}}
  .ft-inv-xml small{display:block;color:${c.muted};font-size:7.5px;font-weight:500}

  @keyframes ft-rise{from{opacity:0;transform:translateY(26px)}}
  @keyframes ft-appear{from{opacity:0;transform:translateX(44px)}}
  @keyframes ft-orbit{to{transform:rotate(360deg)}}
  @keyframes ft-counter{
    from{transform:translate(-50%,-50%) rotate(calc(var(--a) * -1)) scale(var(--k,1))}
    to{transform:translate(-50%,-50%) rotate(calc(var(--a) * -1 - 360deg)) scale(var(--k,1))}
  }
  .ft[dir=rtl] .ft-visual{animation-name:ft-appear-rtl}
  @keyframes ft-appear-rtl{from{opacity:0;transform:translateX(-44px)}}
  @media(prefers-reduced-motion:reduce){.ft *{animation:none!important;transition:none!important}}

  @media(max-width:1000px){
    .ft{margin-top:-84px}
    .ft-hero{padding-top:100px}
    .ft-hero-in{grid-template-columns:1fr;gap:28px;padding-inline:1.25rem}
    .ft-visual{padding-inline:0;justify-self:center;width:100%}
    .ft-stage{width:min(100%,400px);margin:0 auto}
  }
  @media(max-width:560px){
    .ft-point{padding-inline:12px;font-size:12.5px}
    .ft-point svg{width:24px;height:24px}
    .ft-sat{--k:.72}
  }
`;

export default function FeaturesPage() {
  const lang: Lang = useStored("lang") === "ar" ? "ar" : "en";
  const t = text[lang];

  return (
    <main className="ft" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* ===== Hero ===== */}
      <header className="ft-hero">
        <div className="ft-hero-in">
          <div className="ft-copy">
            <span className="ft-badge"><i><BarChart3 strokeWidth={2.4} aria-hidden="true" /></i>{t.badge}</span>
            <h1>
              {t.lines.map((l) => <span key={l}>{l}</span>)}
              <span><em>{t.gold}</em></span>
            </h1>

            <div className="ft-points">
              {t.points.map(([a, b], i) => {
                const Icon = pointIcons[i];
                return (
                  <div className="ft-point" key={a}>
                    <Icon aria-hidden="true" />
                    <span>{a}<br />{b}</span>
                  </div>
                );
              })}
            </div>

            <div className="ft-actions">
              <a className="ft-btn" href="#features">{t.explore} <ArrowRight /></a>
            </div>
          </div>

          <div className="ft-visual">
            <div className="ft-stage">
              <span className="ft-track" aria-hidden="true" />
              <img className="ft-laptop" src={DASH_IMG} alt="Zakhira dashboard" />

              <div className="ft-orbit">
                {/* Tax invoice - top */}
                <div className="ft-sat" style={{ "--a": "0deg" } as CSSProperties}>
                  <div className="ft-invoice ft-card">
                    <div className="ft-inv-head">
                      <span className="ft-brand"><i>Z</i>Zakhira</span>
                      <small>{t.invTag}</small>
                    </div>
                    <b className="ft-inv-title">{t.invTitle}</b>
                    <div className="ft-inv-body">
                      <ul>
                        {t.invRows.map(([k, v]) => <li key={k}><span>{k}</span> <bdi>{v}</bdi></li>)}
                      </ul>
                      <QrCode aria-hidden="true" />
                    </div>
                    <span className="ft-inv-ok"><i><Check aria-hidden="true" /></i>{t.invOk}</span>
                    <span className="ft-inv-xml"><FileCode aria-hidden="true" /><span>{t.invXml[0]}<small>{t.invXml[1]}</small></span></span>
                  </div>
                </div>

                {/* Saudi Arabia - right */}
                <div className="ft-sat" style={{ "--a": "90deg" } as CSSProperties}>
                  <div className="ft-saudi ft-card"><MapPin aria-hidden="true" />{t.saudi}</div>
                </div>

                {/* Multi-branch - bottom */}
                <div className="ft-sat" style={{ "--a": "180deg" } as CSSProperties}>
                  <div className="ft-chip ft-card">
                    <i><Store aria-hidden="true" /></i>
                    <div>
                      <b>{t.branchTitle}</b>
                      <small>{t.branchSub}</small>
                      <span className="ft-status"><i><Check aria-hidden="true" /></i>{t.branchStatus}</span>
                    </div>
                  </div>
                </div>

                {/* ZATCA / FATOORA - left */}
                <div className="ft-sat" style={{ "--a": "270deg" } as CSSProperties}>
                  <div className="ft-chip ft-card">
                    <i><FileText aria-hidden="true" /></i>
                    <div>
                      <b>{t.zatcaTitle}</b>
                      <small>{t.zatcaSub}</small>
                      <span className="ft-status"><i><Check aria-hidden="true" /></i>{t.zatcaStatus}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* "Explore Features" button is anchor par scroll karta hai */}
      <div id="features" />

      {/* ===== Multi-Branch Management ===== */}
      <MultiBranch lang={lang} />
      <InventoryMobile lang={lang} />
      <AIIntegration lang={lang}/>
      <GrowGlobally lang={lang}/>
      <DemoForm lang={lang}/>
      
   
      {/* Agle sections yahan aayenge */}
    </main>
  );
}