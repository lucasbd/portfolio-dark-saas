// Formato de cada projeto exibido no portfólio
export interface Projeto {
  titulo: string
  categoria: string
  descricao: string
  tecnologias: string[]
  link?: string // "?" = opcional: nem todo projeto tem link público
  caso?: string // slug do estudo de caso, se o projeto tiver uma página própria
  repositorio?: string // link do código no GitHub, se for público
}

export const projetos: Projeto[] = [
  {
  titulo: "Tô na Ilha",
  categoria: "IA · Serverless",
  descricao:
    "Skill Alexa para Echo Show que dá a editores de vídeo acesso rápido a manuais e abre chamados de suporte por voz, de forma guiada. Usada por cerca de 30 editores.",
  tecnologias: [
    "Alexa Skills Kit",
    "APL",
    "AWS Lambda",
    "Node.js",
    "Amazon SES",
    "BigQuery",
    "OAuth2/JWT",
    "OpenAI API",
  ],
  caso: "to-na-ilha",
},
  {
  titulo: "Finance App",
  categoria: "Full stack · Cloud",
  descricao:
    "Finanças pessoais com autenticação, parcelamento preciso em centavos, limites mensais com alertas por cor, relatórios com gráficos e exportação em Excel e CSV.",
  tecnologias: [
    "React",
    "TypeScript",
    "Supabase Auth",
    "PostgreSQL + RLS",
    "Edge Functions",
    "Recharts",
    "ExcelJS",
    "Cloudflare Pages",
  ],
  caso: "finance-app",
  link: "https://seusaldo.pages.dev",
  repositorio: "https://github.com/lucasbd/finance-app",
},
  {
    titulo: "IT Tools",
    categoria: "Automação · Infra",
    descricao:
      "Painel que monitora a disponibilidade de estações de trabalho e registra o histórico de uso.",
    tecnologias: ["Node.js", "Express", "React", "TypeScript", "SQLite", "shadcn/ui"],
  },
]

// Faixa de tecnologias exibida abaixo do Hero
export const tecnologias: string[] = [
  "AWS",
  "Google Cloud",
  "Cloudflare",
  "OpenAI",
  "Node.js",
  "React",
  "TypeScript",
  "PostgreSQL",
  "Git",
  "PowerShell",
]

// Dados pessoais usados na Navbar, no Hero e no Contato
export const perfil = {
    nome: "Lucas Oliveira",
    github: "https://github.com/lucasbd",
    linkedin: "https://www.linkedin.com/in/oliveira-lucas/",
    repositorio: "https://github.com/lucasbd/portfolio-dark-saas",
}