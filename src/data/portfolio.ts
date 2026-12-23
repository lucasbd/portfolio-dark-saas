// Formato de cada projeto exibido no portfólio
export interface Projeto {
  titulo: string
  categoria: string
  descricao: string
  tecnologias: string[]
  link?: string // "?" = opcional: nem todo projeto tem link público
}

export const projetos: Projeto[] = [
  {
    titulo: "Tô na Ilha",
    categoria: "IA · Serverless",
    descricao:
      "Assistente de voz e tela para Echo Show que responde dúvidas operacionais com IA e busca em documentação (RAG).",
    tecnologias: [
    "Alexa Skills Kit",
    "APL",
    "AWS Lambda",
    "Node.js",
    "OpenAI RAG",
    "BigQuery",
    "OAuth2/JWT",
    "Amazon SES",
  ],
  },
  {
  titulo: "Finance App",
  categoria: "Full stack · Cloud",
  descricao:
    "Finanças pessoais com autenticação, parcelamento preciso em centavos, orçamento por categoria com alertas, relatórios com gráficos e exportação para Excel.",
  tecnologias: [
    "React",
    "TypeScript",
    "Vite",
    "Supabase Auth",
    "PostgreSQL + RLS",
    "Recharts",
    "ExcelJS",
    "Cloudflare Pages",
  ],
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