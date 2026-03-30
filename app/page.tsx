"use client";

import Image from "next/image";
import Link from "next/link";
import RevealWrapper from "@/components/RevealWrapper";
import Footer from "@/components/Footer";

const WA = `https://wa.me/573008550039?text=${encodeURIComponent("Hola Armonía Medical, quiero agendar una consulta personalizada")}`;

/* ─── DATA ─── */
const tratamientos = [
  {
    category: "Moldeamiento Corporal",
    items: [
      { name: "Reducción de Medidas", desc: "Tecnología de punta para reducir centímetros de forma efectiva y sin cirugía, con resultados visibles desde las primeras sesiones." },
      { name: "Abdomen Plano",        desc: "Protocolo especializado que elimina grasa localizada y tonifica el abdomen para lograr el perfil que deseas." },
      { name: "Modelado de Glúteos",  desc: "Tratamiento no invasivo que levanta, tonifica y define el área glútea con equipos de última generación." },
      { name: "Reducción de Flacidez", desc: "Tecnología de radiofrecuencia y ultrasonido para tensar y reafirmar la piel en zonas de mayor laxitud." },
    ],
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80&auto=format&fit=crop&fm=webp",
    imgAlt: "Moldeamiento corporal",
  },
  {
    category: "Pérdida de Peso",
    items: [
      { name: "Programa Integral",    desc: "Plan personalizado que combina tecnología médica, nutrición y seguimiento profesional para resultados sostenibles." },
      { name: "Cavitación Ultrasónica", desc: "Elimina depósitos de grasa localizada mediante ondas de ultrasonido de alta frecuencia, sin dolor ni recuperación." },
      { name: "Drenaje Linfático",    desc: "Técnica especializada que activa el sistema linfático para eliminar toxinas, reducir retención y desinflamar." },
      { name: "Presoterapia",         desc: "Tratamiento de compresión neumática que mejora la circulación, reduce celulitis y acelera la pérdida de peso." },
    ],
    img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=900&q=80&auto=format&fit=crop&fm=webp",
    imgAlt: "Pérdida de peso",
  },
  {
    category: "Rejuvenecimiento Facial",
    items: [
      { name: "Skin Quality",         desc: "Protocolo avanzado de renovación celular que mejora textura, luminosidad y calidad general de la piel." },
      { name: "Toxina Botulínica",    desc: "Suaviza líneas de expresión con precisión milimétrica. Resultados naturales que rejuvenecen sin alterar tu esencia." },
      { name: "Ácido Hialurónico",    desc: "Relleno premium que restaura volumen, define contornos y devuelve hidratación profunda al rostro." },
      { name: "Bioestimuladores",     desc: "Activa tu propio colágeno para una piel más firme, luminosa y saludable con resultados progresivos." },
    ],
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80&auto=format&fit=crop&fm=webp",
    imgAlt: "Rejuvenecimiento facial",
  },
];

const reseñas = [
  { texto: "Los resultados son increíbles, en pocas sesiones noté la diferencia. El equipo es muy profesional y el ambiente de la clínica es de primer nivel.", autor: "Laura M.", ciudad: "Barranquilla" },
  { texto: "Llevo tres meses en el programa de pérdida de peso y he bajado 9 kilos. La atención personalizada marca la diferencia, se nota que realmente les importa.", autor: "Camila R.", ciudad: "Barranquilla" },
  { texto: "Me hice el tratamiento de rejuvenecimiento facial y quedé enamorada del resultado. Natural, elegante, exactamente lo que buscaba.", autor: "Valeria S.", ciudad: "Santa Marta" },
];

const sedes = [
  { ciudad: "Barranquilla", dir: "Cll 92 N 49C-102", tel: "+57 300 855 0039", wa: WA },
  { ciudad: "Santa Marta",  dir: "Cll 18 No 20-104", tel: "+57 300 855 0039", wa: WA },
];

const marqueeWords = [
  "Moldeamiento Corporal", "—", "Pérdida de Peso", "—",
  "Rejuvenecimiento Facial", "—", "Skin Quality", "—",
  "Abdomen Plano", "—", "Reducción de Medidas", "—",
  "Moldeamiento Corporal", "—", "Pérdida de Peso", "—",
  "Rejuvenecimiento Facial", "—", "Skin Quality", "—",
  "Abdomen Plano", "—", "Reducción de Medidas", "—",
];

/* ═══════════════════ PÁGINA ═══════════════════ */
export default function Page() {
  return (
    <>


      {/* ╔═══════════════════════════════╗
          ║         H E R O               ║
          ╚═══════════════════════════════╝ */}
      <section className="relative z-10 min-h-screen flex flex-col lg:flex-row">

        {/* Columna izquierda — texto */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-16 pt-32 pb-16 lg:pt-0 max-w-2xl"
          style={{
            background: "linear-gradient(135deg, #FAF8F2 0%, #F2ECD8 100%)",
          }}>

          <RevealWrapper>
            <div className="ornament mb-7 max-w-[260px]">
              <span className="f-sans text-[0.52rem] tracking-[0.5em] uppercase text-[--gold] whitespace-nowrap px-3">
                Clinica Estetica Premium
              </span>
            </div>
          </RevealWrapper>

          <RevealWrapper delay={1}>
            <p className="f-sans text-[0.6rem] tracking-[0.35em] uppercase text-[--ink-60] mb-3">
              Barranquilla  ·  Santa Marta
            </p>
            <h1 className="f-serif font-light leading-[0.97] mb-5"
              style={{ fontSize: "clamp(3.2rem, 7vw, 5.8rem)" }}>
              Armon&iacute;a<br />
              <em className="gold-text">Medical</em><br />
              <span style={{ fontSize: "clamp(2rem,4.5vw,3.6rem)" }}>Esthetic</span>
            </h1>
            <p className="f-serif italic text-[--ink-60] mb-5 tracking-wide"
              style={{ fontSize: "clamp(0.95rem,2vw,1.25rem)" }}>
              by Kary Alvarez
            </p>
          </RevealWrapper>

          <RevealWrapper delay={2}>
            <div className="w-12 h-px bg-[--gold] mb-6" />
            <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] max-w-sm mb-2">
              L&iacute;deres en P&eacute;rdida de Peso,<br />
              Moldeamiento Corporal y<br />
              Rejuvenecimiento Facial.
            </p>
          </RevealWrapper>

          <RevealWrapper delay={3}>
            <div className="flex flex-wrap gap-3 mt-8">
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="shine-btn f-sans inline-flex items-center gap-2.5 text-[0.65rem] tracking-[0.2em] uppercase font-semibold text-white px-8 py-4 transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                  clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
                  boxShadow: "0 6px 28px rgba(201,168,76,0.3)",
                }}>
                <WAIcon /> Reservar cita
              </a>
              <a href="#tratamientos"
                className="f-sans text-[0.65rem] tracking-[0.2em] uppercase px-8 py-4 border border-[rgba(201,168,76,0.4)] text-[--gold-dark] transition-all duration-300 hover:border-[--gold] hover:bg-[rgba(201,168,76,0.06)]"
                style={{ clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)" }}>
                Ver tratamientos
              </a>
            </div>
          </RevealWrapper>

          {/* Stats fila */}
          <RevealWrapper delay={4}>
            <div className="mt-12 pt-10 border-t border-[rgba(201,168,76,0.2)] flex gap-10 flex-wrap">
              {[
                { n: "4.8",  s: "estrellas", l: "Google Maps" },
                { n: "+157", s: "reseñas",   l: "verificadas" },
                { n: "+5K",  s: "pacientes", l: "felices" },
                { n: "2",    s: "sedes",     l: "en Colombia" },
              ].map((b, i) => (
                <div key={i}>
                  <p className="f-serif font-semibold leading-none text-[--gold]" style={{ fontSize: "2rem" }}>{b.n}</p>
                  <p className="f-sans text-[0.52rem] tracking-[0.15em] uppercase text-[--ink-60] mt-1">{b.s}</p>
                  <p className="f-sans text-[0.48rem] tracking-[0.12em] uppercase text-[--ink-30]">{b.l}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>

        {/* Columna derecha — imagen hero */}
        <div className="relative flex-1 min-h-[50vh] lg:min-h-screen overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1200&q=80&auto=format&fit=crop&fm=webp"
            alt="Clinica estetica premium"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay gradiente */}
          <div className="absolute inset-0"
            style={{ background: "linear-gradient(to right, rgba(250,248,242,0.6) 0%, rgba(250,248,242,0) 40%)" }} />
          {/* Overlay lateral izquierdo para blend */}
          <div className="absolute left-0 top-0 bottom-0 w-24"
            style={{ background: "linear-gradient(to right, #F2ECD8, transparent)" }} />

          {/* Badge sobre imagen */}
          <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-sm border border-[rgba(201,168,76,0.3)] px-5 py-4 max-w-[180px]"
            style={{ clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)" }}>
            <p className="f-serif text-[--gold] font-semibold" style={{ fontSize: "1.6rem" }}>4.8 ★</p>
            <p className="f-sans text-[0.52rem] tracking-[0.15em] uppercase text-[--ink-60] mt-0.5">+157 reseñas Google</p>
          </div>
        </div>

        {/* Scroll down */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-1.5">
          <span className="f-sans text-[0.45rem] tracking-[0.35em] uppercase text-[--gold]/60">Descubrir</span>
          <div className="w-px h-9 bg-[--gold]/40 scroll-arrow" />
        </div>
      </section>


      {/* ╔═══════════════════════════════╗
          ║        M A R Q U E E          ║
          ╚═══════════════════════════════╝ */}
      <div className="relative z-10 border-y border-[rgba(201,168,76,0.2)] py-3.5 overflow-hidden"
        style={{ background: "linear-gradient(90deg, var(--cream-2), var(--cream), var(--cream-2))" }}>
        <div className="marquee-track">
          {marqueeWords.map((w, i) => (
            <span key={i} className="f-sans text-[0.55rem] tracking-[0.35em] uppercase text-[--gold-dark] px-6 whitespace-nowrap">
              {w}
            </span>
          ))}
        </div>
      </div>


      {/* ╔═══════════════════════════════╗
          ║   T R A T A M I E N T O S     ║
          ╚═══════════════════════════════╝ */}
      <section id="tratamientos" className="relative z-10 py-28">

        <RevealWrapper className="text-center px-6 mb-20">
          <div className="ornament max-w-xs mx-auto mb-5">
            <span className="f-sans text-[0.52rem] tracking-[0.48em] uppercase text-[--gold] px-4 whitespace-nowrap">
              Especialidades
            </span>
          </div>
          <h2 className="f-serif font-light leading-tight" style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)" }}>
            Nuestros <em className="gold-text">Tratamientos</em>
          </h2>
          <p className="f-sans text-[0.76rem] leading-loose text-[--ink-60] max-w-lg mx-auto mt-4">
            Tres &aacute;reas de especialidad con protocolos dise&ntilde;ados individualmente
            para cada paciente y sus objetivos espec&iacute;ficos.
          </p>
        </RevealWrapper>

        {tratamientos.map((t, ti) => (
          <div key={ti} id={`tratamiento-${ti}`} className={`relative ${ti % 2 === 1 ? "bg-[#F2ECD8]" : ""}`}>

            {/* ── Cabecera de categoría ── */}
            <div className="max-w-6xl mx-auto px-6 md:px-14">
              <RevealWrapper>
                <div className={`flex flex-col lg:flex-row gap-12 items-start py-20 ${ti % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>

                  {/* Imagen de la categoría */}
                  <div className="w-full lg:w-2/5 flex-shrink-0">
                    <div className="relative h-72 md:h-80 overflow-hidden"
                      style={{
                        clipPath: ti % 2 === 0
                          ? "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)"
                          : "polygon(24px 0, 100% 0, 100% 100%, 0 100%, 0 24px)",
                      }}>
                      <Image
                        src={t.img}
                        alt={t.imgAlt}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0"
                        style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(14,14,14,0.5) 100%)" }} />
                      {/* Label sobre imagen */}
                      <div className="absolute bottom-5 left-5">
                        <span className="f-sans text-[0.55rem] tracking-[0.3em] uppercase text-white/70 block mb-1">
                          Especialidad
                        </span>
                        <span className="f-serif text-white font-light" style={{ fontSize: "1.5rem" }}>
                          {t.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Lista de tratamientos */}
                  <div className="flex-1">
                    <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-3">
                      {String(ti + 1).padStart(2, "0")} / 03
                    </p>
                    <h3 className="f-serif font-light mb-6 leading-tight"
                      style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>
                      {t.category}
                    </h3>
                    <div className="w-8 h-px bg-[--gold] mb-8" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {t.items.map((item, ii) => (
                        <div key={ii}
                          className="border-l-2 border-[rgba(201,168,76,0.3)] pl-4 py-1 transition-all duration-300 hover:border-[--gold]">
                          <h4 className="f-serif text-[--gold-dark] mb-1.5 leading-snug"
                            style={{ fontSize: "1.1rem" }}>
                            {item.name}
                          </h4>
                          <p className="f-sans text-[0.69rem] leading-loose text-[--ink-60]">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    <a href={WA} target="_blank" rel="noopener noreferrer"
                      className="f-sans inline-block mt-8 text-[0.6rem] tracking-[0.22em] uppercase border border-[rgba(201,168,76,0.4)] text-[--gold-dark] px-7 py-3 transition-all duration-300 hover:bg-[--gold]/8 hover:border-[--gold]">
                      Consultar este tratamiento
                    </a>
                  </div>
                </div>
              </RevealWrapper>
            </div>

            {/* Separador entre categorías */}
            {ti < tratamientos.length - 1 && (
              <div className="flex items-center gap-4 px-14 pb-4 max-w-6xl mx-auto">
                <div className="flex-1 h-px bg-[rgba(201,168,76,0.15)]" />
              </div>
            )}
          </div>
        ))}
      </section>


      {/* ╔═══════════════════════════════╗
          ║      N O S O T R O S          ║
          ╚═══════════════════════════════╝ */}
      <section id="nosotros" className="relative z-10 py-28 px-6 md:px-14"
        style={{ background: "linear-gradient(160deg, var(--cream-2) 0%, var(--cream) 100%)" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Texto */}
          <div>
            <RevealWrapper>
              <div className="ornament max-w-[240px] mb-6">
                <span className="f-sans text-[0.52rem] tracking-[0.48em] uppercase text-[--gold] px-4 whitespace-nowrap">
                  Qui&eacute;nes somos
                </span>
              </div>
              <h2 className="f-serif font-light leading-tight mb-6"
                style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
                Arte &amp; <em className="gold-text">Medicina</em>
              </h2>
            </RevealWrapper>

            <RevealWrapper delay={1}>
              <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] mb-5">
                En Armon&iacute;a Medical Esthetic creemos que la belleza es el
                reflejo de tu bienestar interior. Combinamos tecnolog&iacute;a de vanguardia
                con un enfoque profundamente humano para que cada visita sea una
                experiencia transformadora.
              </p>
              <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] mb-8">
                Nuestro equipo, liderado por Kary Alvarez, lleva a&ntilde;os perfeccionando
                el arte de la medicina est&eacute;tica con protocolos avalados
                internacionalmente y productos 100% certificados. Presente en
                Barranquilla y Santa Marta.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={2}>
              <div className="border-l-2 border-[--gold] pl-6 mb-8">
                <p className="f-serif italic text-[--gold]" style={{ fontSize: "1.9rem" }}>Kary Alvarez</p>
                <p className="f-sans text-[0.55rem] tracking-[0.2em] uppercase text-[--ink-60] mt-1">
                  Directora M&eacute;dica · Armon&iacute;a Medical Esthetic
                </p>
              </div>
            </RevealWrapper>

            <RevealWrapper delay={3}>
              <div className="grid grid-cols-2 gap-3">
                {["Resultados naturales", "Productos certificados", "Diagn&oacute;stico personalizado", "Tecnolog&iacute;a de vanguardia"].map((p, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className="w-1 h-1 rounded-full bg-[--gold] flex-shrink-0" />
                    <span className="f-sans text-[0.68rem] text-[--ink-60]" dangerouslySetInnerHTML={{ __html: p }} />
                  </div>
                ))}
              </div>
            </RevealWrapper>
          </div>

          {/* Grid de stats */}
          <div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "+8",   l1: "Años de",        l2: "experiencia" },
                { n: "4.8",  l1: "Estrellas",       l2: "Google Maps" },
                { n: "+157", l1: "Reseñas",         l2: "verificadas" },
                { n: "100%", l1: "Productos",       l2: "certificados" },
              ].map((s, i) => (
                <RevealWrapper key={i} delay={([1,2,3,4][i] as 1|2|3|4)}>
                  <div className="stat-card p-7 text-center card-lift">
                    <p className="f-serif font-light text-[--gold] leading-none" style={{ fontSize: "2.6rem" }}>{s.n}</p>
                    <p className="f-sans text-[0.55rem] tracking-[0.15em] uppercase text-[--ink-60] mt-2">{s.l1}</p>
                    <p className="f-sans text-[0.5rem] tracking-[0.12em] uppercase text-[--ink-30]">{s.l2}</p>
                  </div>
                </RevealWrapper>
              ))}
            </div>

            {/* Imagen pequeña debajo de stats */}
            <RevealWrapper delay={3}>
              <div className="relative mt-4 h-48 overflow-hidden"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%)" }}>
                <Image
                  src="https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=900&q=80&auto=format&fit=crop&fm=webp"
                  alt="Equipo medico estetico"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[rgba(201,168,76,0.15)]" />
              </div>
            </RevealWrapper>
          </div>
        </div>
      </section>


      {/* ╔═══════════════════════════════╗
          ║     R E S U L T A D O S       ║
          ╚═══════════════════════════════╝ */}
      <section id="resultados" className="relative z-10 py-28 px-6 md:px-14">
        <RevealWrapper className="text-center mb-16">
          <div className="ornament max-w-xs mx-auto mb-5">
            <span className="f-sans text-[0.52rem] tracking-[0.48em] uppercase text-[--gold] px-4 whitespace-nowrap">
              Por que elegirnos
            </span>
          </div>
          <h2 className="f-serif font-light leading-tight" style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)" }}>
            Lo que nos hace <em className="gold-text">diferentes</em>
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              num: "01",
              title: "Diagnóstico real",
              desc: "Cada paciente recibe una evaluación completa antes de iniciar cualquier protocolo. Sin tratamientos genéricos, solo planes diseñados para ti.",
              img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80&auto=format&fit=crop&fm=webp",
            },
            {
              num: "02",
              title: "Tecnología certificada",
              desc: "Equipos de última generación con aval internacional. Los mismos estándares de las mejores clínicas del mundo, en Colombia.",
              img: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80&auto=format&fit=crop&fm=webp",
            },
            {
              num: "03",
              title: "Seguimiento continuo",
              desc: "Tu transformación no termina al salir de la clínica. Hacemos seguimiento de tus resultados para garantizar que se mantengan en el tiempo.",
              img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80&auto=format&fit=crop&fm=webp",
            },
          ].map((c, i) => (
            <RevealWrapper key={i} delay={([1,2,3][i] as 1|2|3)}>
              <div className="group bg-white border border-[rgba(201,168,76,0.12)] overflow-hidden card-lift">
                {/* Imagen */}
                <div className="relative h-48 overflow-hidden">
                  <Image src={c.img} alt={c.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(14,14,14,0.35)]" />
                  {/* Número */}
                  <span className="absolute top-4 right-4 f-serif text-white/30 font-light"
                    style={{ fontSize: "2.8rem", lineHeight: 1 }}>{c.num}</span>
                </div>
                {/* Contenido */}
                <div className="p-6">
                  <div className="w-6 h-px bg-[--gold] mb-4" />
                  <h3 className="f-serif text-[--gold-dark] mb-3 leading-snug" style={{ fontSize: "1.2rem" }}>
                    {c.title}
                  </h3>
                  <p className="f-sans text-[0.71rem] leading-loose text-[--ink-60]">{c.desc}</p>
                </div>
                {/* Borde inferior animado */}
                <div className="h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ background: "linear-gradient(to right, var(--gold-dark), var(--gold-light), var(--gold-dark))" }} />
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>


      {/* ╔═══════════════════════════════╗
          ║       R E S E Ñ A S           ║
          ╚═══════════════════════════════╝ */}
      <section id="resenas" className="relative z-10 py-28 px-6 md:px-14"
        style={{ background: "linear-gradient(160deg, var(--cream-2) 0%, var(--cream) 100%)" }}>

        <RevealWrapper className="text-center mb-16">
          <div className="ornament max-w-xs mx-auto mb-5">
            <span className="f-sans text-[0.52rem] tracking-[0.48em] uppercase text-[--gold] px-4 whitespace-nowrap">
              Testimonios
            </span>
          </div>
          <h2 className="f-serif font-light leading-tight" style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)" }}>
            Historias <em className="gold-text">reales</em>
          </h2>
          <p className="f-sans text-[0.75rem] leading-loose text-[--ink-60] mt-4 max-w-sm mx-auto">
            Nuestros resultados hablan por s&iacute; solos. M&aacute;s de 157 pacientes avalan
            nuestro trabajo en Google Maps.
          </p>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reseñas.map((r, i) => (
            <RevealWrapper key={i} delay={([1,2,3][i] as 1|2|3)}>
              <div className="relative bg-white border border-[rgba(201,168,76,0.12)] p-8 h-full card-lift">
                <span className="absolute top-4 right-6 f-serif text-[rgba(201,168,76,0.08)] select-none"
                  style={{ fontSize: "5rem", lineHeight: 1 }}>"</span>
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-[--gold-light] text-[0.8rem]">★</span>
                  ))}
                </div>
                <p className="f-serif italic text-[--ink]/75 leading-relaxed mb-5 relative z-10"
                  style={{ fontSize: "1.05rem" }}>
                  "{r.texto}"
                </p>
                <div className="w-6 h-px bg-[--gold]/40 mb-3" />
                <p className="f-sans text-[0.58rem] tracking-[0.2em] uppercase text-[--gold-dark]">
                  {r.autor} · {r.ciudad}
                </p>
              </div>
            </RevealWrapper>
          ))}
        </div>

        {/* Google verification badge */}
        <RevealWrapper className="text-center mt-10">
          <div className="inline-flex items-center gap-4 bg-white border border-[rgba(201,168,76,0.15)] px-6 py-3.5">
            <div className="w-8 h-8 rounded-full bg-[--gold-pale] flex items-center justify-center flex-shrink-0">
              <span className="text-[--gold-dark] font-bold text-sm" style={{ fontFamily: "sans-serif" }}>G</span>
            </div>
            <div className="text-left">
              <p className="f-sans text-[0.6rem] tracking-[0.15em] uppercase text-[--gold-dark] font-medium">Verificado en Google Maps</p>
              <p className="f-sans text-[0.52rem] text-[--ink-60] mt-0.5">4.8 estrellas · 157 rese&ntilde;as reales</p>
            </div>
          </div>
        </RevealWrapper>
      </section>


      {/* ╔═══════════════════════════════╗
          ║          S E D E S            ║
          ╚═══════════════════════════════╝ */}
      <section id="sedes" className="relative z-10 py-28 px-6 md:px-14">
        <RevealWrapper className="text-center mb-16">
          <div className="ornament max-w-xs mx-auto mb-5">
            <span className="f-sans text-[0.52rem] tracking-[0.48em] uppercase text-[--gold] px-4 whitespace-nowrap">
              D&oacute;nde encontrarnos
            </span>
          </div>
          <h2 className="f-serif font-light leading-tight" style={{ fontSize: "clamp(2.2rem,5vw,3.6rem)" }}>
            Nuestras <em className="gold-text">Sedes</em>
          </h2>
        </RevealWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {sedes.map((s, i) => (
            <RevealWrapper key={i} delay={([1,2][i] as 1|2)}>
              <div className="bg-white border border-[rgba(201,168,76,0.12)] p-10 card-lift text-center">
                {/* Número */}
                <p className="f-sans text-[0.5rem] tracking-[0.4em] uppercase text-[--gold] mb-4">
                  Sede {String(i + 1).padStart(2, "0")}
                </p>
                {/* Ciudad */}
                <h3 className="f-serif font-light mb-2" style={{ fontSize: "2.2rem" }}>{s.ciudad}</h3>
                {/* Línea */}
                <div className="w-10 h-px bg-[--gold] mx-auto mb-6" />
                {/* Dirección */}
                <p className="f-sans text-[0.75rem] text-[--ink-60] mb-1">{s.dir}</p>
                <p className="f-sans text-[0.68rem] text-[--ink-30] mb-8">{s.tel}</p>
                {/* CTA */}
                <a href={s.wa} target="_blank" rel="noopener noreferrer"
                  className="shine-btn f-sans inline-flex items-center gap-2.5 text-[0.6rem] tracking-[0.18em] uppercase font-semibold text-white px-7 py-3.5 transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                    clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
                    boxShadow: "0 6px 24px rgba(201,168,76,0.25)",
                  }}>
                  <WAIcon /> Contactar esta sede
                </a>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>


      {/* ╔═══════════════════════════════╗
          ║       C T A  F I N A L        ║
          ╚═══════════════════════════════╝ */}
      <section id="contacto" className="relative z-10 py-36 px-6 text-center overflow-hidden"
        style={{ background: "linear-gradient(160deg, #F2ECD8 0%, #FAF8F2 100%)" }}>

        {/* Fondo radial */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 45% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)" }} />

        <RevealWrapper>
          {/* Logo en CTA */}
          <Image
            src="/logo.jpg"
            alt="Armonia Medical"
            width={80} height={80}
            className="rounded-full object-cover mx-auto mb-10 border-2 border-[rgba(201,168,76,0.35)]"
            style={{ boxShadow: "0 0 0 8px rgba(201,168,76,0.07), 0 0 0 16px rgba(201,168,76,0.04)" }}
          />
        </RevealWrapper>

        <RevealWrapper delay={1}>
          <div className="ornament max-w-xs mx-auto mb-7">
            <span className="f-sans text-[0.52rem] tracking-[0.48em] uppercase text-[--gold] px-4 whitespace-nowrap">
              Barranquilla &amp; Santa Marta
            </span>
          </div>
          <h2 className="f-serif font-light leading-[1.05] mb-7 relative z-10"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.2rem)" }}>
            &iquest;Lista para tu<br />
            <em className="gold-text">transformaci&oacute;n?</em>
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={2}>
          <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] max-w-sm mx-auto mb-12">
            Agenda tu consulta personalizada hoy. Cupos limitados cada semana.
            Tu nueva versi&oacute;n est&aacute; a un mensaje de distancia.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={3}>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="shine-btn f-sans inline-flex items-center gap-3 text-white text-[0.7rem] tracking-[0.18em] uppercase font-semibold px-12 py-5 transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
              clipPath: "polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%)",
              boxShadow: "0 10px 40px rgba(201,168,76,0.3)",
            }}>
            <WAIcon />
            Agendar por WhatsApp
          </a>
        </RevealWrapper>

        <RevealWrapper delay={4}>
          <p className="f-sans text-[0.55rem] tracking-[0.32em] uppercase text-[rgba(201,168,76,0.45)] mt-8">
            Respuesta inmediata · Lunes a S&aacute;bado
          </p>
        </RevealWrapper>
      </section>


      <Footer />
    </>
  );
}

/* ── ICONS ── */
function WAIcon() {
  return (
    <svg className="w-4 h-4 fill-white flex-shrink-0" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
