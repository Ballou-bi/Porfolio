import { marquee, skills } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Bandeau défilant : purement ornemental, masqué aux lecteurs d'écran. */
function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-line py-6 md:py-8"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...row, ...row].map((word, i) => (
          <span
            key={i}
            className="display flex items-center gap-10 text-5xl italic text-paper/80 md:text-7xl"
          >
            {word}
            <span className="size-2 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="competences"
      aria-labelledby="competences-titre"
      className="py-28 md:py-44"
    >
      <Marquee />

      <div className="mx-auto mt-28 max-w-[1500px] px-5 md:mt-44 md:px-10">
        <SectionHeading
          index="02"
          label="Compétences"
          title={
            <span id="competences-titre">
              Une boîte à outils <em className="text-accent">complète</em>.
            </span>
          }
        />

        <ul className="border-t border-line">
          {skills.map((group, i) => (
            <Reveal
              as="li"
              key={group.title}
              delay={i * 0.05}
              className="group grid gap-6 border-b border-line py-10 transition-colors duration-500 hover:bg-ink-2 md:grid-cols-12 md:gap-8 md:px-4 md:py-14"
            >
              <div className="md:col-span-4">
                <p className="eyebrow mb-3">
                  <span className="text-accent">0{i + 1}</span> · {group.caption}
                </p>
                <h3 className="display text-4xl md:text-5xl">{group.title}</h3>
              </div>

              <ul
                aria-label={`Compétences — ${group.title}`}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-2 md:col-span-8"
              >
                {group.items.map((item, j) => (
                  <li
                    key={item}
                    className="display flex items-baseline gap-6 text-[clamp(1.6rem,3.4vw,3rem)] text-paper/90 transition-colors duration-300 hover:text-accent"
                  >
                    {item}
                    {j < group.items.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="text-2xl italic text-line"
                      >
                        /
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
