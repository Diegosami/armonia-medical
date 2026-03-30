import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import RevealWrapper from "@/components/RevealWrapper";

const WA_BQ  = `https://wa.me/573008550039?text=${encodeURIComponent("Hola, escribo desde Barranquilla. Quiero agendar una consulta en Armonía Medical.")}`;
const WA_SM  = `https://wa.me/573008550039?text=${encodeURIComponent("Hola, escribo desde Santa Marta. Quiero agendar una consulta en Armonía Medical.")}`;
const WA_GEN = `https://wa.me/573008550039?text=${encodeURIComponent("Hola Armonía Medical, quiero agendar una consulta personalizada")}`;

const sedes = [
  {
    ciudad: "Barranquilla",
    dir: "Cll 92 N 49C-102",
    barrio: "Norte de Barranquilla",
    horario: "Lun – Sáb · 8:00 am – 7:00 pm",
    wa: WA_BQ,
    mapLink: "https://www.google.com/maps/search/Armon%C3%ADa+Medical+Esthetic+Barranquilla",
  },
  {
    ciudad: "Santa Marta",
    dir: "Cll 18 No 20-104",
    barrio: "Santa Marta",
    horario: "Lun – Sáb · 8:00 am – 7:00 pm",
    wa: WA_SM,
    mapLink: "https://www.google.com/maps/search/Armon%C3%ADa+Medical+Esthetic+Santa+Marta",
  },
];

const faqs = [
  { q: "¿Necesito cita previa?",           r: "Sí, todas nuestras consultas son con cita previa para garantizar una atención personalizada y sin esperas." },
  { q: "¿La primera consulta tiene costo?", r: "La consulta de diagnóstico es completamente gratuita. Te evaluamos y te orientamos sin ningún compromiso de compra." },
  { q: "¿Cuántas sesiones necesito?",       r: "Depende del tratamiento y tus objetivos. En la consulta inicial te damos un plan claro con número de sesiones y proyección de resultados." },
  { q: "¿Los resultados son permanentes?",  r: "Los resultados son duraderos con el mantenimiento adecuado. Durante el seguimiento te explicamos cómo maximizarlos." },
];

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Estamos aquí para ti"
        title="Contacto &"
        titleGold="Sedes"
        desc="Dos sedes en la costa colombiana para estar siempre cerca de ti. Respuesta inmediata por WhatsApp."
      />

      <main className="relative z-10">

        {/* ── Sedes ── */}
        <section className="py-24 px-6 md:px-14 bg-white">
          <div className="max-w-5xl mx-auto">
            <RevealWrapper className="text-center mb-16">
              <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-4">Dónde encontrarnos</p>
              <h2 className="f-serif font-light" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
                Nuestras <em className="gold-text">Sedes</em>
              </h2>
            </RevealWrapper>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {sedes.map((s, i) => (
                <RevealWrapper key={i} delay={([1,2][i] as 1|2)}>
                  <div className="bg-white border border-[rgba(201,168,76,0.15)] p-10 hover:border-[rgba(201,168,76,0.4)] transition-colors duration-300">
                    <p className="f-sans text-[0.5rem] tracking-[0.38em] uppercase text-[--gold] mb-4">
                      Sede {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="f-serif font-light mb-3" style={{ fontSize: "2.2rem" }}>{s.ciudad}</h3>
                    <div className="w-8 h-px bg-[--gold] mb-6" />

                    <div className="flex flex-col gap-3 mb-8">
                      <div>
                        <p className="f-sans text-[0.52rem] tracking-[0.22em] uppercase text-[--gold]/70 mb-1">Dirección</p>
                        <p className="f-sans text-[0.75rem] text-[--ink]">{s.dir}</p>
                        <p className="f-sans text-[0.65rem] text-[--ink-60]">{s.barrio}</p>
                      </div>
                      <div>
                        <p className="f-sans text-[0.52rem] tracking-[0.22em] uppercase text-[--gold]/70 mb-1">Horario</p>
                        <p className="f-sans text-[0.72rem] text-[--ink]">{s.horario}</p>
                      </div>
                      <div>
                        <p className="f-sans text-[0.52rem] tracking-[0.22em] uppercase text-[--gold]/70 mb-1">WhatsApp</p>
                        <p className="f-sans text-[0.72rem] text-[--ink]">+57 300 855 0039</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <a href={s.wa} target="_blank" rel="noopener noreferrer"
                        className="f-sans inline-flex items-center justify-center gap-2 text-[0.6rem] tracking-[0.2em] uppercase font-semibold text-white py-3.5 transition-all hover:-translate-y-0.5"
                        style={{
                          background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                          clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)",
                          boxShadow: "0 5px 20px rgba(201,168,76,0.25)",
                        }}>
                        Contactar esta sede
                      </a>
                      <a href={s.mapLink} target="_blank" rel="noopener noreferrer"
                        className="f-sans inline-flex items-center justify-center gap-2 text-[0.6rem] tracking-[0.2em] uppercase text-[--ink-60] border border-[rgba(201,168,76,0.2)] py-3 transition-all hover:border-[--gold] hover:text-[--gold-dark]">
                        Ver en Google Maps
                      </a>
                    </div>
                  </div>
                </RevealWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-24 px-6 md:px-14" style={{ background: "#F2ECD8" }}>
          <div className="max-w-3xl mx-auto">
            <RevealWrapper className="text-center mb-16">
              <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-4">Preguntas frecuentes</p>
              <h2 className="f-serif font-light" style={{ fontSize: "clamp(2rem,4.5vw,3.2rem)" }}>
                Resolvemos tus <em className="gold-text">dudas</em>
              </h2>
            </RevealWrapper>

            <div className="flex flex-col gap-4">
              {faqs.map((f, i) => (
                <RevealWrapper key={i} delay={([1,2,3,4][i] as 1|2|3|4)}>
                  <div className="bg-white border border-[rgba(201,168,76,0.12)] p-7">
                    <div className="flex gap-4">
                      <span className="f-sans text-[0.52rem] tracking-[0.1em] text-[--gold] font-semibold mt-1 flex-shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="f-serif text-[--gold-dark] mb-2" style={{ fontSize: "1.1rem" }}>{f.q}</h3>
                        <p className="f-sans text-[0.72rem] leading-loose text-[--ink-60]">{f.r}</p>
                      </div>
                    </div>
                  </div>
                </RevealWrapper>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA WhatsApp ── */}
        <section className="py-28 px-6 text-center bg-white">
          <RevealWrapper>
            <p className="f-sans text-[0.52rem] tracking-[0.42em] uppercase text-[--gold] mb-6">Respuesta inmediata</p>
            <h2 className="f-serif font-light mb-5" style={{ fontSize: "clamp(2rem,5vw,3.5rem)" }}>
              Escríbenos ahora por <em className="gold-text">WhatsApp</em>
            </h2>
            <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] max-w-sm mx-auto mb-10">
              Nuestro equipo responde de inmediato. Agenda tu consulta, resuelve dudas o pide información sobre cualquier tratamiento.
            </p>
            <a href={WA_GEN} target="_blank" rel="noopener noreferrer"
              className="f-sans inline-flex items-center gap-3 text-white text-[0.7rem] tracking-[0.18em] uppercase font-semibold px-12 py-5 transition-all hover:-translate-y-1"
              style={{
                background: "linear-gradient(135deg, #C9A84C 0%, #9B7A2E 100%)",
                clipPath: "polygon(12px 0%,100% 0%,calc(100% - 12px) 100%,0% 100%)",
                boxShadow: "0 10px 36px rgba(201,168,76,0.3)",
              }}>
              <WAIcon />
              Enviar mensaje
            </a>
            <p className="f-sans text-[0.55rem] tracking-[0.3em] uppercase text-[--gold]/45 mt-6">
              Lunes a Sábado · 8:00 am – 7:00 pm
            </p>
          </RevealWrapper>
        </section>
      </main>

      <Footer />
    </>
  );
}

function WAIcon() {
  return (
    <svg className="w-4 h-4 fill-white flex-shrink-0" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
