"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AdviceLink } from "@/components/advice-link";

const navLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#planes", label: "Planes" },
  { href: "/#proceso", label: "Cómo trabajamos" },
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 881px)");
    function closeMenu() { setMenuOpen(false); }
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("keydown", handleKey);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={menuOpen ? "site-header site-header--open" : "site-header"}
      onClick={event => {
        if (event.target === event.currentTarget) setMenuOpen(false);
      }}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="Impulso Marketing Studio, inicio" onClick={() => setMenuOpen(false)}>
          <span className="brand__mark-wrap"><Image width={56} height={56} src="/assets/impulso-circular.svg" alt="" /></span>
          <span className="brand__wordmark">Impulso{" "}<span>Marketing Studio</span></span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>

        <AdviceLink placement="header" />

        <button ref={toggle} type="button" className="menu-toggle" aria-controls="menu-movil" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-menu" id="menu-movil" aria-label="Navegación móvil">
          {navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</Link>)}
          <AdviceLink placement="header_mobile" />
        </nav>
      )}
    </header>
  );
}
