// সব পেজের heading এক স্টাইলে রাখার জন্য
export default function PageHeader({ eyebrow, title, description, children }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="text-xs font-bold uppercase tracking-widest text-tomato">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display mt-2 text-[clamp(2.4rem,6vw,4.2rem)] leading-[0.95] text-ink">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-base leading-7 text-ink-soft">{description}</p>
        )}
      </div>
      {children}
    </div>
  );
}