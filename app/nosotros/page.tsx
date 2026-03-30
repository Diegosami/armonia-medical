import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";

const WA = `https://wa.me/573008550039?text=${encodeURIComponent("Hola Armonía Medical, quiero agendar una consulta personalizada")}`;

const valores = [
  { title: "Excelencia médica",    desc: "Cada protocolo está respaldado por evidencia científica y los estándares de las mejores clínicas del mundo." },
  { title: "Diagnóstico real",     desc: "No existen tratamientos genéricos. Cada plan se diseña individualmente después de una evaluación completa." },
  { title: "Resultados naturales", desc: "El objetivo siempre es realzar tu belleza natural, nunca alterarla. Que se note que estás mejor, no qué te hiciste." },
  { title: "Seguimiento continuo", desc: "La relación con nuestros pacientes no termina al salir de la clínica. Hacemos seguimiento para garantizar resultados." },
];

const hitos = [
  { year: "2016", title: "Fundación", desc: "Armonía Medical abre sus puertas en Barranquilla con una visión clara: medicina estética de verdad, para resultados reales." },
  { year: "2019", title: "Expansión", desc: "Apertura de la segunda sede en Santa Marta para llevar la misma calidad a la costa norte de Colombia." },
  { year: "2022", title: "Tecnología", desc: "Incorporación de equipos de última generación certificados internacionalmente para los tres pilares de especialidad." },
  { year: "2025", title: "Hoy",       desc: "Más de 5.000 pacientes transformadas, 157 reseñas con 4.8 estrellas y líderes indiscutibles en la región." },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nuestra historia"
        title="Quiénes"
        titleGold="Somos"
        desc="Una clínica estética fundada con un propósito: combinar ciencia, arte y humanidad para transformar vidas."
      />

      <main className="relative z-10">

        {/* ── Kary Alvarez ── */}
        <section className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Foto */}
            <RevealWrapper>
              <div className="relative h-[480px] overflow-hidden"
                style={{ clipPath: "polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,0 100%)" }}>
                <Image
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=900&q=80&auto=format&fit=crop&fm=webp"
                  alt="Kary Alvarez - Directora Médica"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(14,14,14,0.4)] to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="f-serif text-white font-light" style={{ fontSize: "1.5rem" }}>Kary Alvarez</p>
                  <p className="f-sans text-[0.55rem] tracking-[0.2em] uppercase text-white/60 mt-1">Directora Médica</p>
                </div>
              </div>
            </RevealWrapper>

            {/* Texto */}
            <div>
              <RevealWrapper>
                <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-4">Directora & Fundadora</p>
                <h2 className="f-serif font-light mb-5 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
                  Kary <em className="gold-text">Alvarez</em>
                </h2>
                <div className="w-8 h-px bg-[--gold] mb-6" />
              </RevealWrapper>

              <RevealWrapper delay={1}>
                <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] mb-5">
                  Kary Alvarez fundó Armonía Medical con una convicción: que la medicina estética bien hecha transforma no solo la apariencia, sino la confianza y calidad de vida de las personas.
                </p>
                <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] mb-5">
                  Con formación especializada en medicina estética y años de práctica clínica, Kary ha desarrollado protocolos propios que combinan los tratamientos más efectivos del mercado con un enfoque completamente personalizado.
                </p>
                <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] mb-8">
                  Su filosofía es simple: los resultados deben verse naturales, mantenerse en el tiempo y mejorar el bienestar integral de cada paciente.
                </p>
              </RevealWrapper>

              <RevealWrapper delay={2}>
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-[rgba(201,168,76,0.15)]">
                  {[
                    { n: "+8",   l: "Años de experiencia" },
                    { n: "+5K",  l: "Pacientes atendidas" },
                    { n: "4.8",  l: "Estrellas Google" },
                    { n: "100%", l: "Productos certificados" },
                  ].map((s, i) => (
                    <div key={i} className="py-3">
                      <p className="f-serif font-light text-[--gold]" style={{ fontSize: "2rem" }}>{s.n}</p>
                      <p className="f-sans text-[0.58rem] tracking-[0.15em] uppercase text-[--ink-60] mt-1">{s.l}</p>
                    </div>
                  ))}
                </div>
              </RevealWrapper>
            </div>
          </div>
        </section>

        {/* ── Historia / Timeline ── */}
        <section className="py-24 px-6 md:px-14" style={{ background: "#F2ECD8" }}>
          <div className="max-w-4xl mx-auto">
            <RevealWrapper className="text-center mb-16">
              <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-4">Nuestra trayectoria</p>
              <h2 className="f-serif font-light" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
                Una historia de <em className="gold-text">transformación</em>
              </h2>
            </RevealWrapper>

            <div className="relative">
              {/* Línea vertical */}
              <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[rgba(201,168,76,0.25)] -translate-x-1/2" />

              <div className="flex flex-col gap-12">
                {hitos.map((h, i) => (
                  <RevealWrapper key={i} delay={([1,2,3,4][i] as 1|2|3|4)}>
                    <div className={`relative flex items-start gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"} pl-16 md:pl-0`}>
                      {/* Punto en línea */}
                      <div className="absolute left-6 md:left-auto md:-right-3 md:translate-x-1/2 w-3 h-3 rounded-full bg-[--gold] border-2 border-[--cream-2] top-1.5"
                        style={ i % 2 === 0 ? { left: "1.125rem" } : { right: "-0.375rem" } }
                      />
                      <div className="bg-white border border-[rgba(201,168,76,0.12)] p-6 flex-1">
                        <span className="f-serif text-[--gold]" style={{ fontSize: "1.1rem" }}>{h.year}</span>
                        <h3 className="f-serif text-[--ink] mt-1 mb-2" style={{ fontSize: "1.2rem" }}>{h.title}</h3>
                        <p className="f-sans text-[0.72rem] leading-loose text-[--ink-60]">{h.desc}</p>
                      </div>
                    </div>
                  </RevealWrapper>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Valores ── */}
        <section className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-5xl mx-auto">
            <RevealWrapper className="text-center mb-16">
              <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-4">Lo que nos define</p>
              <h2 className="f-serif font-light" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
                Nuestros <em className="gold-text">valores</em>
              </h2>
            </RevealWrapper>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {valores.map((v, i) => (
                <RevealWrapper key={i} delay={([1,2,3,4][i] as 1|2|3|4)}>
                  <div className="group border border-[rgba(201,168,76,0.12)] bg-white p-8 hover:border-[rgba(201,168,76,0.4)] transition-colors duration-300">
                    <div className="flex items-start gap-5">
                      <div className="w-8 h-8 border border-[--gold]/40 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="f-sans text-[0.55rem] tracking-[0.1em] text-[--gold] font-semibold">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div>
                        <h3 className="f-serif text-[--gold-dark] mb-2" style={{ fontSize: "1.2rem" }}>{v.title}</h3>
                        <p className="f-sans text-[0.72rem] leading-loose text-[--ink-60]">{v.desc}</p>
                      </div>
                    </div>
                  </div>
                </RevealWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24 px-6 text-center"
          style={{ background: "linear-gradient(160deg, #F2ECD8 0%, #FAF8F2 100%)" }}>
          <RevealWrapper>
            <h2 className="f-serif font-light mb-5" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
              Conoce nuestras <em className="gold-text">sedes</em>
            </h2>
            <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] max-w-sm mx-auto mb-8">
              Estamos en Barranquilla y Santa Marta. Agenda tu consulta en la sede más cercana.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/contacto"
                className="f-sans inline-block text-[0.65rem] tracking-[0.22em] uppercase font-semibold text-white px-10 py-4 transition-all hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                  clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
                  boxShadow: "0 8px 28px rgba(201,168,76,0.28)",
                }}>
                Ver sedes
              </Link>
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="f-sans inline-block text-[0.65rem] tracking-[0.22em] uppercase border border-[--gold]/40 text-[--gold-dark] px-10 py-4 transition-all hover:border-[--gold] hover:bg-[--gold]/6">
                Agendar por WhatsApp
              </a>
            </div>
          </RevealWrapper>
        </section>
      </main>

      <Footer />
    </>
  );
}
