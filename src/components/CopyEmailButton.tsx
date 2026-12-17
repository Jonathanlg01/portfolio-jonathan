"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
  href?: string;
  label?: string;
}

type CopyStatus = "idle" | "copied" | "error";

export function CopyEmailButton({
  email,
  href,
  label = "E-mail",
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function copyWithTextareaFallback(value: string): boolean {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  }

  async function handleCopy() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    let copied = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        copied = copyWithTextareaFallback(email);
      } catch {
        copied = false;
      }
    }

    setStatus(copied ? "copied" : "error");

    timeoutRef.current = setTimeout(() => {
      setStatus("idle");
    }, 3500);
  }

  const emailHref = href ?? `mailto:${email}`;

  return (
    <div className="py-5 md:py-6">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <span className="block font-mono text-[11px] font-medium leading-[1.35] tracking-[0.05em] uppercase text-[var(--ink-muted)]">
            {label}
          </span>
          <a
            href={emailHref}
            className="mt-1 inline-flex min-h-[44px] max-w-full items-center break-all font-mono text-[14.5px] font-medium text-[var(--ink)] transition-colors duration-150 ease-out hover:text-[var(--accent-text)] hover:underline underline-offset-4 sm:min-h-[32px]"
          >
            {email}
          </a>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={
            status === "copied"
              ? `Endereço ${email} copiado`
              : `Copiar endereço de e-mail ${email}`
          }
          className={`inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[6px] border px-4 py-2 text-[14px] font-medium leading-none transition-colors duration-150 ease-out sm:w-auto ${
            status === "copied"
              ? "border-[var(--success)] bg-[var(--success-bg)] text-[var(--success)]"
              : "border-[var(--border-interactive)] bg-transparent text-[var(--ink)] hover:bg-[var(--surface-hover)]"
          }`}
        >
          {status === "copied" ? (
            <>
              <Check
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Copiado</span>
            </>
          ) : status === "error" ? (
            <span>Erro ao copiar</span>
          ) : (
            <>
              <Copy
                className="h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span className="sm:hidden">Copiar e-mail</span>
              <span className="hidden sm:inline">Copiar</span>
            </>
          )}
        </button>
      </div>

      <div role="status" aria-live="polite">
        {status === "copied" ? (
          <p className="mt-2.5 flex items-start gap-1.5 text-[13px] font-medium leading-[1.45] text-[var(--success)]">
            <Check
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>
              Endereço {email} copiado para a área de transferência.
            </span>
          </p>
        ) : status === "error" ? (
          <p className="mt-2.5 text-[13px] font-medium leading-[1.45] text-[var(--accent-text)]">
            Não foi possível copiar automaticamente. Use o link de e-mail acima.
          </p>
        ) : null}
      </div>
    </div>
  );
}
