import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";

export function HeroSection() {
  const { curriculo, email, linkedin, github } = profile.contatos;

  return (
    <section
      aria-labelledby="hero-nome"
      className="mx-auto max-w-[1120px] px-5 pt-9 pb-12 sm:px-8 sm:pt-12 md:pt-16 md:pb-20 lg:px-10"
    >
      <div>
        <p className="text-[13px] font-normal leading-[1.4] text-[var(--ink-muted)] md:text-[14px]">
          {profile.localizacaoHero}
        </p>

        <h1
          id="hero-nome"
          className="mt-3 font-display text-[38px] font-bold leading-[1.04] tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[48px] md:mt-4 md:text-[64px]"
        >
          {profile.nome}
        </h1>

        <p className="mt-3.5 font-display text-[19px] font-medium leading-[1.28] tracking-[-0.012em] sm:text-[22px] md:mt-4 md:text-[25px]">
          <span className="text-[var(--ink)]">{profile.cargoHeadline}</span>
          <span className="mx-2 text-[var(--accent-text)]" aria-hidden="true">
            ·
          </span>
          <span className="text-[var(--accent-text)] md:text-[var(--accent)]">
            {profile.focoHeadline}
          </span>
        </p>

        <p className="mt-4 max-w-[68ch] text-[15.5px] font-normal leading-[1.62] text-[var(--ink-secondary)] md:mt-5 md:text-[17.5px]">
          {profile.propostaValor}
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:mt-8 md:flex-row md:flex-wrap md:items-center md:gap-4">
          <a
            href={curriculo.href}
            download={curriculo.filename}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[6px] bg-[var(--accent)] px-5 py-3 text-[15px] font-semibold leading-none text-[var(--on-accent)] transition-colors duration-150 ease-out hover:bg-[var(--accent-hover)] md:w-auto"
          >
            <Download
              className="h-4 w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{curriculo.label}</span>
          </a>

          <a
            href="#contato"
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[6px] border border-[var(--border-interactive)] bg-transparent px-5 py-3 text-[15px] font-medium leading-none text-[var(--ink)] transition-colors duration-150 ease-out hover:bg-[var(--surface)] md:w-auto"
          >
            Entrar em contato
          </a>

          <nav
            aria-label="Atalhos profissionais"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[13.5px] text-[var(--ink-secondary)] md:ml-2 md:pt-0 md:gap-x-5"
          >
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[36px] items-center gap-1 font-medium transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              <span>{linkedin.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[36px] items-center gap-1 font-medium transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              <span>{github.label}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <a
              href={email.href}
              className="inline-flex min-h-[36px] items-center break-all font-mono text-[13px] text-[var(--ink-muted)] transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4"
            >
              {email.address}
            </a>
          </nav>
        </div>
      </div>

      <dl
        aria-label="Destaques profissionais"
        className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--hairline)] pt-7 md:mt-12 md:grid-cols-4 md:gap-8"
      >
        {profile.heroHighlights.map((item) => (
          <div key={item.label} className="min-w-0">
            <dt className="font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
              {item.label}
            </dt>
            <dd className="mt-1.5 font-display text-[15px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--ink)] tabular-nums md:text-[16px]">
              {item.value}
            </dd>
            <dd className="mt-1 text-[13px] leading-[1.45] text-[var(--ink-muted)]">
              {item.detail}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
