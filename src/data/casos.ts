//Formato de um estudo de caso (página própria de cada projeto)
export interface EstudoDeCaso {
    slug: string // vira o endereço: /projetos/to-na-ilha
    titulo: string
    resumo: string
    contexto: string
    problema: string[]
    solucao: string
    oQueEuFiz: string[]
    desafios: { titulo: string; descricao: string }[]
    beneficios: string[]
    tecnologias: string[]
    observacoes: string[]
    proximasEvolucoes: string[]
    midias: { tipo: "imagem" | "video"; src: string; legenda: string }[]
    dialogo?: { de: "usuario" | "alexa", texto: string }[]
    tituloProblema?: string // título da seção "O problema" (padrão: "O problema")

}

export const toNaIlha: EstudoDeCaso = {
    slug: "to-na-ilha",
    titulo: "Tô na Ilha: skill Alexa para editores de vídeo",
    resumo:
        "Skill de voz e tela para Alexa Echo Show que dá a editores de vídeo acesso rápido a manuais e orientações e permite abrir chamados de suporte por voz, de forma guiada. Utilizada por cerca de 30 editores.",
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
        "Abertura de chamado por voz em etapas (identificação, local, urgência, tipo de falha, descrição e confirmação), com atributos de sessão. Em cada etapa, a tela do Echo Show exibe as opções, e o editor responde por voz.",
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
        "Adoção: cerca de 30 editores.",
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
    ],
    proximasEvolucoes: [],
    midias: [
        { tipo: "imagem", src: "/casos/to-na-ilha/01-menu-inicial.png", legenda: "Menu inicial da skill no Echo Show 8, com acesso por toque ou voz." },
        { tipo: "imagem", src: "/casos/to-na-ilha/05-abertura-de-chamado.png", legenda: "Abertura de chamado guiada por voz, uma pergunta por etapa." },
        { tipo: "imagem", src: "/casos/to-na-ilha/06-tipo-de-falha.png", legenda: "Durante o diálogo, a tela exibe as opções, e o editor responde por voz dizendo apenas o número." },
        { tipo: "imagem", src: "/casos/to-na-ilha/03-ultimos-chamados.png", legenda: "Consulta dos últimos chamados, com cor por status. Dados ilustrativos." },
        { tipo: "imagem", src: "/casos/to-na-ilha/04-visualizador-manuais.png", legenda: "Visualizador de manuais paginado, com navegação por toque." },
        { tipo: "imagem", src: "/casos/to-na-ilha/02-assistente-conversa.png", legenda: "Assistente de conversa com IA para dúvidas gerais." },
    ],
    dialogo: [
        { de: "usuario", texto: "Tô na Ilha" },
        { de: "alexa", texto: "Olá! Como posso ajudar?" },
        { de: "usuario", texto: "Abrir um chamado" },
        { de: "alexa", texto: "Qual seu nome e sobrenome?" },
        { de: "usuario", texto: "Lucas" },
        { de: "alexa", texto: "Qual o número da ilha?" },
        { de: "usuario", texto: "Seis" },
        { de: "alexa", texto: "Quanto tempo falta para o produto ir ao ar? Escolha uma das opções da tela." },
        { de: "usuario", texto: "Mais de seis horas" },
        { de: "alexa", texto: "Qual é o tipo de falha? Escolha um número de 1 a 4." },
        { de: "usuario", texto: "Quatro" },
        { de: "alexa", texto: "Qual o problema na ilha?" },
        { de: "usuario", texto: "A ilha está travando" },
        { de: "alexa", texto: "Você deseja enviar o chamado? Por favor, diga Sim ou Não." },
        { de: "usuario", texto: "Sim" },
        { de: "alexa", texto: "Obrigada, Lucas. Já informamos para o suporte sobre o problema." },
    ],
}

export const financeApp: EstudoDeCaso = {
  slug: "finance-app",
  titulo: "Finance App: controle financeiro pessoal",
  resumo:
    "Aplicação web de controle financeiro pessoal, com autenticação, isolamento de dados por usuário no banco, parcelamento calculado em centavos, limites mensais por subcategoria, relatórios e exportação em Excel e CSV. Publicada no Cloudflare Pages, com código aberto no GitHub.",
  contexto:
    "Projeto pessoal desenvolvido para praticar o que aprendi no curso Full Stack. Construí a aplicação com React, TypeScript e Supabase, com o apoio do ChatGPT para implementar, aprender e depurar. Antes de abrir o código, fiz uma auditoria de segurança do histórico do repositório e das dependências.",
  tituloProblema: "Objetivo",
  problema: [
    "Construir uma aplicação completa, da interface ao banco de dados, com autenticação e regras de negócio reais.",
    "Garantir que cada usuário acesse apenas os próprios dados, com a segurança aplicada no banco, e não só na interface.",
    "Calcular valores e datas financeiras sem erros de arredondamento ou de fuso horário.",
    "Publicar a aplicação e o código com segurança: sem chaves no repositório e com dependências auditadas.",
  ],
  solucao:
    "Uma aplicação React que consome o Supabase diretamente: autenticação e PostgreSQL com Row Level Security para os dados, e Edge Functions para as operações que precisam rodar no servidor, como o envio de e-mail de contato e a exclusão de conta. A interface é hospedada no Cloudflare Pages, e saldo, gráficos e relatórios são calculados no navegador a partir das transações do usuário.",
  oQueEuFiz: [
    "Fluxo de conta completo: cadastro com confirmação por e-mail, login, recuperação de senha, rotas privadas e exclusão da própria conta com confirmação digitada.",
    "Lançamento de receitas e despesas com valor mascarado em reais, despesas parceladas (uma transação por parcela, com data mensal) e marcação de compras no cartão de crédito.",
    "Dashboard com saldo que pode ser ocultado, gráficos por categoria e por subcategoria, receitas e despesas por mês e limites mensais com barra de progresso.",
    "Relatórios por período (30 dias, 90 dias, 1 ano ou personalizado), com ranking das maiores subcategorias e evolução agrupada por dia, semana ou mês conforme o tamanho do período.",
    "Exportação em Excel (.xlsx) e CSV, por mês ou ano e por tipo de transação.",
    "Gestão de categorias e subcategorias, com criação automática das categorias padrão no primeiro acesso.",
    "Duas Edge Functions no Supabase: envio do formulário de contato pelo Resend e exclusão da conta do usuário autenticado.",
    "Correções de cálculo e de datas, segredos fora do código e auditoria do histórico do Git e das dependências antes de publicar o repositório.",
  ],
  desafios: [
    {
      titulo: "Isolamento de dados no banco",
      descricao:
        "As consultas do app não filtram por usuário: quem garante que cada pessoa veja apenas os próprios dados são as políticas de Row Level Security do PostgreSQL (auth.uid() = user_id). A segurança fica no banco, e não depende do código da interface.",
    },
    {
      titulo: "Datas sem erro de fuso horário",
      descricao:
        "As datas são tratadas pelos números do formato AAAA-MM-DD, sem criar objetos Date a partir do texto, para que o fuso nunca desloque o dia. A soma de meses respeita o último dia do mês: 31/01 mais um mês resulta em 28/02.",
    },
    {
      titulo: "Parcelamento em centavos",
      descricao:
        "O total é dividido em centavos inteiros e a sobra é somada à primeira parcela. Assim, R$ 100,00 em 3 vezes vira R$ 33,34 + R$ 33,33 + R$ 33,33, e a soma sempre fecha com o valor da compra.",
    },
    {
      titulo: "Categorias que preservam o histórico",
      descricao:
        "Cada categoria tem um código interno fixo, e é ele que as transações e os limites guardam. Renomear muda só o nome exibido. Remover apenas desativa a categoria, e criar outra com o mesmo nome a reativa.",
    },
    {
      titulo: "Exclusão de conta no servidor",
      descricao:
        "A Edge Function delete-account identifica o usuário pelo token da sessão, nunca por um dado enviado na requisição. As chaves estrangeiras com ON DELETE CASCADE removem transações, categorias e limites junto com a conta.",
    },
    {
      titulo: "Formulário de contato protegido",
      descricao:
        "A função de contato valida os campos, limita o tamanho, escapa o HTML e usa um campo isca (honeypot) contra robôs. Os limites de tamanho também são aplicados no banco de dados.",
    },
  ],
  beneficios: [
    "Aplicação publicada e funcional, com código aberto no GitHub.",
    "Dados de cada usuário isolados no banco por Row Level Security.",
    "Repositório sem chaves, tokens ou senhas, com histórico auditado antes da publicação.",
    "Dependências auditadas com npm audit, sem vulnerabilidades conhecidas na data da auditoria.",
    "Documentação com decisões técnicas, segurança e limitações conhecidas.",
  ],
  tecnologias: [
    "React 19",
    "TypeScript",
    "Vite",
    "Tailwind CSS 4",
    "React Router 7",
    "Recharts",
    "ExcelJS",
    "Supabase Auth",
    "PostgreSQL + RLS",
    "Supabase Edge Functions",
    "Resend",
    "Cloudflare Pages",
  ],
  observacoes: [
    "Projeto de portfólio: ao testar, use dados fictícios. A conta pode ser excluída a qualquer momento em Configurações.",
    "Versão atual: v0.8.0.",
  ],
  proximasEvolucoes: [
    "Testes automatizados.",
    "Resolver as pendências do ESLint, como regras de React Hooks e uso de any.",
    "Versionar o esquema do banco e as políticas de RLS no repositório.",
    "Levar parte dos cálculos para o servidor, para contas com histórico muito grande.",
    "Configurar um SMTP próprio para os e-mails de autenticação.",
  ],
  midias: [
  { tipo: "imagem", src: "/casos/finance-app/01-dashboard.png", legenda: "Dashboard com divisão 50/30/20, despesas por categoria e receitas e despesas por mês." },
  { tipo: "imagem", src: "/casos/finance-app/02-nova-transacao.png", legenda: "Lançamento de receitas e despesas, com parcelamento e marcação de compra no crédito." },
  { tipo: "imagem", src: "/casos/finance-app/03-historico.png", legenda: "Histórico com filtros por período e tipo. Despesas parceladas viram um lançamento por mês." },
  { tipo: "imagem", src: "/casos/finance-app/04-limites-por-categoria.png", legenda: "Gastos por subcategoria no mês, com definição de limites mensais." },
  { tipo: "imagem", src: "/casos/finance-app/05-relatorios.png", legenda: "Relatórios por período, com insights e resumo analítico das maiores subcategorias." },
  { tipo: "imagem", src: "/casos/finance-app/06-exportacao.png", legenda: "Exportação das transações em Excel ou CSV, por mês ou ano." },
],
}

// Lista de todos os casos. Cada projeto novo entra aqui.
export const casos: EstudoDeCaso[] = [toNaIlha, financeApp]

// Procura um caso pelo slug. Devolve undefined se não existir.
export function buscarCaso(slug: string): EstudoDeCaso | undefined {
    return casos.find((caso) => caso.slug === slug)
}