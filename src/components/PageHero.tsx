export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="border-b border-border bg-secondary/50">
      <div className="container-page py-14 sm:py-20">
        <p className="animate-hero text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h1 className="animate-hero mt-4 max-w-3xl font-display text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="animate-hero-delayed mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {intro}
        </p>
      </div>
    </section>
  );
}
