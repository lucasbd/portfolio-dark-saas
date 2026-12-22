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
    tecnologias: ["Alexa Skills Kit", "APL", "AWS Lambda", "Node.js", "OpenAI", "RAG", "BigQuery", "Amazon SES"],
  },
  {
    titulo: "Finance App",
    categoria: "Full stack · Cloud",
    descricao:
      "Aplicação de finanças pessoais com autenticação, isolamento de dados por usuário, relatórios e insights automáticos.",
    tecnologias: ["React", "TypeScript", "Tailwind", "Supabase", "RLS", "Cloudflare Pages"],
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
  "OpenAI",
  "Node.js",
  "React",
  "TypeScript",
  "Supabase",
  "Cloudflare",
]

// Dados pessoais usados na Navbar, no Hero e no Contato
export const perfil = {
    nome: "Lucas Oliveira",
    github: "https://github.com/lucasbd",
    linkedin: "https://www.linkedin.com/in/oliveira-lucas/",
}