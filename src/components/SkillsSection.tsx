import { profile } from "@/data/profile";

export function SkillsSection() {
  const { competencias, focoAtual } = profile;

  return (
    <section
      id="competencias"
      aria-labelledby="competencias-titulo"
      className="scroll-mt-20 border-t border-[var(--hairline)] py-12 md:scroll-mt-24 md:py-20"
    >
      <header className="mb-7 flex flex-col gap-1.5 md:mb-10 md:flex-row md:items-baseline md:justify-between md:gap-6">
        <h2
          id="competencias-titulo"
          className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.022em] text-[var(--ink)] md:text-[36px]"
        >
          Competências
        </h2>
        <p className="text-[14px] text-[var(--ink-muted)] md:text-[15px]">
          Organizadas por frente de entrega prática
        </p>
      </header>

      <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
        {competencias.map((grupo) => (
          <article
            key={grupo.indice}
            className="grid grid-cols-1 gap-3.5 py-6 md:grid-cols-[minmax(0,380px)_1fr] md:items-start md:gap-10 md:py-7"
          >
            <div className="min-w-0">
              <h3 className="font-display text-[18px] font-semibold leading-[1.22] tracking-[-0.015em] text-[var(--ink)] md:text-[20px]">
                {grupo.titulo}
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-[1.58] text-[var(--ink-muted)] md:text-[15px]">
                {grupo.descricao}
              </p>
            </div>

            <ul
              aria-label={`Tecnologias e práticas de ${grupo.titulo}`}
              className="min-w-0 text-[15px] font-medium leading-[1.72] text-[var(--ink)] md:pt-0.5 md:text-[15.5px]"
            >
              {grupo.itens.map((item, index) => (
                <li key={item} className="inline">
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
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <article className="mt-8 rounded-[8px] bg-[var(--surface)] p-6 md:mt-10 md:p-9">
        <p className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--accent-text)]">
          {focoAtual.badge}
        </p>

        <h3 className="mt-2 font-display text-[20px] font-bold leading-[1.2] tracking-[-0.018em] text-[var(--ink)] md:text-[24px]">
          {focoAtual.titulo}
        </h3>

        <p className="mt-2.5 max-w-[68ch] text-[15px] leading-[1.62] text-[var(--ink-secondary)] md:text-[15.5px]">
          {focoAtual.descricao}
        </p>

        <div className="mt-5 border-t border-[var(--hairline)] pt-4 md:mt-6 md:pt-5">
          <ul
            aria-label={`Tópicos de ${focoAtual.titulo}`}
            className="min-w-0 text-[14.5px] font-medium leading-[1.65] text-[var(--ink)] md:text-[15px]"
          >
            {focoAtual.itens.map((item, index) => (
              <li key={item} className="inline">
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
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  );
}
