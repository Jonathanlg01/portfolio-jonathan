import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmailButton } from "@/components/CopyEmailButton";

export function ContactSection() {
  const { curriculo, email, linkedin, github } = profile.contatos;

  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="scroll-mt-20 pt-4 pb-14 md:scroll-mt-24 md:pt-6 md:pb-20"
    >
      <div className="rounded-[8px] bg-[var(--surface)] p-6 md:p-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="contato-titulo"
              className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.022em] text-[var(--ink)] md:text-[36px]"
            >
              Contato
            </h2>

            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)] md:text-[15.5px]">
              {profile.disponibilidade}
            </p>

            <p className="mt-4 font-mono text-[12px] leading-[1.4] tracking-[0.03em] text-[var(--ink-muted)]">
              {profile.localizacaoCurta} · Brasil
            </p>
          </div>

          <div className="divide-y divide-[var(--hairline)] lg:col-span-7">
            {/* 1. Currículo em PDF (ordem obrigatória do PRD #1) */}
            <div className="flex flex-col gap-3.5 pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:pb-6">
              <div className="min-w-0">
                <span className="block font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
                  Currículo em PDF
                </span>
                <span className="mt-1 block break-all font-mono text-[14.5px] font-medium text-[var(--ink)]">
                  {curriculo.filename}
                </span>
              </div>

              <a
                href={curriculo.href}
                download={curriculo.filename}
                className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-[6px] bg-[var(--accent)] px-5 py-2.5 text-[14.5px] font-semibold leading-none text-[var(--on-accent)] transition-colors duration-150 ease-out hover:bg-[var(--accent-hover)] sm:w-auto"
              >
                <Download
                  className="h-4 w-4 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{curriculo.label}</span>
              </a>
            </div>

            {/* 2. E-mail profissional (ordem obrigatória do PRD #2) */}
            <CopyEmailButton
              email={email.address}
              href={email.href}
              label={email.label}
            />

            {/* 3. LinkedIn (ordem obrigatória do PRD #3) */}
            <a
              href={linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[56px] items-center justify-between gap-4 py-5 transition-colors duration-150 ease-out md:py-6"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
                  {linkedin.label}
                </span>
                <span className="mt-1 block break-all font-mono text-[14.5px] font-medium text-[var(--ink)] transition-colors duration-150 ease-out group-hover:text-[var(--accent-text)] group-hover:underline underline-offset-4">
                  {linkedin.handle}
                </span>
              </span>
              <ArrowUpRight
                className="h-[18px] w-[18px] shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            {/* 4. GitHub (ordem obrigatória do PRD #4) */}
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[56px] items-center justify-between gap-4 pt-5 transition-colors duration-150 ease-out md:pt-6"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
                  {github.label}
                </span>
                <span className="mt-1 block break-all font-mono text-[14.5px] font-medium text-[var(--ink)] transition-colors duration-150 ease-out group-hover:text-[var(--accent-text)] group-hover:underline underline-offset-4">
                  {github.handle}
                </span>
              </span>
              <ArrowUpRight
                className="h-[18px] w-[18px] shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
