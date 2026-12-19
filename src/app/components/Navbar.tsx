"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Globe2, Menu, X } from "lucide-react";

const text = {
  en: {
    nav: ["Home", "Modules", "Features", "Pricing", "About Us", "Contact"],
    modules: ["Sales & Invoicing", "Inventory Management", "Purchasing & Vendors", "Accounting & Finance"],
    language: "English",
    demo: "Book a Demo",
    brand: "Zakhira",
  },
  ar: {
    nav: ["الرئيسية", "الوحدات", "المميزات", "الأسعار", "من نحن", "اتصل بنا"],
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

// NOTE: links ka order text.nav ke order se match hona chahiye
const links = [
  { label: "Home", href: "/" },
  { label: "Modules", href: "/modules", modules: true },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/prices" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ---- Shared class names ----
const popAnim = "animate-[pop_.2s_ease_both] motion-reduce:animate-none";
const dropdownBox =
  "rounded-[14px] bg-white p-1.5 shadow-[0_2px_0_rgba(186,145,61,.2),0_10px_20px_rgba(20,45,32,.14)]";
const demoBtn =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-forest to-[#0b624a] font-semibold text-white no-underline cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_3px_0_#02261d,0_7px_12px_rgba(4,59,45,.2)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_4px_0_#02261d,0_10px_16px_rgba(4,59,45,.22)] active:translate-y-0.5 active:shadow-[inset_0_1px_0_rgba(255,255,255,.3),0_1px_0_#02261d,0_3px_6px_rgba(4,59,45,.2)]";
const arrowCls =
  "size-[15px] transition-transform duration-200 ltr:group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1";

function navLinkCls(active: boolean) {
  return [
    "inline-flex cursor-pointer items-center gap-1 whitespace-nowrap py-[7px] text-sm font-[550] no-underline transition-[transform,color,box-shadow] duration-200 hover:-translate-y-0.5 min-[1001px]:max-[1180px]:text-[13px]",
    active
      ? "rounded-full bg-forest px-[15px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_2px_0_#02261d,0_4px_8px_rgba(4,59,45,.18)] hover:text-white"
      : "text-ink hover:text-green",
  ].join(" ");
}

function BrandMark() {
  return (
    <Link className="inline-flex cursor-pointer items-center no-underline" href="/" aria-label="Zakhira home">
      <span className="flex h-10 items-center">
        <svg className="block h-10 w-[102px]" viewBox="0 0 2048 807" role="img" aria-label="Zakhira Logo" preserveAspectRatio="xMidYMid meet">
          <path
            fill="#123C32"
            d="M298 696 L179 707 L163 728 L126 791 L274 791 L280 784 Z M837 460 L832 466 L782 611 L783 625 L826 775 L833 791 L935 791 Z M1761 376 L1759 376 L1757 380 L1668 757 L1666 757 L1662 748 L1627 628 L1622 622 L1531 622 L1578 776 L1578 781 L1585 791 L1759 791 L1765 785 L1813 594 L1816 575 L1775 421 Z M1779 359 L1819 495 L1871 652 L1870 656 L1824 657 L1819 661 L1801 732 L1897 734 L1904 744 L1918 785 L1924 791 L2032 791 L1903 418 L1900 414 L1801 367 Z M238 340 L146 376 L28 427 L24 432 L22 440 L22 523 L44 516 L156 469 Z M318 309 L269 330 L263 337 L18 733 L15 740 L15 791 L101 791 L106 787 L318 444 Z M427 302 L424 307 L320 712 L301 779 L300 791 L405 791 L408 787 L469 535 L465 499 Z M1505 238 L1504 330 L1507 338 L1556 361 L1571 366 L1579 375 L1581 389 L1580 503 L1574 509 L1505 509 L1505 603 L1614 601 L1627 592 L1676 529 L1678 522 L1678 386 L1645 320 L1637 307 L1625 294 L1612 286 Z M551 216 L458 255 L451 261 L452 282 L504 606 L506 630 L469 631 L466 633 L444 725 L520 725 L523 729 L532 788 L535 791 L625 791 L569 345 L564 318 L564 306 L559 279 L555 236 Z M1388 184 L1388 788 L1391 791 L1483 791 L1487 785 L1486 234 L1484 229 L1480 226 Z M732 136 L637 178 L632 183 L630 191 L633 791 L730 791 L733 782 Z M1222 107 L1222 207 L1227 216 L1240 220 L1244 227 L1244 690 L1242 693 L1223 693 L1222 787 L1225 791 L1368 791 L1368 699 L1364 695 L1347 694 L1343 688 L1343 267 L1347 266 L1368 274 L1368 177 L1360 171 Z M1106 50 L1106 400 L1038 402 L1038 517 L1106 518 L1106 791 L1204 791 L1204 105 L1201 97 Z M952 42 L832 93 L822 101 L817 109 L774 250 L774 255 L764 283 L764 288 L755 312 L751 332 L751 612 L753 612 L772 555 Z M1020 15 L980 32 L972 42 L930 161 L924 185 L923 677 L949 785 L953 791 L1017 791 L1020 785 Z"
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

  const options = (btnCls: string) =>
    (["en", "ar"] as const).map((code) => (
      <button
        key={code}
        type="button"
        lang={code}
        aria-pressed={lang === code}
        className={btnCls}
        onClick={() => {
          setLang(code);
          setLangOpen(false);
          setMenuOpen(false);
        }}
      >
        {text[code].language}
      </button>
    ));

  const moduleLinks = (cls: string) =>
    t.modules.map((name) => (
      <Link
        key={name}
        href="/modules"
        className={cls}
        onClick={() => {
          setModulesOpen(false);
          setMenuOpen(false);
        }}
      >
        {name}
      </Link>
    ));

  return (
    <header className="relative top-3.5 z-10 mx-auto mb-3.5 h-[58px] w-[min(1180px,calc(100%-40px))] max-[1000px]:top-[18px] max-[1000px]:mb-[18px] max-[1000px]:h-[66px] max-[1000px]:w-[calc(100%-32px)]">
      <nav
        className="relative flex h-full animate-[nav-in_.7s_cubic-bezier(.2,.8,.2,1)_both] items-center justify-between rounded-full border border-white/90 bg-gradient-to-b from-white/95 to-[rgba(249,243,231,.92)] ps-6 pe-3.5 shadow-[inset_0_1px_0_#fff,0_2px_0_rgba(186,145,61,.18),0_8px_18px_rgba(20,45,32,.1)] backdrop-blur-[14px] motion-reduce:animate-none max-[1000px]:ps-3 max-[1000px]:pe-3 min-[1001px]:max-[1180px]:ps-4 min-[1001px]:max-[1180px]:pe-2.5"
        aria-label="Main navigation"
      >
        <BrandMark />

        {/* ===== Desktop links ===== */}
        <div className="flex items-center gap-6 max-[1000px]:hidden min-[1001px]:max-[1180px]:gap-[13px]">
          {links.map((link, i) => {
            const active = pathname === link.href;
            return link.modules ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setModulesOpen(true)}
                onMouseLeave={() => setModulesOpen(false)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setModulesOpen(false);
                }}
                onKeyDown={(e) => e.key === "Escape" && setModulesOpen(false)}
              >
                <button
                  type="button"
                  className={navLinkCls(active)}
                  aria-expanded={modulesOpen}
                  onClick={() => setModulesOpen(true)}
                >
                  {t.nav[i]}
                  <ChevronDown className="size-[15px]" />
                </button>
                {modulesOpen && (
                  <div className="absolute start-[-12px] top-full pt-3.5">
                    <div className={`flex min-w-[220px] flex-col ${dropdownBox} ${popAnim}`}>
                      {moduleLinks("rounded-[9px] px-3 py-[9px] text-[13px] text-ink no-underline hover:bg-cream-deep")}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={link.label} href={link.href} className={navLinkCls(active)}>
                {t.nav[i]}
              </Link>
            );
          })}
        </div>

        {/* ===== Desktop actions ===== */}
        <div className="flex items-center gap-[22px] max-[1000px]:hidden min-[1001px]:max-[1180px]:gap-3">
          <div
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setLangOpen(false);
            }}
            onKeyDown={(e) => e.key === "Escape" && setLangOpen(false)}
          >
            <button
              className="inline-flex cursor-pointer items-center gap-[7px] p-0 text-sm font-[550] text-ink"
              type="button"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((open) => !open)}
            >
              <Globe2 className="size-[15px]" />
              <span>{t.language}</span>
              <ChevronDown className="size-[15px]" />
            </button>
            {langOpen && (
              <div className={`absolute end-0 top-[calc(100%+14px)] flex min-w-[140px] flex-col ${dropdownBox} ${popAnim}`}>
                {options(
                  "cursor-pointer rounded-[9px] px-3 py-2 text-start text-[13px] text-ink hover:bg-cream-deep aria-pressed:bg-forest aria-pressed:text-white aria-pressed:hover:bg-forest",
                )}
              </div>
            )}
          </div>

          <Link className={`${demoBtn} h-10 w-[142px] text-[13px]`} href="/contact">
            {t.demo} <ArrowRight className={arrowCls} />
          </Link>
        </div>

        {/* ===== Mobile toggle ===== */}
        <button
          className="hidden size-10 cursor-pointer place-items-center rounded-full border border-[rgba(4,59,45,.12)] bg-white text-forest max-[1000px]:grid"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        {/* ===== Mobile menu ===== */}
        {menuOpen && (
          <div className={`absolute inset-x-0 top-[calc(100%+10px)] flex max-h-[calc(100dvh-110px)] flex-col gap-[3px] overflow-auto rounded-[22px] bg-white p-3 shadow-[0_15px_35px_rgba(12,37,28,.13)] min-[1001px]:hidden ${popAnim}`}>
            {links.map((link, i) => (
              <div key={link.label} className="contents">
                <Link
                  href={link.href}
                  className="flex min-h-10 flex-none cursor-pointer items-center justify-between px-3 text-sm text-ink no-underline"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.nav[i]}
                </Link>
                {link.modules && (
                  <div className="flex flex-none flex-col px-6">
                    {moduleLinks("cursor-pointer py-2 text-[13px] text-muted no-underline")}
                  </div>
                )}
              </div>
            ))}
            <Link
              className={`${demoBtn} mt-1.5 min-h-11 flex-none text-sm`}
              href="/contact"
              onClick={() => setMenuOpen(false)}
            >
              {t.demo} <ArrowRight className={arrowCls} />
            </Link>
            <div className="mt-3 flex justify-center gap-2">
              {options(
                "cursor-pointer rounded-[9px] px-3 py-2 text-[13px] text-ink aria-pressed:bg-forest aria-pressed:text-white",
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}