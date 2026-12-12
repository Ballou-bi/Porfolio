import { experiences } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <section
      id="experiences"
      aria-labelledby="experiences-titre"
      className="px-5 py-28 md:px-10 md:py-44"
    >
      <div className="mx-auto max-w-[1500px]">
        <SectionHeading
          index="04"
          label="Expériences"
          title={
            <span id="experiences-titre">
              Un parcours <em className="text-accent">terrain</em>.
            </span>
          }
        />

        <ol className="relative">
          {/* Ligne de temps */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[0.45rem] top-0 w-px bg-line md:left-[calc(25%-0.05rem)]"
          />

          {experiences.map((exp, i) => (
            <Reveal
              as="li"
              key={exp.organisation}
              delay={0.04}
              className="group relative grid gap-3 py-8 pl-9 md:grid-cols-12 md:gap-8 md:py-12 md:pl-0"
            >
              {/* Repère */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-[2.45rem] size-[0.95rem] rounded-full border border-paper/40 bg-ink transition-colors duration-300 group-hover:border-accent group-hover:bg-accent md:left-[calc(25%-0.5rem)] md:top-[3.7rem]"
              />

              <div className="md:col-span-3 md:pr-10 md:text-right">
                <p className="eyebrow">
                  <span className="text-accent">0{i + 1}</span> · {exp.kind}
                </p>
                {exp.period ? (
                  <p className="mt-2 font-mono text-sm text-muted">
                    {exp.period}
                  </p>
                ) : null}
              </div>

              <div className="md:col-span-8 md:col-start-5">
                <h3 className="display text-[clamp(2.2rem,5vw,4.5rem)] transition-transform duration-500 group-hover:translate-x-2">
                  {exp.organisation}
                </h3>
                <p className="mt-3 text-lg text-muted">{exp.role}</p>
                {exp.summary ? (
                  <p className="mt-4 max-w-[60ch] leading-relaxed text-muted">
                    {exp.summary}
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
