import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--hairline)] py-7 md:py-8">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 text-[13px] text-[var(--ink-muted)] sm:px-8 lg:px-10">
        <p>
          {profile.nome} · {profile.localizacaoCurta}
        </p>

        <a
          href="#topo"
          className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 font-medium text-[var(--ink-muted)] transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4 sm:min-h-0"
        >
          <span>Voltar ao topo</span>
          <ArrowUp
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 ease-out group-hover:-translate-y-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
