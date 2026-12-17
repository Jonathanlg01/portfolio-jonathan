import type { ProjectItem } from "@/types/portfolio";

/**
 * Fonte única de projetos da vitrine.
 *
 * Regras de exibição (PRD v1.1 + Guia Visual):
 * - 0 itens com `publicado: true` → seção de projetos é ocultada (zero cards "Em breve").
 * - 1 item com `publicado: true`  → destaque em largura total (Case #0 na v1).
 * - 2+ itens com `publicado: true` → grade responsiva de 2 colunas no desktop sem mexer no layout.
 */
export const projects: ProjectItem[] = [
  {
    slug: "portfolio-v1",
    titulo: "Este Portfólio — Arquitetura v1",
    subtitulo:
      "Vitrine técnica estática projetada para comunicar posicionamento, stack e contato em menos de 10 segundos e receber novos projetos sem alterações de layout.",
    tipo: "case-estudo",
    badge: "CASE #00 · ESTUDO DE ENGENHARIA",
    publicado: true,
    contexto:
      "Criar um ponto de entrada profissional em PT-BR para processos seletivos de Engenharia de Software Full Stack e IA aplicada, refletindo estritamente experiências e competências reais sem vitrine vazia.",
    problema:
      "Portfólios iniciais costumam pecar por excesso de promessas ('Em breve'), baixa legibilidade em telas móveis ou conteúdo acoplado à interface que exige retrabalho a cada novo projeto.",
    solucao:
      "Aplicação Next.js (App Router) gerada estaticamente (SSG) com contratos TypeScript dedicados (profile.ts e projects.ts), design tokens desacoplados em Tailwind CSS com contraste WCAG 2.1 AA/AAA verificado e layout adaptativo orientado ao volume de itens publicados.",
    aprendizados:
      "Tratar o próprio portfólio como caso real de produto e engenharia comprova clareza técnica desde o primeiro acesso: semântica HTML, acessibilidade por teclado, SEO/Open Graph e extensibilidade orientada a dados.",
    tecnologias: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "SSG",
      "SEO & Open Graph",
      "WCAG 2.1 AA/AAA",
    ],
    linkRepositorio: "https://github.com/Jonathanlg01/portfolio-jonathan",
  },
];

export function getPublishedProjects(items: ProjectItem[] = projects): ProjectItem[] {
  return items.filter((item) => item.publicado);
}
