import { Fragment } from "react";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-titulo"
      className="scroll-mt-20 border-t border-[var(--hairline)] py-12 md:scroll-mt-24 md:py-20"
    >
      <header className="mb-7 md:mb-10">
        <h2
          id="trajetoria-titulo"
          className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.022em] text-[var(--ink)] md:text-[36px]"
        >
          Trajetória
        </h2>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 lg:gap-y-8">
        {/* 1. Resumo: primeiro no mobile; coluna esquerda superior (4/12) no desktop */}
        <div className="space-y-4 lg:col-span-4 lg:col-start-1 lg:row-start-1">
          {profile.sobreResumo.map((paragrafo, index) => (
            <p
              key={index}
              className="text-[15px] leading-[1.64] text-[var(--ink-secondary)] md:text-[15.5px]"
            >
              {paragrafo}
            </p>
          ))}
        </div>

        {/* 2. Experiências: segundo no mobile; coluna direita completa (8/12) no desktop */}
        <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          <ol
            aria-label="Experiência profissional"
            className="divide-y divide-[var(--hairline)] border-t border-[var(--hairline)] lg:border-t-0"
          >
            {profile.experiencias.map((exp) => {
              const localParts = [exp.local, exp.modalidade].filter(Boolean);

              return (
                <li
                  key={`${exp.empresa}-${exp.periodo}`}
                  className="py-7 first:pt-7 last:pb-0 lg:first:pt-0"
                >
                  <div className="flex flex-col-reverse gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-[19px] font-semibold leading-[1.2] tracking-[-0.015em] text-[var(--ink)] md:text-[21px]">
                      {exp.cargo}
                    </h3>
                    <p
                      className={`shrink-0 font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase tabular-nums md:text-[12px] ${
                        exp.atual
                          ? "text-[var(--accent-text)]"
                          : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {exp.periodo}
                    </p>
                  </div>

                  <p className="mt-1 text-[14.5px] leading-[1.5] text-[var(--ink-secondary)]">
                    <span className="font-medium text-[var(--ink-secondary)]">
                      {exp.empresa}
                    </span>
                    {localParts.length > 0 ? (
                      <>
                        <span
                          className="mx-1.5 text-[var(--ink-muted)]"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span className="text-[var(--ink-muted)]">
                          {localParts.join(" · ")}
                        </span>
                      </>
                    ) : null}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {exp.destaques.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[15px] leading-[1.6] text-[var(--ink-secondary)]"
                      >
                        <span
                          className="mt-[0.72em] h-px w-2.5 shrink-0 bg-[var(--ink-muted)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>

        {/* 3. Formação, Idiomas e Selos: terceiro no mobile; coluna esquerda inferior no desktop */}
        <div className="space-y-5 border-t border-[var(--hairline)] pt-6 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-start">
          <div>
            <h3 className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
              Formação
            </h3>
            <p className="mt-1.5 text-[14.5px] font-semibold leading-[1.4] text-[var(--ink)]">
              {profile.formacao.curso}
            </p>
            <p className="mt-0.5 text-[13.5px] text-[var(--ink-muted)] tabular-nums">
              {profile.formacao.instituicao} · {profile.formacao.periodo}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
              Idiomas
            </h3>
            <p className="mt-1.5 text-[14.5px] font-medium leading-[1.45] text-[var(--ink)]">
              {profile.idiomas.map((item, index) => (
                <Fragment key={item.idioma}>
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
                  <span>
                    {item.idioma} ({item.nivel})
                  </span>
                </Fragment>
              ))}
            </p>
          </div>

          {profile.selosLinkedIn.length > 0 ? (
            <div>
              <h3 className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
                Selos no LinkedIn
              </h3>
              <ul
                aria-label="Selos aprovados no LinkedIn"
                className="mt-1.5 text-[14.5px] font-medium leading-[1.5] text-[var(--ink)]"
              >
                {profile.selosLinkedIn.map((selo, index) => (
                  <li key={selo} className="inline">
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
                    <span>{selo}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
