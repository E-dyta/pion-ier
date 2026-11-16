"use client";

import Image from "next/image";
import { useState } from "react";
import { locales, type Dictionary, type Locale } from "@/i18n/config";
import { images } from "@/lib/images";
import "./Header.css";

type Props = {
  lang: Locale;
  t: Dictionary["header"];
  ids: Dictionary["ids"];
};

export default function Header({ lang, t, ids }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const nav = [
    { href: `#${ids.about}`, label: t.nav.about },
    { href: `#${ids.audience}`, label: t.nav.audience },
    { href: `#${ids.cooperation}`, label: t.nav.cooperation },
    { href: `#${ids.solution}`, label: t.nav.solution },
    { href: `#${ids.results}`, label: t.nav.results },
  ];

  return (
    <header className="header">
      <div className="header__inner container">
        <a href={`#${ids.top}`} className="header__logo" aria-label={t.home} onClick={close}>
          <Image src={images.logo.src} alt="" width={images.logo.width} height={images.logo.height} priority />
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
          <span className="header__toggle-bars" aria-hidden="true" />
        </button>

        <nav id="main-nav" className="header__nav" data-open={open} aria-label={t.navLabel}>
          <ul className="header__list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="header__link" onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="header__actions">
            {/* Plain links on purpose: each language has its own root layout (<html lang>), so switching is a full page load. */}
            <ul className="header__lang" aria-label={t.languageLabel}>
              {locales.map((l) => (
                <li key={l.code}>
                  <a
                    href={l.path}
                    className="header__lang-link"
                    hrefLang={l.code}
                    lang={l.code}
                    aria-label={l.name}
                    aria-current={l.code === lang ? "true" : undefined}
                  >
                    {l.short}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`#${ids.contact}`} className="btn btn--sm header__cta" onClick={close}>
              {t.cta}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
