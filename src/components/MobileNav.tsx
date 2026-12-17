"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { ThemeToggle } from "@/components/ThemeToggle";

export interface NavItem {
  label: string;
  href: string;
  subtitle: string;
}

interface MobileNavProps {
  items: NavItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { curriculo, email, linkedin, github } = profile.contatos;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function handleClose(restoreFocus = false) {
    setIsOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }

  return (
    <div className="flex items-center gap-2.5 md:hidden">
      <ThemeToggle variant="compact" />

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="menu-navegacao-mobile"
        aria-label="Abrir menu de navegação"
        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[var(--border-interactive)] bg-transparent px-3.5 text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 ease-out hover:bg-[var(--surface)]"
      >
        <Menu
          className="h-[18px] w-[18px] shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span>Menu</span>
      </button>

      {isOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              id="menu-navegacao-mobile"
              role="dialog"
              aria-modal="true"
              aria-label="Menu de navegação"
              className="fixed inset-0 z-50 flex min-h-dvh flex-col overflow-y-auto overscroll-contain bg-[var(--bg)] text-[var(--ink)]"
            >
              <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[var(--hairline)] px-5 sm:px-8">
                <a
                  href="#topo"
                  onClick={() => handleClose(false)}
                  aria-label={`${profile.nome} — início`}
                  className="inline-flex min-h-[44px] min-w-0 items-center gap-3"
                >
                  <span className="inline-flex items-baseline gap-1 font-display text-[17px] font-bold tracking-[-0.03em] text-[var(--ink)]">
                    <span translate="no">{profile.marcaCurta}</span>
                    <span
                      className="inline-block h-[5px] w-[5px] shrink-0 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="truncate text-[14px] font-medium text-[var(--ink-secondary)]">
                    {profile.nomeCurto}
                  </span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => handleClose(true)}
                  aria-label="Fechar menu de navegação"
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[var(--border-interactive)] bg-transparent px-3.5 text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 ease-out hover:bg-[var(--surface)]"
                >
                  <span>Fechar</span>
                  <X
                    className="h-[18px] w-[18px] shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="flex flex-1 flex-col px-5 pt-2 pb-10 sm:px-8">
                <nav aria-label="Navegação principal mobile">
                  <ul className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
                    {items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={() => handleClose(false)}
                          className="group flex min-h-[76px] items-center justify-between gap-4 py-4 transition-colors duration-150 ease-out"
                        >
                          <span className="min-w-0">
                            <span className="block font-display text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)] transition-colors duration-150 ease-out group-hover:text-[var(--accent-text)]">
                              {item.label}
                            </span>
                            <span className="mt-1 block text-[13.5px] leading-[1.45] text-[var(--ink-secondary)]">
                              {item.subtitle}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="h-5 w-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-text)]"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="flex items-center justify-between gap-4 py-6">
                  <span className="text-[15px] font-medium text-[var(--ink)]">
                    Aparência do tema
                  </span>
                  <ThemeToggle
                    variant="labeled"
                    className="min-h-[44px] bg-[var(--surface)] px-4 text-[14px]"
                  />
                </div>

                <a
                  href={curriculo.href}
                  download={curriculo.filename}
                  onClick={() => handleClose(false)}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[6px] bg-[var(--accent)] px-5 py-3.5 text-[15px] font-semibold leading-none text-[var(--on-accent)] transition-colors duration-150 ease-out hover:bg-[var(--accent-hover)]"
                >
                  <Download
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{curriculo.label}</span>
                </a>

                <div className="mt-6 space-y-1">
                  <a
                    href={email.href}
                    onClick={() => handleClose(false)}
                    className="inline-flex min-h-[44px] items-center break-all font-mono text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4"
                  >
                    {email.address}
                  </a>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] text-[var(--ink-muted)]">
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleClose(false)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4"
                    >
                      {linkedin.label}
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleClose(false)}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4"
                    >
                      {github.label}
                    </a>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex min-h-[44px] items-center">
                      {profile.localizacaoCurta}
                    </span>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
