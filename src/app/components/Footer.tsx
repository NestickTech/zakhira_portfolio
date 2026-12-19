"use client";

import { useSyncExternalStore, type FormEvent } from "react";
import { BookOpen, FileText, HelpCircle, Home, Mail, MapPin, Package, Phone, Send, Sparkles, Tag } from "lucide-react";
import theme from "../lib/theme";

const c = theme.colors;
const e = theme.effects;
const EMAIL = "info@zakhira.com";

type Lang = "en" | "ar";

function readLang(): Lang {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("lang-change", notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener("lang-change", notify);
    window.removeEventListener("storage", notify);
  };
}

// Put your real profile links here
const socials = [
  ["Facebook", "#", <text key="f" x="12" y="18" textAnchor="middle" fontSize="18" fontWeight="800" fill="currentColor">f</text>],
  ["X", "#", <path key="x" d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.5" />],
  ["LinkedIn", "#", <text key="in" x="12" y="17" textAnchor="middle" fontSize="14" fontWeight="800" fill="currentColor">in</text>],
  ["YouTube", "#", <path key="y" d="M3 6h18v12H3Zm7 3v6l5-3Z" fill="currentColor" fillRule="evenodd" />],
  ["Instagram", "#", <path key="i" d="M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm4 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5-2h.01" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />],
] as const;

const css = `
  html{scroll-behavior:smooth}
  .ls-footer{position:relative;overflow:hidden;padding:34px 5vw 62px;background:${c.forestDeep};color:${c.cream};font-family:${theme.typography.primary}}
  .ls-curve{position:absolute;bottom:-1px;left:0;width:100%;height:44px;transform:scaleY(-1);pointer-events:none}
  .ls-curve.back{height:58px;opacity:.45}
  .ls-cols{position:relative;display:grid;grid-template-columns:1.4fr 1fr 1fr 1.3fr 1.4fr 1.1fr;gap:24px;}
  .ls-brand{text-align:center}
  .ls-brand h2{margin:6px 0 2px;color:${c.white};font-size:1.4rem;font-weight:${theme.typography.displayWeight}}
  .ls-brand p{margin:0;font-size:14px}
  .ls-icon{display:inline-grid;flex:none;width:34px;height:34px;place-items:center;border-radius:11px;background:linear-gradient(145deg,${c.green},${c.forest});color:${c.white};box-shadow:inset 0 2px 2px rgba(255,255,255,.35),0 4px 0 ${c.gold},0 10px 16px rgba(0,0,0,.35)}
  .ls-logo{width:48px;height:48px;border-radius:14px}
  .ls-title{display:flex;align-items:center;gap:12px;margin:0 0 10px;color:${c.white};font-size:15.5px;font-weight:${theme.typography.displayWeight}}
  .ls-footer a.ls-link{display:flex;align-items:center;gap:10px;margin-top:10px;color:${c.cream};font-size:13.5px;text-decoration:none;transition:color .2s,translate .2s}
  .ls-footer a.ls-link:hover{color:${c.gold};translate:0 -2px}
  .ls-link svg{flex:none;filter:drop-shadow(0 2px 0 ${c.gold})}
  .ls-socials{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-top:10px}
  .ls-socials a{width:30px;height:30px;border-radius:50%;transition:translate .2s}
  .ls-socials a:hover{translate:0 -3px}
  .ls-news p{margin:0 0 10px;font-size:13.5px;line-height:1.5}
  .ls-form{display:flex;align-items:center;gap:8px;padding:5px 5px 5px 14px;border-radius:999px;background:${c.white};box-shadow:${e.surface};color:${c.muted}}
  .ls-form input{flex:1;min-width:0;border:0;background:none;color:${c.ink};font:13px ${theme.typography.primary};outline:none}
  .ls-form:focus-within{outline:3px solid ${c.gold}}
  .ls-form button{width:30px;height:30px;border:0;border-radius:50%;cursor:pointer}
  .ls-art{width:100%;max-width:150px;align-self:center;justify-self:center;filter:drop-shadow(0 14px 14px rgba(0,0,0,.4))}
  @media(max-width:1200px){.ls-cols{grid-template-columns:repeat(3,1fr)}}
  @media(max-width:700px){.ls-cols{grid-template-columns:1fr}.ls-art{display:none}}
`;

export default function Footer() {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const L = (en: string, ar: string) => (lang === "ar" ? ar : en);

  const columns = [
    [L("Quick Links", "روابط سريعة"), [[L("Home", "الرئيسية"), "#home", Home], [L("Products", "المنتجات"), "#products", Package], [L("Features", "المميزات"), "#smart-features", Sparkles], [L("Pricing", "الأسعار"), "#pricing", Tag]]],
    [L("Resources", "الموارد"), [[L("About Us", "من نحن"), "#about", FileText], [L("Contact", "اتصل بنا"), "#contact", HelpCircle], [L("Support", "الدعم"), "#support", BookOpen]]],
    [L("Contact Us", "تواصل معنا"), [[EMAIL, `mailto:${EMAIL}`, Mail], ["\u2066+966 11 123 4567\u2069", "tel:+966111234567", Phone], [L("Riyadh, Saudi Arabia", "الرياض، السعودية"), "#contact", MapPin]]],
  ] as const;

  // Opens the visitor's mail app; replace with your newsletter API when ready
  const join = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    window.location.href = `mailto:${EMAIL}?subject=Newsletter&body=${encodeURIComponent(`Please subscribe ${email}`)}`;
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <footer className="ls-footer" id="about" dir={lang === "ar" ? "rtl" : "ltr"}>
        {["back", "front"].map((layer) => (
          <svg key={layer} className={`ls-curve ${layer}`} viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0V30C200 60 400 60 600 30S1000 0 1200 30V0Z" fill={layer === "front" ? c.forest : c.green} />
          </svg>
        ))}
        <div className="ls-cols">
          <div className="ls-brand">
            <span
              className="inline-flex size-[76px] items-center justify-center bg-transparent text-gold drop-shadow-[0_7px_0_rgba(186,145,61,.35)]"
              aria-hidden="true"
            >
              <svg width="68" height="68" viewBox="0 0 100 100">
                <path
                  d="M28 27h43L30 73h43"
                  fill="none"
                  stroke={c.gold}
                  strokeWidth="13"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h2>{L("Zakhira", "ذخيرة")}</h2>
            <p>{L("Your business, your control.", "أعمالك تحت سيطرتك.")}</p>
            <div className="ls-socials">
              {socials.map(([name, href, shape]) => (
                <a className="ls-icon" key={name} href={href} aria-label={name}>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">{shape}</svg>
                </a>
              ))}
            </div>
          </div>

          {columns.map(([title, links]) => (
            <div key={title}>
              <h3 className="ls-title">{title}</h3>
              {links.map(([label, href, LinkIcon]) => (
                <a className="ls-link" key={label} href={href}><LinkIcon size={17} />{label}</a>
              ))}
            </div>
          ))}

          <div className="ls-news">
            <h3 className="ls-title">{L("Newsletter", "النشرة البريدية")}</h3>
            <p>{L("Stay updated with our latest features and updates.", "تابع أحدث المميزات والتحديثات.")}</p>
            <form className="ls-form" onSubmit={join}>
              <Mail size={17} />
              <input type="email" name="email" required aria-label={L("Email", "البريد الإلكتروني")} placeholder={L("Enter your email", "أدخل بريدك")} />
              <button type="submit" className="ls-icon" aria-label={L("Subscribe", "اشترك")}><Send size={16} /></button>
            </form>
          </div>

          <svg className="ls-art" viewBox="0 0 200 180" aria-hidden="true">
            <ellipse cx="100" cy="158" rx="92" ry="18" fill={c.forest} stroke={c.gold} strokeWidth="2" />
            {[[30, 35], [62, 55], [94, 78], [126, 105], [158, 128]].map(([x, h]) => (
              <g key={x}>
                <rect x={x} y={155 - h} width="18" height={h} fill={c.green} />
                <path d={`M${x + 18} ${155 - h}l8-6v${h}l-8 6Z`} fill={c.forest} />
                <path d={`M${x} ${155 - h}l8-6h18l-8 6Z`} fill={c.mint} />
              </g>
            ))}
            <path d="M20 108C80 100 130 70 172 16M148 20l25-5 1 25" fill="none" stroke={c.gold} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

      </footer>
    </>
  );
}
