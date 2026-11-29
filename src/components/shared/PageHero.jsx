export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="border-b border-line bg-cream-deep">
      <div className="mx-auto max-w-[1216px] px-5 py-14 text-center md:py-20">
        <span className="text-[12px] font-bold uppercase tracking-widest text-ember">
          {eyebrow}
        </span>
        <h1 className="font-display mt-3 text-[clamp(2.6rem,7vw,5rem)] leading-[0.95] text-ink">
          {title}
        </h1>
        {text && (
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-7 text-ink-soft">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}