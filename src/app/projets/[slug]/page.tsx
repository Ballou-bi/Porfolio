import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ButtonLink } from "@/components/ui/button-link";
import { ProjectVisual } from "@/components/ui/project-visual";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/data/site";

type PageProps = { params: Promise<{ slug: string }> };

/** Seuls les projets déclarés dans la config existent : le reste renvoie un vrai 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} - ${project.subtitle}`,
    description: project.summary,
    alternates: { canonical: `/projets/${project.slug}` },
    openGraph: {
      title: `${project.title} - ${project.subtitle}`,
      description: project.summary,
      url: `/projets/${project.slug}`,
      type: "article",
    },
  };
}

function CaseSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="grid gap-8 border-t border-line py-16 md:grid-cols-12 md:py-24"
    >
      <Reveal className="md:col-span-4">
        <p className="eyebrow mb-4">
          <span className="text-accent">{index}</span>
        </p>
        <h2 className="display text-4xl md:text-6xl">{title}</h2>
      </Reveal>
      <div className="md:col-span-7 md:col-start-6">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { caseStudy } = project;
  const position = projects.findIndex((p) => p.slug === slug);
  const next = projects[(position + 1) % projects.length];

  return (
    <>
      <Navbar />
      <main id="contenu" className="px-5 pb-16 pt-32 md:px-10 md:pt-40">
        <div className="mx-auto max-w-[1500px]">
          <Link
            href="/#projets"
            className="group mb-12 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-paper"
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform group-hover:-translate-x-1"
            />
            Tous les projets
          </Link>

          {/* En-tête */}
          <header>
            <p className="eyebrow mb-6">
              <span className="text-accent">{project.index}</span> ·{" "}
              {project.category}
            </p>
            <h1 className="display text-[clamp(5rem,18vw,18rem)]">
              {project.title}
            </h1>
            <p className="display mt-4 max-w-[22ch] text-[clamp(1.8rem,4vw,3.5rem)] italic leading-[1.05] text-paper/85">
              {project.subtitle}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  external
                  variant={link.kind === "live" ? "solid" : "outline"}
                >
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          </header>

          {/* Visuels */}
          <div className="mt-16 space-y-4 md:mt-24">
            <ProjectVisual
              project={project}
              priority
              sizes="100vw"
            />
            {project.images.slice(1).map((image) => (
              <ProjectVisual
                key={image.src}
                project={project}
                image={image}
                sizes="100vw"
              />
            ))}
          </div>

          {/* Fiche rapide */}
          <dl className="mt-12 grid gap-8 border-b border-line pb-12 sm:grid-cols-2 md:mt-16 md:grid-cols-4">
            {caseStudy.context.map((item) => (
              <div key={item.label}>
                <dt className="eyebrow mb-2">{item.label}</dt>
                <dd className="text-lg">{item.value}</dd>
              </div>
            ))}
            <div>
              <dt className="eyebrow mb-2">Technologies</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line px-3 py-1 font-mono text-xs"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <CaseSection index="01" title="Le problème">
            <div className="space-y-5 text-lg leading-relaxed text-paper/90 md:text-xl">
              {caseStudy.problem.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </CaseSection>

          <CaseSection index="02" title="La solution">
            <div className="space-y-5 text-lg leading-relaxed text-paper/90 md:text-xl">
              {caseStudy.solution.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </CaseSection>

          <CaseSection index="03" title="Fonctionnalités principales">
            <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {caseStudy.features.map((feature, i) => (
                <Reveal
                  as="li"
                  key={feature.title}
                  delay={(i % 2) * 0.06}
                  className="bg-ink p-6 transition-colors duration-300 hover:bg-ink-2 md:p-8"
                >
                  <p className="eyebrow mb-4 text-accent">0{i + 1}</p>
                  <h3 className="display text-2xl md:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">
                    {feature.text}
                  </p>
                </Reveal>
              ))}
            </ul>
          </CaseSection>

          <CaseSection index="04" title="Architecture technique">
            <ol className="relative space-y-3">
              {caseStudy.architecture.map((layer, i) => (
                <Reveal
                  as="li"
                  key={layer.layer}
                  delay={i * 0.05}
                  className="grid gap-2 border border-line p-5 sm:grid-cols-[11rem_1fr] sm:gap-6 md:p-6"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                    {layer.layer}
                  </p>
                  <p className="leading-relaxed text-paper/90">
                    {layer.detail}
                  </p>
                </Reveal>
              ))}
            </ol>
          </CaseSection>

          <CaseSection index="05" title="Technologies utilisées">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {project.stack.map((tech) => (
                <li key={tech} className="display text-4xl md:text-6xl">
                  {tech}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection index="06" title="Liens">
            <ul className="space-y-4">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 border-b border-line pb-4 transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>
                      <span className="display block text-3xl md:text-4xl">
                        {link.label}
                      </span>
                      <span className="mt-1 block break-all font-mono text-xs text-muted">
                        {link.href}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-7 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </CaseSection>

          {next && next.slug !== project.slug ? (
            <Link
              href={`/projets/${next.slug}`}
              className="group mt-8 block border-t border-line py-14"
            >
              <p className="eyebrow mb-3">Projet suivant</p>
              <p className="display text-6xl transition-colors group-hover:text-accent md:text-8xl">
                {next.title}
              </p>
            </Link>
          ) : (
            <div className="mt-8 border-t border-line pt-14">
              <ButtonLink href="/#contact">Me contacter</ButtonLink>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
