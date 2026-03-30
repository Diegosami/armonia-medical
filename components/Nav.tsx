"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const WA = `https://wa.me/573008550039?text=${encodeURIComponent("Hola Armonía Medical, quiero agendar una consulta personalizada")}`;

const links = [
  { href: "/",             label: "Inicio" },
  { href: "/tratamientos", label: "Tratamientos" },
  { href: "/nosotros",     label: "Nosotros" },
  { href: "/contacto",     label: "Contacto" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // Cierra el menú al cambiar de página
  useEffect(() => { setOpen(false); }, [path]);

  // Bloquea scroll cuando el menú está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-14 py-4"
        style={{ background: "#FAF8F2", borderBottom: "1px solid rgba(201,168,76,0.12)" }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Armonía Medical Esthetic"
            width={44} height={44}
            className="rounded-full object-cover border border-[rgba(201,168,76,0.35)]"
          />
          <div className="f-serif leading-tight">
            <span className="block text-xs tracking-[0.28em] uppercase text-[--gold-dark]">Armonía Medical</span>
            <span className="block text-[0.58rem] tracking-[0.18em] italic text-[--ink-60]">by Kary Alvarez</span>
          </div>
        </Link>

        {/* Links desktop */}
        <div className="hidden md:flex items-center gap-7 f-sans text-[0.58rem] tracking-[0.18em] uppercase text-[--ink-60]">
          {links.filter(l => l.href !== "/").map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`transition-colors duration-200 hover:text-[--gold] ${path === l.href ? "text-[--gold] border-b border-[--gold] pb-0.5" : ""}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Derecha: CTA + hamburguesa */}
        <div className="flex items-center gap-3">
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block f-sans text-[0.58rem] tracking-[0.18em] uppercase px-5 py-2.5 border border-[--gold] text-[--gold-dark] transition-all duration-300 hover:bg-[--gold] hover:text-white"
          >
            Agendar cita
          </a>

          {/* Hamburguesa — solo mobile */}
          <button
            onClick={() => setOpen(v => !v)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 relative z-50"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            <span
              className="block w-6 h-px transition-all duration-300 origin-center"
              style={{
                background: "var(--gold-dark)",
                transform: open ? "translateY(4px) rotate(45deg)" : "none",
              }}
            />
            <span
              className="block h-px transition-all duration-300"
              style={{
                background: "var(--gold-dark)",
                width: open ? "0" : "1.25rem",
                opacity: open ? 0 : 1,
              }}
            />
            <span
              className="block w-6 h-px transition-all duration-300 origin-center"
              style={{
                background: "var(--gold-dark)",
                transform: open ? "translateY(-4px) rotate(-45deg)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Overlay ── */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-opacity duration-300"
        style={{
          background: "rgba(14,14,14,0.4)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        }}
        onClick={() => setOpen(false)}
      />

      {/* ── Drawer mobile ── */}
      <div
        className="fixed top-0 right-0 bottom-0 z-40 md:hidden w-72 flex flex-col transition-transform duration-350 ease-[cubic-bezier(.16,1,.3,1)]"
        style={{
          background: "#FAF8F2",
          borderLeft: "1px solid rgba(201,168,76,0.15)",
          transform: open ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* Cabecera drawer */}
        <div className="px-8 pt-20 pb-8 border-b border-[rgba(201,168,76,0.12)]">
          <p className="f-sans text-[0.5rem] tracking-[0.4em] uppercase text-[--gold] mb-1">Menu</p>
          <p className="f-serif italic text-[--ink-60]" style={{ fontSize: "1.1rem" }}>Armonía Medical</p>
        </div>

        {/* Links */}
        <div className="flex flex-col px-8 py-8 gap-1 flex-1">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex items-center justify-between py-4 border-b border-[rgba(201,168,76,0.1)] last:border-0"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span
                className={`f-serif font-light transition-colors duration-200 group-hover:text-[--gold] ${path === l.href ? "text-[--gold]" : "text-[--ink]"}`}
                style={{ fontSize: "1.4rem" }}
              >
                {l.label}
              </span>
              <span className="text-[--gold]/40 group-hover:text-[--gold] transition-colors duration-200 text-sm">→</span>
            </Link>
          ))}
        </div>

        {/* CTA inferior */}
        <div className="px-8 pb-10">
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="f-sans block text-center text-[0.62rem] tracking-[0.22em] uppercase font-semibold text-white py-4 transition-all hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
              clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
              boxShadow: "0 6px 20px rgba(201,168,76,0.25)",
            }}
          >
            Agendar cita
          </a>
          <p className="f-sans text-[0.52rem] tracking-[0.2em] uppercase text-center text-[--gold]/40 mt-4">
            Barranquilla · Santa Marta
          </p>
        </div>
      </div>
    </>
  );
}
