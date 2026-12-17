import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const CONTRACT_FIELDS: ReadonlyArray<{
  key: "contexto" | "problema" | "solucao" | "aprendizados";
  label: string;
}> = [
  { key: "contexto", label: "Contexto" },
  { key: "problema", label: "Problema" },
  { key: "solucao", label: "Solução" },
  { key: "aprendizados", label: "Aprendizados" },
];

function ProjectLinks({
  project,
  className = "",
}: {
  project: ProjectItem;
  className?: string;
}) {
  if (!project.linkRepositorio && !project.linkDemo) return null;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {project.linkRepositorio ? (
        <a
          href={project.linkRepositorio}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--border-interactive)] bg-transparent px-4 py-2.5 text-[14px] font-medium leading-none text-[var(--ink)] transition-colors duration-150 ease-out hover:bg-[var(--surface-hover)] sm:w-auto"
        >
          <span>Código no GitHub</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--ink)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </a>
      ) : null}

      {project.linkDemo ? (
        <a
          href={project.linkDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-[var(--border-interactive)] bg-transparent px-4 py-2.5 text-[14px] font-medium leading-none text-[var(--ink)] transition-colors duration-150 ease-out hover:bg-[var(--surface-hover)] sm:w-auto"
        >
          <span>Demo ao vivo</span>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[var(--ink)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </a>
      ) : null}
    </div>
  );
}

function ProjectCard({
  project,
  isSingle,
}: {
  project: ProjectItem;
  isSingle: boolean;
}) {
  const isCaseStudy = project.tipo === "case-estudo";
  const badgeText =
    project.badge ?? (isCaseStudy ? "CASE DE ESTUDO" : "PROJETO");

  if (isSingle) {
    return (
      <article className="grid grid-cols-1 rounded-[8px] bg-[var(--surface)] p-6 md:grid-cols-[1fr_auto] md:gap-x-8 md:p-11">
        <div className="min-w-0 md:col-start-1 md:row-start-1">
          <p className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--accent-text)]">
            {badgeText}
          </p>

          <h3 className="mt-2 font-display text-[22px] font-bold leading-[1.18] tracking-[-0.02em] text-[var(--ink)] md:text-[28px]">
            {project.titulo}
          </h3>

          <p className="mt-2.5 max-w-[66ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)] md:text-[15.5px]">
            {project.subtitulo}
          </p>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--hairline)] pt-6 md:col-span-2 md:row-start-2 md:mt-7 md:grid-cols-2 md:gap-x-10 md:gap-y-7 md:pt-7">
          {CONTRACT_FIELDS.map(({ key, label }) => (
            <div key={key} className="min-w-0">
              <dt className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--accent-text)]">
                {label}
              </dt>
              <dd className="mt-2 text-[14.5px] leading-[1.62] text-[var(--ink-secondary)] md:text-[15px]">
                {project[key]}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--hairline)] pt-5 sm:flex-row sm:items-baseline sm:gap-5 md:col-span-2 md:row-start-3 md:mt-7">
          <span className="shrink-0 font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
            Stack
          </span>
          <ul
            aria-label={`Tecnologias utilizadas em ${project.titulo}`}
            className="min-w-0 text-[14px] font-medium leading-[1.65] text-[var(--ink)]"
          >
            {project.tecnologias.map((tech, index) => (
              <li key={tech} className="inline">
                {index > 0 ? (
                  <>
                    {" "}
                    <span
                      className="mx-1 text-[var(--accent-text)]"
                      aria-hidden="true"
                    >
                      ·
                    </span>{" "}
                  </>
                ) : null}
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </div>

        <ProjectLinks
          project={project}
          className="mt-5 md:col-start-2 md:row-start-1 md:mt-0 md:self-start md:justify-self-end"
        />
      </article>
    );
  }

  return (
    <article className="flex flex-col rounded-[8px] bg-[var(--surface)] p-6 md:p-8">
      <div className="min-w-0">
        <p className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--accent-text)]">
          {badgeText}
        </p>

        <h3 className="mt-2 font-display text-[20px] font-bold leading-[1.2] tracking-[-0.018em] text-[var(--ink)] md:text-[22px]">
          {project.titulo}
        </h3>

        <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)] md:text-[15px]">
          {project.subtitulo}
        </p>
      </div>

      <dl className="mt-6 flex-1 space-y-5 border-t border-[var(--hairline)] pt-6">
        {CONTRACT_FIELDS.map(({ key, label }) => (
          <div key={key} className="min-w-0">
            <dt className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--accent-text)]">
              {label}
            </dt>
            <dd className="mt-1.5 text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
              {project[key]}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 border-t border-[var(--hairline)] pt-5">
        <span className="sr-only">Stack:</span>
        <ul
          aria-label={`Tecnologias utilizadas em ${project.titulo}`}
          className="min-w-0 text-[13.5px] font-medium leading-[1.6] text-[var(--ink)]"
        >
          {project.tecnologias.map((tech, index) => (
            <li key={tech} className="inline">
              {index > 0 ? (
                <>
                  {" "}
                  <span
                    className="mx-1 text-[var(--accent-text)]"
                    aria-hidden="true"
                  >
                    ·
                  </span>{" "}
                </>
              ) : null}
              <span>{tech}</span>
            </li>
          ))}
        </ul>

        <ProjectLinks project={project} className="mt-5" />
      </div>
    </article>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const publishedProjects = projects.filter((project) => project.publicado);

  if (publishedProjects.length === 0) {
    return null;
  }

  const isSingle = publishedProjects.length === 1;

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="scroll-mt-20 border-t border-[var(--hairline)] py-12 md:scroll-mt-24 md:py-20"
    >
      <header className="mb-7 flex flex-col gap-1.5 md:mb-10 md:flex-row md:items-baseline md:justify-between md:gap-6">
        <h2
          id="projetos-titulo"
          className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.022em] text-[var(--ink)] md:text-[36px]"
        >
          Projetos
        </h2>
        <p className="text-[14px] text-[var(--ink-muted)] md:text-[15px]">
          {isSingle
            ? "Estudo técnico inicial estruturado em dados tipados"
            : "Projetos e estudos técnicos estruturados em dados tipados"}
        </p>
      </header>

      {isSingle ? (
        <ProjectCard project={publishedProjects[0]} isSingle />
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {publishedProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              isSingle={false}
            />
          ))}
        </div>
      )}
    </section>
  );
}
