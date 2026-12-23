# Portfólio | Lucas Oliveira

> Do código à nuvem, com automação e IA.

Portfólio pessoal de **Lucas Oliveira**, desenvolvedor Full Stack com experiência em infraestrutura e em transição para DevOps & Cloud.

🔗 **Acesse:** [lucasbd.pages.dev](https://lucasbd.pages.dev)

public/og-image.png

## ✨ Destaques

- **Deploy contínuo:** cada `git push` na branch `main` publica o site automaticamente no Cloudflare Pages.
- **Backend serverless:** o formulário de contato usa uma Cloudflare Pages Function em TypeScript, sem servidor dedicado.
- **Segredos fora do código:** chaves de API ficam em variáveis de ambiente criptografadas no Cloudflare.
- **Validação em duas camadas:** no navegador, para a experiência do usuário, e no servidor, para a segurança.
- **Acessibilidade:** HTML semântico, campos com rótulos associados e avisos anunciados por leitores de tela (`aria-live`).
- **SEO e compartilhamento:** metatags e Open Graph, com card de prévia para LinkedIn e outras redes.
- **Conteúdo separado do layout:** projetos e tecnologias ficam em um arquivo de dados tipado.

## 🛠️ Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4 |
| Backend | Cloudflare Pages Functions (TypeScript) |
| E-mail | Resend (API REST) |
| Hospedagem e CI/CD | Cloudflare Pages + GitHub |
| Qualidade | ESLint, TypeScript em modo estrito |

## 🏗️ Arquitetura

```text
                 ┌───────────────────────────────────────┐
  git push  ───► │ GitHub ──► Cloudflare Pages (build)   │
                 └───────────────────┬───────────────────┘
                                     │ publica
                                     ▼
┌──────────────┐   POST /api/contato  ┌────────────────────────┐   API   ┌────────┐
│  Site React  │ ───────────────────► │ Pages Function (TS)    │ ──────► │ Resend │ ──► 📧
│  (estático)  │ ◄─────────────────── │ valida + envia e-mail  │         └────────┘
└──────────────┘    { ok: true }      │ segredos em env vars 🔒│
                                      └────────────────────────┘
```

## 📁 Estrutura do projeto

```text
portfolio-dark-saas/
├── functions/
│   ├── api/
│   │   └── contato.ts      # Pages Function: POST /api/contato
│   └── tsconfig.json       # TypeScript do ambiente serverless
├── public/                 # Favicon e imagem de compartilhamento
├── src/
│   ├── components/         # Navbar, Hero, Stack, Projetos, Contato, Rodape
│   ├── data/
│   │   └── portfolio.ts    # Conteúdo: perfil, projetos e tecnologias
│   ├── App.tsx             # Monta a página
│   └── index.css           # Tailwind CSS
├── .dev.vars.example       # Variáveis necessárias (sem valores reais)
└── index.html              # Metatags de SEO e Open Graph
```

## 🚀 Como rodar localmente

**Pré-requisitos:** Node.js 20 ou superior.

```bash
# 1. Clonar e instalar
git clone https://github.com/lucasbd/portfolio-dark-saas.git
cd portfolio-dark-saas
npm install

# 2. Desenvolver a interface (http://localhost:5173)
npm run dev
```

O `npm run dev` não executa a pasta `functions`. Para testar o formulário de contato:

```bash
# 3. Configurar os segredos locais
cp .dev.vars.example .dev.vars   # depois, edite com seus valores

# 4. Gerar o build e simular o Cloudflare (http://localhost:8788)
npm run build
npx wrangler pages dev dist
```

## 🔐 Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `RESEND_API_KEY` | Chave da API do Resend, com permissão apenas de envio |
| `CONTATO_EMAIL` | E-mail que recebe as mensagens do formulário |

- **Local:** arquivo `.dev.vars`, ignorado pelo Git.
- **Produção:** painel do Cloudflare Pages, como variáveis do tipo *Secret*.

## 📜 Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento do Vite |
| `npm run build` | Verificação de tipos e build de produção |
| `npm run lint` | Análise estática com ESLint |
| `npm run preview` | Pré-visualização do build |

## 🗺️ Próximos passos

- [ ] Pipeline no GitHub Actions (lint, build e auditoria de qualidade)
- [ ] Proteção contra spam no formulário (honeypot)
- [ ] Seção "Sobre" com a experiência profissional

## 👤 Autor

**Lucas Oliveira**
[LinkedIn](https://www.linkedin.com/in/oliveira-lucas) · [GitHub](https://github.com/lucasbd)