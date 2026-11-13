"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/lib/images";
import "./Header.css";

const nav = [
  { href: "#o-projekcie", label: "O projekcie" },
  { href: "#zastosowania", label: "Zastosowania" },
  { href: "#wspolpraca", label: "Współpraca" },
  { href: "#rozwiazanie", label: "Rozwiązanie" },
  { href: "#rezultaty", label: "Rezultaty" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="header__inner container">
        <a href="#top" className="header__logo" aria-label="PION.ier — strona główna" onClick={close}>
          <Image src={images.logo.src} alt="" width={images.logo.width} height={images.logo.height} priority />
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Zamknij menu" : "Otwórz menu"}</span>
          <span className="header__toggle-bars" aria-hidden="true" />
        </button>

        <nav id="main-nav" className="header__nav" data-open={open} aria-label="Główna nawigacja">
          <ul className="header__list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="header__link" onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#kontakt" className="btn btn--sm header__cta" onClick={close}>
            Zostań partnerem
          </a>
        </nav>
      </div>
    </header>
  );
}
