export interface ContactCurriculo {
  label: string;
  href: string;
  filename: string;
}

export interface ContactEmail {
  label: string;
  address: string;
  href: string;
}

export interface ContactExternalLink {
  label: string;
  handle: string;
  href: string;
}

export interface ProfileContacts {
  curriculo: ContactCurriculo;
  email: ContactEmail;
  linkedin: ContactExternalLink;
  github: ContactExternalLink;
}

export interface ExperienceItem {
  empresa: string;
  cargo: string;
  periodo: string;
  local: string;
  modalidade?: string;
  atual: boolean;
  destaques: string[];
}

export interface EducationItem {
  curso: string;
  instituicao: string;
  periodo: string;
}

export interface LanguageItem {
  idioma: string;
  nivel: string;
}

export interface SkillGroup {
  indice: string;
  titulo: string;
  descricao: string;
  itens: string[];
}

export interface FocusBlock {
  badge: string;
  titulo: string;
  descricao: string;
  itens: string[];
}

export interface HeroHighlightItem {
  label: string;
  value: string;
  detail: string;
}

export interface ProfileSeo {
  title: string;
  description: string;
  keywords: string[];
  ogEyebrow: string;
  ogSummary: string;
  ogStack: string[];
  ogLocation: string;
}

export interface ProfileData {
  nome: string;
  nomeCurto: string;
  marcaCurta: string;
  localizacaoEyebrow: string;
  localizacaoHero: string;
  localizacaoCurta: string;
  disponibilidade: string;
  cargoHeadline: string;
  focoHeadline: string;
  headlineCompleta: string;
  propostaValor: string;
  heroHighlights: HeroHighlightItem[];
  sobreResumo: string[];
  experiencias: ExperienceItem[];
  formacao: EducationItem;
  idiomas: LanguageItem[];
  selosLinkedIn: string[];
  competencias: SkillGroup[];
  focoAtual: FocusBlock;
  contatos: ProfileContacts;
  seo: ProfileSeo;
}

export type ProjectType = "case-estudo" | "projeto-pessoal";

export interface ProjectItem {
  slug: string;
  titulo: string;
  subtitulo: string;
  tipo: ProjectType;
  badge?: string;
  publicado: boolean;
  contexto: string;
  problema: string;
  solucao: string;
  aprendizados: string;
  tecnologias: string[];
  linkRepositorio?: string;
  linkDemo?: string;
}
