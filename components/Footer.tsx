import Image from "next/image";
import Link from "next/link";

const WA = `https://wa.me/573008550039?text=${encodeURIComponent("Hola Armonía Medical, quiero agendar una consulta personalizada")}`;

export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t border-[rgba(201,168,76,0.15)] px-8 py-10"
      style={{ background: "#F2ECD8" }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/logo.jpg" alt="Logo" width={36} height={36}
              className="rounded-full object-cover border border-[rgba(201,168,76,0.3)]" />
            <span className="f-serif text-[0.85rem] tracking-[0.18em] text-[--gold-dark]">
              Armonía Medical
            </span>
          </div>
          <p className="f-sans text-[0.65rem] leading-loose text-[--ink-60] max-w-xs">
            Líderes en Pérdida de Peso, Moldeamiento Corporal y Rejuvenecimiento Facial en Colombia.
          </p>
        </div>

        {/* Links */}
        <div>
          <p className="f-sans text-[0.55rem] tracking-[0.3em] uppercase text-[--gold] mb-4">Navegación</p>
          <div className="flex flex-col gap-2">
            {[
              { href: "/",             label: "Inicio" },
              { href: "/tratamientos", label: "Tratamientos" },
              { href: "/nosotros",     label: "Nosotros" },
              { href: "/contacto",     label: "Contacto" },
            ].map(l => (
              <Link key={l.href} href={l.href}
                className="f-sans text-[0.65rem] text-[--ink-60] hover:text-[--gold] transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Sedes */}
        <div>
          <p className="f-sans text-[0.55rem] tracking-[0.3em] uppercase text-[--gold] mb-4">Sedes</p>
          <div className="flex flex-col gap-4">
            {[
              { ciudad: "Barranquilla", dir: "Cll 92 N 49C-102" },
              { ciudad: "Santa Marta",  dir: "Cll 18 No 20-104" },
            ].map((s, i) => (
              <div key={i}>
                <p className="f-sans text-[0.65rem] text-[--ink] font-medium">{s.ciudad}</p>
                <p className="f-sans text-[0.6rem] text-[--ink-60]">{s.dir}</p>
              </div>
            ))}
          </div>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="f-sans inline-block mt-5 text-[0.58rem] tracking-[0.18em] uppercase text-white px-5 py-2.5 transition-all hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)" }}>
            Agendar por WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-[rgba(201,168,76,0.15)] pt-6 text-center">
        <p className="f-sans text-[0.5rem] tracking-[0.1em] text-[--ink-30]">
          © 2025 · Armonía Medical Esthetic · By Kary Alvarez · Barranquilla & Santa Marta
        </p>
      </div>
    </footer>
  );
}
