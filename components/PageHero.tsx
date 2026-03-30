interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleGold?: string;
  desc?: string;
}

export default function PageHero({ eyebrow, title, titleGold, desc }: PageHeroProps) {
  return (
    <section
      className="relative z-10 pt-36 pb-24 px-6 text-center"
      style={{
        background: "linear-gradient(160deg, #F2ECD8 0%, #FAF8F2 100%)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />
      <p className="f-sans text-[0.55rem] tracking-[0.45em] uppercase text-[--gold] mb-5 relative z-10">
        {eyebrow}
      </p>
      <h1
        className="f-serif font-light leading-tight relative z-10"
        style={{ fontSize: "clamp(2.6rem, 6vw, 4.8rem)" }}
      >
        {title}
        {titleGold && (
          <>
            {" "}
            <em className="gold-text">{titleGold}</em>
          </>
        )}
      </h1>
      {desc && (
        <p className="f-sans text-[0.78rem] leading-loose text-[--ink-60] max-w-lg mx-auto mt-5 relative z-10">
          {desc}
        </p>
      )}
      <div className="w-12 h-px bg-[--gold] mx-auto mt-7 relative z-10" />
    </section>
  );
}
