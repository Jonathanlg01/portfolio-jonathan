import { profile } from "@/data/profile";
import { MobileNav, type NavItem } from "@/components/MobileNav";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HeaderProps {
  hasProjects: boolean;
}

export function Header({ hasProjects }: HeaderProps) {
  const navItems: NavItem[] = [
    {
      label: "Trajetória",
      href: "#trajetoria",
      subtitle: "Experiência em produção, formação e idiomas",
    },
    {
      label: "Competências",
      href: "#competencias",
      subtitle: "Stack por frente de entrega e foco em IA",
    },
    ...(hasProjects
      ? [
          {
            label: "Projetos",
            href: "#projetos",
            subtitle: "Case #00 e arquitetura escalável de vitrine",
          },
        ]
      : []),
    {
      label: "Contato",
      href: "#contato",
      subtitle: "Currículo em PDF, e-mail, LinkedIn e GitHub",
    },
  ];

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-[6px] focus:bg-[var(--ink)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--bg)]"
      >
        Pular para o conteúdo principal
      </a>

      <header className="sticky top-0 z-40 h-16 border-b border-[var(--hairline)] bg-[var(--bg)]/95 backdrop-blur-sm md:h-20">
        <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <a
            href="#topo"
            aria-label={`${profile.nome} — início`}
            className="group inline-flex min-h-[44px] min-w-0 items-center gap-3 transition-colors duration-150 ease-out"
          >
            <span className="inline-flex items-baseline gap-1 font-display text-[17px] font-bold tracking-[-0.03em] text-[var(--ink)] transition-colors duration-150 ease-out group-hover:text-[var(--accent-text)] md:text-[18px]">
              <span translate="no">{profile.marcaCurta}</span>
              <span
                className="inline-block h-[5px] w-[5px] shrink-0 bg-[var(--accent)]"
                aria-hidden="true"
              />
            </span>
            <span className="truncate text-[14px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 ease-out group-hover:text-[var(--ink)]">
              {profile.nomeCurto}
            </span>
          </a>

          <div className="hidden items-center md:flex">
            <nav aria-label="Navegação principal">
              <ul className="flex items-center gap-7">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-[14px] font-medium leading-[1.2] text-[var(--ink-secondary)] transition-colors duration-150 ease-out hover:text-[var(--ink)] hover:underline hover:decoration-[var(--accent)] hover:decoration-[1.5px] hover:underline-offset-8"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <span
              className="mx-6 h-4 w-px shrink-0 bg-[var(--hairline)]"
              aria-hidden="true"
            />

            <ThemeToggle variant="labeled" />
          </div>

          <MobileNav items={navItems} />
        </div>
      </header>
    </>
  );
}
