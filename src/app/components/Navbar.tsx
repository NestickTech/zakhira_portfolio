"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Globe2, Menu, X } from "lucide-react";
import theme from "../lib/theme";

const text = {
  en: {
    nav: ["Home", "Modules", "Features", "Solutions", "Pricing", "About Us", "Contact"],
    modules: ["Sales & Invoicing", "Inventory Management", "Purchasing & Vendors", "Accounting & Finance"],
    language: "English",
    demo: "Book a Demo",
    brand: "Zakhira",
  },
  ar: {
    nav: ["الرئيسية", "الوحدات", "المميزات", "الحلول", "الأسعار", "من نحن", "اتصل بنا"],
    modules: ["المبيعات والفواتير", "إدارة المخزون", "المشتريات والموردون", "المحاسبة والمالية"],
    language: "العربية",
    demo: "احجز عرضًا",
    brand: "ذخيرة",
  },
};

type Lang = "en" | "ar";

// Navbar jo language save karta hai, yahan localStorage se padhi jati hai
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

function setLang(lang: Lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch {}
  window.dispatchEvent(new Event("lang-change"));
}

const links = [
  { label: "Home", href: "/" },
  { label: "Modules", href: "/modules", modules: true },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions", dropdown: true },
  { label: "Pricing", href: "/prices" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function BrandMark() {
  return (
    <Link className="brand-lockup" href="/" aria-label="Zakhira home">
      <span className="nav-logo">
        <svg viewBox="0 0 2048 807" role="img" aria-label="Zakhira Logo" preserveAspectRatio="xMidYMid meet">
          <path
            fill="#123C32"
            d="M298 696 L179 707 L163 728 L126 791 L274 791 L280 784 Z
          M837 460 L832 466 L782 611 L783 625 L826 775 L833 791 L935 791 Z
          M1761 376 L1759 376 L1757 380 L1668 757 L1666 757 L1662 748 L1627 628 L1622 622 L1531 622 L1578 776 L1578 781 L1585 791 L1759 791 L1765 785 L1813 594 L1816 575 L1775 421 Z
          M1779 359 L1819 495 L1871 652 L1870 656 L1824 657 L1819 661 L1801 732 L1897 734 L1904 744 L1918 785 L1924 791 L2032 791 L1903 418 L1900 414 L1801 367 Z
          M238 340 L146 376 L28 427 L24 432 L22 440 L22 523 L44 516 L156 469 Z
          M318 309 L269 330 L263 337 L18 733 L15 740 L15 791 L101 791 L106 787 L318 444 Z
          M427 302 L424 307 L320 712 L301 779 L300 791 L405 791 L408 787 L469 535 L465 499 Z
          M1505 238 L1504 330 L1507 338 L1556 361 L1571 366 L1579 375 L1581 389 L1580 503 L1574 509 L1505 509 L1505 603 L1614 601 L1627 592 L1676 529 L1678 522 L1678 386 L1645 320 L1637 307 L1625 294 L1612 286 Z
          M551 216 L458 255 L451 261 L452 282 L504 606 L506 630 L469 631 L466 633 L444 725 L520 725 L523 729 L532 788 L535 791 L625 791 L569 345 L564 318 L564 306 L559 279 L555 236 Z
          M1388 184 L1388 788 L1391 791 L1483 791 L1487 785 L1486 234 L1484 229 L1480 226 Z
          M732 136 L637 178 L632 183 L630 191 L633 791 L730 791 L733 782 Z
          M1222 107 L1222 207 L1227 216 L1240 220 L1244 227 L1244 690 L1242 693 L1223 693 L1222 787 L1225 791 L1368 791 L1368 699 L1364 695 L1347 694 L1343 688 L1343 267 L1347 266 L1368 274 L1368 177 L1360 171 Z
          M1106 50 L1106 400 L1038 402 L1038 517 L1106 518 L1106 791 L1204 791 L1204 105 L1201 97 Z
          M952 42 L832 93 L822 101 L817 109 L774 250 L774 255 L764 283 L764 288 L755 312 L751 332 L751 612 L753 612 L772 555 Z
          M1020 15 L980 32 L972 42 L930 161 L924 185 L923 677 L949 785 L953 791 L1017 791 L1020 785 Z"
          />
        </svg>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "en");
  const t = text[lang];
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const options = (["en", "ar"] as const).map((code) => (
    <button
      key={code}
      type="button"
      lang={code}
      aria-pressed={lang === code}
      onClick={() => {
        setLang(code);
        setLangOpen(false);
        setMenuOpen(false);
      }}
    >
      {text[code].language}
    </button>
  ));

  const moduleLinks = t.modules.map((name) => (
    <Link
      key={name}
      href="/modules"
      onClick={() => {
        setModulesOpen(false);
        setMenuOpen(false);
      }}
    >
      {name}
    </Link>
  ));

  return (
    <header className="navbar-wrap">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .navbar-wrap{position:relative;z-index:10;width:min(1180px,calc(100% - 40px));height:58px;margin:0 auto 14px;top:14px}
        .navbar{position:relative;display:flex;align-items:center;justify-content:space-between;height:100%;padding:0 14px 0 24px;border-radius:999px;backdrop-filter:blur(14px)}
        .brand-lockup{display:inline-flex;align-items:center;text-decoration:none}
        .nav-links{display:flex;align-items:center;gap:24px}
        .nav-link{display:inline-flex;align-items:center;gap:4px;padding:7px 0;color:${theme.colors.ink};font-size:14px;font-weight:550;text-decoration:none;white-space:nowrap}
        .nav-link:hover{color:${theme.colors.green}}
        .nav-link-active,.nav-link-active:hover{padding:7px 15px;border-radius:999px;background:${theme.colors.forest};color:${theme.colors.white}}
        .nav-link svg,.language-button svg,.nav-demo svg{width:15px;height:15px}
        .nav-actions{display:flex;align-items:center;gap:22px}
        .language-button{display:inline-flex;align-items:center;gap:7px;border:0;padding:0;background:transparent;color:${theme.colors.ink};font:inherit;font-size:14px;font-weight:550;cursor:pointer}
        .demo-button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;background:linear-gradient(105deg,${theme.colors.forest},#0b624a);color:${theme.colors.white};font-weight:650;white-space:nowrap;text-decoration:none}
        .nav-demo{width:142px;height:40px;font-size:13px}
        .mobile-menu-toggle,.mobile-menu{display:none}
        .nav-logo{display:flex;align-items:center;height:40px}
        .nav-logo svg{display:block;width:102px;height:40px}
        .modules-item{position:relative}
        button.nav-link:not(.nav-link-active){border:0;background:transparent}
        button.nav-link{border:0;font-family:inherit}
        .modules-menu{position:absolute;top:100%;inset-inline-start:-12px;padding-top:14px}
        .modules-menu>div{display:flex;flex-direction:column;min-width:220px;padding:6px;border-radius:14px;background:${theme.colors.white};box-shadow:0 2px 0 rgba(186,145,61,.2),0 10px 20px rgba(20,45,32,.14);animation:pop .2s ease both}
        .modules-menu a{padding:9px 12px;border-radius:9px;color:${theme.colors.ink};font-size:13px;text-decoration:none}
        .modules-menu a:hover{background:${theme.colors.creamDeep}}
        .mobile-modules{display:flex;flex-direction:column;padding:0 24px}
        .mobile-modules a{padding:8px 0;color:${theme.colors.muted};font-size:13px;text-decoration:none}
        @media(min-width:1001px) and (max-width:1180px){
          .navbar{padding:0 10px 0 16px}
          .nav-links{gap:13px}
          .nav-link{font-size:13px}
          .nav-actions{gap:12px}
        }
        @media(max-width:1000px){
          .navbar-wrap{width:calc(100% - 32px);height:66px;top:18px;margin-bottom:18px}
          .navbar{padding:0 12px}
          .nav-links,.nav-actions{display:none}
          .mobile-menu-toggle{display:grid;width:40px;height:40px;place-items:center;border:1px solid rgba(4,59,45,.12);border-radius:50%;background:${theme.colors.white};color:${theme.colors.forest};cursor:pointer}
          .mobile-menu{position:absolute;top:calc(100% + 10px);right:0;left:0;display:flex;flex-direction:column;gap:3px;max-height:calc(100dvh - 110px);overflow:auto;padding:12px;border-radius:22px;background:${theme.colors.white};box-shadow:0 15px 35px rgba(12,37,28,.13)}
          .mobile-menu>div>a{display:flex;flex:none;min-height:40px;align-items:center;justify-content:space-between;padding:0 12px;color:${theme.colors.ink};font-size:14px;text-decoration:none}
          .mobile-demo{flex:none;min-height:44px;margin-top:6px;font-size:14px}
          .mobile-modules{flex:none}
        }
        .navbar{border:1px solid rgba(255,255,255,.9);background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(249,243,231,.92));box-shadow:${theme.effects.surface};animation:nav-in .7s cubic-bezier(.2,.8,.2,1) both}
        .nav-link{cursor:pointer;transition:transform .25s ease,color .25s ease,box-shadow .25s ease}
        .nav-link:hover{transform:translateY(-2px)}
        .nav-link-active,.nav-link-active:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 2px 0 #02261d,0 4px 8px rgba(4,59,45,.18)}
        .demo-button{cursor:pointer;box-shadow:${theme.effects.button};transition:transform .2s ease,box-shadow .2s ease}
        .demo-button:hover{transform:translateY(-2px);box-shadow:${theme.effects.buttonHover}}
        .demo-button:active{transform:translateY(2px);box-shadow:${theme.effects.buttonPressed}}
        .demo-button svg{transition:transform .2s ease}
        .demo-button:hover svg{transform:translateX(4px)}
        .brand-lockup,.mobile-menu-toggle,.mobile-menu a,.language-button{cursor:pointer}
        .language{position:relative}
        .language-menu{position:absolute;top:calc(100% + 14px);inset-inline-end:0;display:flex;flex-direction:column;min-width:140px;padding:6px;border-radius:14px;background:${theme.colors.white};box-shadow:0 2px 0 rgba(186,145,61,.2),0 10px 20px rgba(20,45,32,.14);animation:pop .2s ease both}
        .language-menu button,.mobile-lang button{border:0;border-radius:9px;padding:8px 12px;background:transparent;color:${theme.colors.ink};font:inherit;font-size:13px;cursor:pointer;text-align:start}
        .language-menu button:hover{background:${theme.colors.creamDeep}}
        .language-menu button[aria-pressed=true],.mobile-lang button[aria-pressed=true]{background:${theme.colors.forest};color:${theme.colors.white}}
        .mobile-lang{display:flex;gap:8px;justify-content:center;margin-top:12px}
        .mobile-menu{animation:pop .2s ease both}
        [dir=rtl] .demo-button svg{transform:scaleX(-1)}
        [dir=rtl] .demo-button:hover svg{transform:scaleX(-1) translateX(4px)}
        [dir=rtl] .nav-link{letter-spacing:0}
        @keyframes nav-in{from{opacity:0;transform:translateY(-24px)}}
        @keyframes pop{from{opacity:0;transform:translateY(-6px)}}
        @media(prefers-reduced-motion:reduce){.navbar,.language-menu,.mobile-menu,.modules-menu>div{animation:none}}
      `,
        }}
      />
      <nav className="navbar" aria-label="Main navigation">
        <BrandMark />

        <div className="nav-links">
          {links.map((link, i) =>
            link.modules ? (
              <div
                key={link.label}
                className="modules-item"
                onMouseEnter={() => setModulesOpen(true)}
                onMouseLeave={() => setModulesOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setModulesOpen(false);
                }}
                onKeyDown={(e) => e.key === "Escape" && setModulesOpen(false)}
              >
                <button type="button" className={`nav-link${pathname === link.href ? " nav-link-active" : ""}`} aria-expanded={modulesOpen} onClick={() => setModulesOpen(true)}>
                  {t.nav[i]}
                  <ChevronDown />
                </button>
                {modulesOpen && (
                  <div className="modules-menu">
                    <div>{moduleLinks}</div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.label} href={link.href} className={`nav-link${pathname === link.href ? " nav-link-active" : ""}`}>
                {t.nav[i]}
                {link.dropdown && <ChevronDown />}
              </Link>
            ),
          )}
        </div>

        <div className="nav-actions">
          <div
            className="language"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setLangOpen(false);
            }}
            onKeyDown={(e) => e.key === "Escape" && setLangOpen(false)}
          >
            <button className="language-button" type="button" aria-expanded={langOpen} onClick={() => setLangOpen((open) => !open)}>
              <Globe2 />
              <span>{t.language}</span>
              <ChevronDown />
            </button>
            {langOpen && <div className="language-menu">{options}</div>}
          </div>
          <Link className="demo-button nav-demo" href="/contact">
            {t.demo} <ArrowRight />
          </Link>
        </div>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {menuOpen && (
          <div className="mobile-menu">
            {links.map((link, i) => (
              <div key={link.label} style={{ display: "contents" }}>
                <Link href={link.href} onClick={() => setMenuOpen(false)}>
                  {t.nav[i]}
                </Link>
                {link.modules && <div className="mobile-modules">{moduleLinks}</div>}
              </div>
            ))}
            <Link className="demo-button mobile-demo" href="/contact" onClick={() => setMenuOpen(false)}>
              {t.demo} <ArrowRight size={17} />
            </Link>
            <div className="mobile-lang">{options}</div>
          </div>
        )}
      </nav>
    </header>
  );
}