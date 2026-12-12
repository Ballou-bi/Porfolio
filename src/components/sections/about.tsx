import Image from "next/image";
import { about, portrait, site } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  return (
    <section
      id="a-propos"
      aria-labelledby="a-propos-titre"
      className="px-5 py-28 md:px-10 md:py-44"
    >
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          index="01"
          label="À propos"
          title={
            <span id="a-propos-titre">
              Développer, <em className="text-accent">dessiner</em>, livrer.
            </span>
          }
        />

        <div className="grid gap-16 md:grid-cols-12 md:gap-8">
          {/* Portrait */}
          <Reveal className="md:col-span-5">
            <figure className="group relative mx-auto max-w-md md:sticky md:top-28 md:mx-0">
              <div className="relative">
                <div className="relative aspect-[3/4] overflow-hidden bg-ink-2">
                  <Image
                    src={portrait.src}
                    alt={portrait.alt}
                    width={portrait.width}
                    height={portrait.height}
                    sizes="(min-width: 768px) 38vw, 90vw"
                    quality={85}
                    className="size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                {/* Cadre décalé : détail graphique */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 translate-x-3 translate-y-3 border border-accent/70"
                />
              </div>
              <figcaption className="eyebrow mt-8 flex items-center justify-between">
                <span>{site.name}</span>
                <span className="text-accent">{site.monogram}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Texte */}
          <div className="md:col-span-6 md:col-start-7">
            <Reveal>
              <p className="display text-[clamp(1.8rem,3.6vw,3.2rem)] italic leading-[1.08] text-paper">
                {about.lead}
              </p>
            </Reveal>
            <div className="mt-10 space-y-6 md:mt-14">
              {about.paragraphs.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p
                    className={
                      i === 0
                        ? "text-lg leading-relaxed text-paper md:text-xl"
                        : "leading-relaxed text-muted md:text-lg"
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Double compétence */}
        <div className="mt-24 grid border-t border-line md:mt-36 md:grid-cols-2">
          {about.dualSkill.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 0.1}
              className={`group py-10 md:py-14 ${
                i === 0 ? "md:border-r md:border-line md:pr-12" : "md:pl-12"
              } ${i === 0 ? "border-b border-line md:border-b-0" : ""}`}
            >
              <div className="flex items-baseline gap-5">
                <span className="display text-6xl italic text-accent md:text-8xl">
                  {item.index}
                </span>
                <h3 className="display text-4xl md:text-6xl">{item.title}</h3>
              </div>
              <p className="mt-6 max-w-[42ch] leading-relaxed text-muted">
                {item.text}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Formation */}
        <Reveal className="mt-4 flex flex-col gap-2 border-t border-line pt-8 md:flex-row md:items-baseline md:justify-between">
          <p className="eyebrow">Formation</p>
          <p className="max-w-[60ch] md:text-right">
            <span className="display text-2xl md:text-3xl">
              {about.education.title}
            </span>
            <span className="mt-1 block text-sm text-muted">
              {about.education.school}
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
