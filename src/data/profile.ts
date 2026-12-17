import type { ProfileData } from "@/types/portfolio";

export const profile: ProfileData = {
  nome: "Jonathan de Lima Gomes",
  nomeCurto: "Jonathan Gomes",
  marcaCurta: "JG",
  localizacaoEyebrow: "JUNDIAÍ, SP · REMOTO BRASIL / HÍBRIDO SP",
  localizacaoHero: "Jundiaí, SP · Remoto Brasil ou Híbrido SP",
  localizacaoCurta: "Jundiaí, SP",
  disponibilidade:
    "Disponível para atuação Remota (Brasil) ou Híbrida em Jundiaí/SP e São Paulo/SP.",
  cargoHeadline: "Engenheiro de Software Full Stack",
  focoHeadline: "Aplicações Web & IA Aplicada",
  headlineCompleta:
    "Engenheiro de Software Full Stack · Aplicações Web & IA Aplicada",
  propostaValor:
    "Construção e evolução de aplicações web ponta a ponta — de APIs REST, integrações e bancos SQL em C#/.NET 8 a interfaces modernas em TypeScript, React e Next.js, unindo fundamentos de engenharia, desenvolvimento assistido por IA e foco em soluções com IA aplicada.",
  heroHighlights: [
    {
      label: "ATUAÇÃO",
      value: "Desde mar/2024",
      detail: "Produção full stack",
    },
    {
      label: "STACK PRINCIPAL",
      value: "C#/.NET 8 · TypeScript",
      detail: "React, Next.js, SQL e Cloud",
    },
    {
      label: "FORMAÇÃO",
      value: "Ciência da Computação",
      detail: "UniAnchieta, 2020–2024",
    },
    {
      label: "FRENTE ATUAL",
      value: "IA Aplicada",
      detail: "Desenvolvimento assistido por IA",
    },
  ],
  sobreResumo: [
    "Bacharel em Ciência da Computação (Grupo Anchieta / UniAnchieta, 2020–2024), com atuação em produção desde março de 2024 construindo e evoluindo aplicações web full stack em C#, .NET 8, ASP.NET Core, ASP.NET MVC e Entity Framework/LINQ no back-end, além de TypeScript, React, Next.js e Tailwind CSS no front-end.",
    "No dia a dia, atuo com APIs REST, integrações externas, webhooks, leitura e processamento de arquivos (PDFs, extratos bancários e TXT), além de modelagem e otimização SQL. Aplico SOLID, Clean Architecture, testes unitários, CI/CD, fluxo ágil (Scrum/Kanban), desenvolvimento assistido por IA para acelerar entregas com critério técnico e apoio em Docker, Azure e AWS.",
    "Antes do desenvolvimento de software, construí base de dois anos em TI corporativa e ERP SAP — trazendo visão prática de operação, clareza na leitura de regras de negócio e foco em estabilidade.",
  ],
  experiencias: [
    {
      empresa: "Escritório Inteligente",
      cargo: "Engenheiro de Software Full Stack",
      periodo: "MAR 2024 — ATUAL",
      local: "Jundiaí, SP",
      modalidade: "Híbrido",
      atual: true,
      destaques: [
        "Desenvolvimento ponta a ponta de aplicações web em C#, .NET 8, ASP.NET Core, ASP.NET MVC, Entity Framework/LINQ, TypeScript, React.js e Next.js.",
        "Construção e manutenção de APIs REST, integrações externas, webhooks e rotinas de leitura e processamento de PDFs, extratos bancários e arquivos TXT.",
        "Modelagem e otimização de consultas SQL (SQL Server, PostgreSQL e MySQL), troubleshooting em produção e melhoria contínua de performance.",
        "Aplicação de SOLID, Clean Architecture, testes unitários, CI/CD, fluxo ágil (Scrum/Kanban), desenvolvimento assistido por IA e apoio em Docker, Azure e AWS.",
      ],
    },
    {
      empresa: "DYNATECH Indústrias Químicas Ltda",
      cargo: "Estagiário de TI",
      periodo: "JUL 2021 — JUL 2023",
      local: "Itupeva, SP",
      atual: false,
      destaques: [
        "Suporte técnico N1/N2 em sistemas internos corporativos e ERP SAP, com diagnóstico e resolução de incidentes operacionais.",
        "Gestão de contas, acessos e permissões em ambientes Windows e SAP.",
        "Interface direta com áreas operacionais e de negócio para traduzir necessidades do dia a dia em rotinas estáveis.",
      ],
    },
  ],
  formacao: {
    curso: "Bacharelado em Ciência da Computação",
    instituicao: "Grupo Anchieta / UniAnchieta",
    periodo: "2020–2024",
  },
  idiomas: [
    { idioma: "Português", nivel: "Nativo" },
    { idioma: "Inglês", nivel: "Básico" },
  ],
  selosLinkedIn: ["Git", "Desenvolvimento de front-end"],
  competencias: [
    {
      indice: "01",
      titulo: "Back-end & Integrações",
      descricao:
        "Serviços sustentáveis, APIs REST confiáveis, webhooks e rotinas de leitura e processamento de documentos.",
      itens: [
        "C#",
        ".NET 8",
        "ASP.NET Core",
        "ASP.NET MVC",
        "Entity Framework",
        "LINQ",
        "APIs REST",
        "Webhooks",
        "PDF, extratos e TXT",
      ],
    },
    {
      indice: "02",
      titulo: "Front-end & Produto Web",
      descricao:
        "Interfaces rápidas, responsivas e acessíveis com tipagem forte e foco em clareza para quem usa.",
      itens: [
        "TypeScript",
        "JavaScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
    },
    {
      indice: "03",
      titulo: "Dados & Persistência",
      descricao:
        "Modelagem relacional consistente e otimização de consultas SQL para sistemas em produção.",
      itens: [
        "SQL Server",
        "PostgreSQL",
        "MySQL",
        "Modelagem SQL",
        "Otimização de Consultas",
      ],
    },
    {
      indice: "04",
      titulo: "Arquitetura, Qualidade, Cloud & Fluxo",
      descricao:
        "Fundamentos de arquitetura, testes, automação de entrega e desenvolvimento assistido por IA.",
      itens: [
        "SOLID",
        "Clean Architecture",
        "Arquitetura de software",
        "Testes unitários",
        "CI/CD",
        "Docker",
        "Azure",
        "AWS",
        "Git",
        "GitHub",
        "Scrum",
        "Kanban",
        "Desenvolvimento assistido por IA",
      ],
    },
  ],
  focoAtual: {
    badge: "FOCO ATUAL",
    titulo: "IA Aplicada & Automação Inteligente",
    descricao:
      "Construção de aplicações web e fluxos com inteligência artificial aplicada, apoiados em fundamentos de engenharia de software, desenvolvimento assistido por IA e revisão técnica rigorosa.",
    itens: [
      "IA Aplicada",
      "Automação Inteligente",
      "Desenvolvimento assistido por IA",
      "Aplicações Web + IA",
    ],
  },
  contatos: {
    curriculo: {
      label: "Baixar Currículo (PDF)",
      href: "/jonathan-curriculo.pdf",
      filename: "jonathan-curriculo.pdf",
    },
    email: {
      label: "E-mail",
      address: "jlgomess12@gmail.com",
      href: "mailto:jlgomess12@gmail.com",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "/in/jonathan-de-lima-gomes",
      href: "https://www.linkedin.com/in/jonathan-de-lima-gomes",
    },
    github: {
      label: "GitHub",
      handle: "/Jonathanlg01",
      href: "https://github.com/Jonathanlg01",
    },
  },
  seo: {
    title: "Jonathan de Lima Gomes — Engenheiro de Software Full Stack",
    description:
      "Portfólio profissional de Jonathan de Lima Gomes. Engenheiro de Software Full Stack (C#/.NET 8, TypeScript, React, Next.js, SQL, Docker, Cloud) com foco em aplicações web ponta a ponta e IA aplicada.",
    keywords: [
      "Jonathan de Lima Gomes",
      "Engenheiro de Software Full Stack",
      "Desenvolvedor Full Stack",
      "C#",
      ".NET 8",
      "ASP.NET Core",
      "TypeScript",
      "React",
      "Next.js",
      "SQL",
      "IA Aplicada",
      "Jundiaí SP",
    ],
    ogEyebrow: "PORTFÓLIO · ENGENHARIA DE SOFTWARE",
    ogSummary:
      "Aplicações web ponta a ponta em C#/.NET 8, TypeScript, React, Next.js e SQL — com foco atual em soluções com IA aplicada.",
    ogStack: ["C# / .NET", "TypeScript", "Next.js", "SQL", "Cloud"],
    ogLocation: "JUNDIAÍ, SP · BRASIL",
  },
};
