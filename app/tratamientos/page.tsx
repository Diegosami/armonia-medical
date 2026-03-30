import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";

const WA = `https://wa.me/573008550039?text=${encodeURIComponent("Hola Armonía Medical, quiero agendar una consulta personalizada")}`;

const categorias = [
  {
    slug: "moldeamiento",
    title: "Moldeamiento Corporal",
    desc: "Tecnología de punta para redefinir tu silueta sin cirugía. Resultados visibles y medibles desde las primeras sesiones.",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80&auto=format&fit=crop&fm=webp",
    tratamientos: [
      { name: "Reducción de Medidas",   desc: "Elimina centímetros de forma efectiva con equipos de cavitación y radiofrecuencia de última generación." },
      { name: "Abdomen Plano",          desc: "Protocolo especializado que trabaja grasa localizada y tonifica la zona abdominal simultáneamente." },
      { name: "Modelado de Glúteos",    desc: "Levanta, tonifica y define el área glútea sin procedimientos invasivos ni tiempo de recuperación." },
      { name: "Reducción de Flacidez",  desc: "Radiofrecuencia y ultrasonido para tensar y reafirmar la piel en las zonas de mayor laxitud." },
      { name: "Lipocavitación",         desc: "Rompe depósitos de grasa stubborn mediante ondas ultrasónicas de alta frecuencia dirigidas con precisión." },
      { name: "Presoterapia",           desc: "Compresión neumática secuencial que mejora circulación, drena líquidos y reduce la celulitis de forma notable." },
    ],
  },
  {
    slug: "perdida-de-peso",
    title: "Pérdida de Peso",
    desc: "Programas médicamente supervisados que combinan tecnología, nutrición y seguimiento para resultados sostenibles.",
    img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=900&q=80&auto=format&fit=crop&fm=webp",
    tratamientos: [
      { name: "Programa Integral",       desc: "Plan personalizado que combina tecnología médica, guía nutricional y seguimiento profesional continuo." },
      { name: "Cavitación Ultrasónica",  desc: "Elimina grasa localizada mediante ultrasonido sin dolor, sin anestesia y sin tiempo de recuperación." },
      { name: "Drenaje Linfático",       desc: "Activa el sistema linfático para eliminar toxinas, reducir retención de líquidos y desinflamar." },
      { name: "Electroestimulación",     desc: "Tonifica y define la musculatura mientras el cuerpo elimina grasa, acelerando los resultados del programa." },
      { name: "Envolturas Reductoras",   desc: "Tratamiento complementario que potencia la eliminación de medidas y mejora la textura de la piel." },
      { name: "Seguimiento Nutricional", desc: "Acompañamiento profesional para mantener los resultados obtenidos y educar en hábitos sostenibles." },
    ],
  },
  {
    slug: "rejuvenecimiento",
    title: "Rejuvenecimiento Facial",
    desc: "Medicina estética de alto nivel que rejuvenece y embellece sin alterar tu esencia natural.",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80&auto=format&fit=crop&fm=webp",
    tratamientos: [
      { name: "Skin Quality",          desc: "Protocolo avanzado de renovación celular que mejora textura, luminosidad y calidad general de la piel." },
      { name: "Toxina Botulínica",     desc: "Suaviza líneas de expresión con precisión milimétrica. Resultados naturales desde la primera aplicación." },
      { name: "Ácido Hialurónico",     desc: "Restaura volumen, define contornos faciales y devuelve hidratación profunda con fillers premium certificados." },
      { name: "Bioestimuladores",      desc: "Activa la producción natural de colágeno para una piel más firme, luminosa y saludable progresivamente." },
      { name: "Hilos Tensores PDO",    desc: "Lifting inmediato sin cirugía. Resultados visibles desde la primera sesión con duración de hasta 18 meses." },
      { name: "Diseño de Mirada",      desc: "Técnicas avanzadas para realzar, levantar y enmarcar la mirada con resultados elegantes y naturales." },
    ],
  },
];

export default function TratamientosPage() {
  return (
    <>
      <PageHero
        eyebrow="Especialidades médicas"
        title="Nuestros"
        titleGold="Tratamientos"
        desc="Tres áreas de especialidad con protocolos diseñados individualmente para cada paciente y sus objetivos específicos."
      />

      <main className="relative z-10">
        {categorias.map((cat, ci) => (
          <section
            key={ci}
            id={cat.slug}
            className={`py-24 px-6 md:px-14 ${ci % 2 === 1 ? "bg-[#F2ECD8]" : "bg-white"}`}
          >
            <div className="max-w-6xl mx-auto">
              <RevealWrapper>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-14 items-start ${ci % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>

                  {/* Imagen */}
                  <div className="relative h-80 md:h-96 overflow-hidden"
                    style={{
                      clipPath: ci % 2 === 0
                        ? "polygon(0 0,calc(100% - 24px) 0,100% 24px,100% 100%,0 100%)"
                        : "polygon(24px 0,100% 0,100% 100%,0 100%,0 24px)",
                    }}>
                    <Image
                      src={cat.img}
                      alt={cat.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(14,14,14,0.5)] to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <p className="f-sans text-[0.5rem] tracking-[0.35em] uppercase text-white/60 mb-1">
                        {String(ci + 1).padStart(2, "0")} / 03
                      </p>
                      <p className="f-serif text-white font-light" style={{ fontSize: "1.6rem" }}>
                        {cat.title}
                      </p>
                    </div>
                  </div>

                  {/* Contenido */}
                  <div>
                    <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-3">
                      Especialidad
                    </p>
                    <h2 className="f-serif font-light mb-4 leading-tight"
                      style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>
                      {cat.title}
                    </h2>
                    <div className="w-8 h-px bg-[--gold] mb-5" />
                    <p className="f-sans text-[0.76rem] leading-loose text-[--ink-60] mb-8">
                      {cat.desc}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {cat.tratamientos.map((t, ti) => (
                        <div key={ti}
                          className="border-l-2 border-[rgba(201,168,76,0.25)] pl-4 py-1 hover:border-[--gold] transition-colors duration-300">
                          <h3 className="f-serif text-[--gold-dark] mb-1.5" style={{ fontSize: "1.05rem" }}>
                            {t.name}
                          </h3>
                          <p className="f-sans text-[0.68rem] leading-loose text-[--ink-60]">
                            {t.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    <a href={WA} target="_blank" rel="noopener noreferrer"
                      className="f-sans inline-flex items-center gap-2.5 mt-8 text-[0.6rem] tracking-[0.22em] uppercase font-semibold text-white px-8 py-3.5 transition-all hover:-translate-y-0.5"
                      style={{
                        background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                        clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
                        boxShadow: "0 6px 20px rgba(201,168,76,0.25)",
                      }}>
                      Consultar este tratamiento
                    </a>
                  </div>
                </div>
              </RevealWrapper>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-24 px-6 text-center"
          style={{ background: "linear-gradient(160deg, #F2ECD8 0%, #FAF8F2 100%)" }}>
          <RevealWrapper>
            <h2 className="f-serif font-light mb-5" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
              No sabes por <em className="gold-text">donde empezar?</em>
            </h2>
            <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] max-w-sm mx-auto mb-8">
              Agenda una consulta de diagnóstico y nuestro equipo te orienta hacia el tratamiento ideal para tus objetivos.
            </p>
            <a href={WA} target="_blank" rel="noopener noreferrer"
              className="f-sans inline-block text-[0.65rem] tracking-[0.22em] uppercase font-semibold text-white px-10 py-4 transition-all hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                clipPath: "polygon(10px 0%,100% 0%,calc(100% - 10px) 100%,0% 100%)",
                boxShadow: "0 8px 28px rgba(201,168,76,0.28)",
              }}>
              Consulta gratuita por WhatsApp
            </a>
          </RevealWrapper>
        </section>
      </main>

      <Footer />
    </>
  );
}
