# Portfólio Profissional — Jonathan de Lima Gomes

Portfólio estático (SSG) em **Next.js (App Router)**, **TypeScript** e **Tailwind CSS**, com sistema editorial duplo (**Light Mode** e **Dark Mode** sem flash de tema), acessibilidade WCAG 2.1 AA/AAA, Open Graph gerado estaticamente e vitrine de projetos orientada a dados.

## Stack principal

- **Framework:** Next.js (App Router, SSG estático)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS v4 + design tokens CSS (`:root` e `.dark`)
- **Tipografia:** Bricolage Grotesque, Source Sans 3 e Fira Code via `next/font/google`
- **Ícones:** Lucide React

## Como executar localmente

```bash
npm install
npm run dev
```

Verificações de qualidade e build de produção:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Como adicionar novos projetos (sem editar layout)

Edite `src/data/projects.ts` adicionando um novo objeto que siga o contrato `ProjectItem` (`src/types/portfolio.ts`) com `publicado: true`.

- `0` itens publicados: a seção de projetos e o link no cabeçalho são ocultados automaticamente.
- `1` item publicado: destaque editorial em largura total.
- `2+` itens publicados: grade responsiva de 2 colunas no desktop e 1 coluna no mobile.
