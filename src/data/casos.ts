//Formato de um estudo de caso (página própria de cada projeto)
export interface EstudoDeCaso{
    slug: string // vira o endereço: /projetos/to-na-ilha
    titulo: string
    resumo: string
    contexto: string
    problema: string[]
    solucao: string
    oQueEuFiz: string[]
    desafios: {titulo: string; descricao: string} []
    beneficios: string[]
    tecnologias: string[]
    observacoes: string[]
    proximasEvolucoes: string[]
    midias: {tipo: "image" | "video"; src: string; legenda: string}[]
}

export const toNaIlha: EstudoDeCaso = {
  slug: "to-na-ilha", 
  titulo: "Tô na Ilha: skill Alexa para editores de vídeo",
  resumo: "Skill de voz e tela para Alexa Echo Show que dá a editores de vídeo acesso rápido a manuais e orientações e permite abrir chamados de suporte por voz, de forma guiada. Usada por cerca de 30 editores em 3 regionais: BH, Brasília e Recife.",
  contexto: "Projeto desenvolvido por mim, do zero, para a equipe de edição de vídeo. Foi minha primeira skill Alexa e a primeira vez que usei AWS Lambda, OAuth e BigQuery. Aprendi cada tecnologia durante o desenvolvimento, com a documentação da Amazon e o ChatGPT para gerar e depurar código.",
  problema: [
    "Abrir um chamado no portal corporativo era confuso, com muitas opções.",
    "Editores novatos, ou quem passava a usar uma nova máquina, ainda precisavam criar um perfil.",
    "Muitos problemas ficavam só no boca a boca ou em ligações, sem registro.",
  ],
  solucao:
    "Menu por toque e voz que reúne manuais, fluxos e diagnósticos guiados e conduz o editor, em etapas, até a abertura do chamado, sem navegar pelo portal.",
  oQueEuFiz: [
    "Modelo de interação (intents, slots e frases de exemplo), criado por mim. Os manuais vieram da equipe de edição.",
    "Mais de 60 handlers em Node.js (ASK SDK), organizados em módulos.",
    "Abertura de chamado por voz em etapas (identificação, local, urgência, tipo de falha, descrição e confirmação), com atributos de sessão.",
    "Integração com uma automação existente de abertura de incidentes: o diálogo gera um e-mail em formato pré-definido, acordado com o time de processos, e a IA reescreve o relato falado em descrição resumida e detalhada.",
    "API de e-mail serverless: testei vários provedores e construí uma função AWS Lambda com Amazon SES, com política IAM própria, acesso por token, testes no Postman e alerta de custo no AWS Budgets.",
    "Consulta aos últimos chamados com autenticação JWT/OAuth 2.0 e API do BigQuery, com cores por status.",
    "Interface em APL com tema escuro e componentes reutilizáveis, como o visualizador de manuais paginado e o cabeçalho padrão.",
    "Diagnóstico guiado em árvore de telas, fluxos de envio, formatos de material, erros frequentes, FAQ e ramais.",
    "Assistente de conversa com IA para dúvidas gerais, com voz e SSML ajustados para termos em inglês e siglas.",
    "Documentação: application book no padrão corporativo e guia técnico passo a passo da infraestrutura de e-mail.",
  ],
  desafios: [
    {
      titulo: "Diálogo em etapas",
      descricao:
        "O maior desafio. Gerenciar slots, confirmações e correções sem perder o contexto da sessão exigiu várias iterações.",
    },
    {
      titulo: "Limite de tempo da Alexa",
      descricao:
        "Testei um assistente com busca em documentos (RAG). O limite de cerca de 8 segundos por resposta é curto para enviar a pergunta, pesquisar e gerar a resposta, então desativei a busca e mantive o assistente de conversa. Aprendi a reconhecer um limite de plataforma e a decidir com base nele.",
    },
    {
      titulo: "Envio de e-mail",
      descricao:
        "Passei por vários provedores até chegar a uma Lambda própria com SES, trabalhando dentro das restrições do ambiente de testes do serviço.",
    },
  ],
  beneficios: [
    "Mais chamados registrados: o que antes ficava no boca a boca ou em ligações passou a gerar registro.",
    "Abertura mais simples: o diálogo guiado substitui as várias opções do portal e ajuda novatos e quem troca de máquina.",
    "Autonomia: manuais e orientações ficam a uma pergunta de distância.",
    "Adoção: cerca de 30 editores em BH, Brasília e Recife.",
  ],
  tecnologias: [
    "Alexa Skills Kit",
    "APL",
    "Node.js",
    "AWS Lambda",
    "AWS IAM",
    "Amazon SES",
    "OAuth 2.0 / JWT",
    "BigQuery API",
    "OpenAI API",
    "Cloudinary",
  ],
  observacoes: [
    "Skill privada, implantada em modo de desenvolvimento e testada em Echo Show 8 pelo console de desenvolvedor da Amazon.",
    "Imagens e dados de exemplo são fictícios.",
  ],
  proximasEvolucoes: [
    "Migrar credenciais para um gerenciador de segredos.",
    "Retomar a busca em documentos com uma arquitetura assíncrona, que contorne o limite de tempo.",
  ],
  midias: [], // prints ou vídeo com dados fictícios (Etapa C4)
}


// Lista de todos os casos. Cada projeto novo entra aqui.
export const casos: EstudoDeCaso[] = [toNaIlha]

// Procura um caso pelo slug. Devolve undefined se não existir.
export function buscarCaso(slug: string): EstudoDeCaso | undefined {
  return casos.find((caso) => caso.slug === slug)
}