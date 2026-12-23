// Variáveis configuradas no painel do Cloudflare (Etapa B2)
interface Env {
  RESEND_API_KEY: string
  CONTATO_EMAIL: string
}

// Formato dos dados depois de validados
interface DadosContato {
  nome: string
  email: string
  mensagem: string
}

// Monta uma resposta JSON com o status HTTP informado
function responder(corpo: object, status = 200): Response {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: { "Content-Type": "application/json" },
  })
}

// Confere se os dados recebidos são válidos.
// Retorna os dados limpos ou null se algo estiver errado.
function validar(dados: unknown): DadosContato | null {
  if (typeof dados !== "object" || dados === null) return null

  const { nome, email, mensagem } = dados as Record<string, unknown>

  if (
    typeof nome !== "string" ||
    typeof email !== "string" ||
    typeof mensagem !== "string"
  ) {
    return null
  }

  const nomeLimpo = nome.trim()
  const emailLimpo = email.trim()
  const mensagemLimpa = mensagem.trim()

  if (nomeLimpo.length < 2 || nomeLimpo.length > 100) return null
  if (emailLimpo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) return null
  if (mensagemLimpa.length < 10 || mensagemLimpa.length > 5000) return null

  return { nome: nomeLimpo, email: emailLimpo, mensagem: mensagemLimpa }
}

// Executada quando chega uma requisição POST em /api/contato
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // 1. Confere se os segredos estão configurados
  if (!env.RESEND_API_KEY || !env.CONTATO_EMAIL) {
    console.error("Variáveis de ambiente ausentes")
    return responder({ ok: false, erro: "Serviço indisponível no momento." }, 500)
  }

  // 2. Lê o corpo da requisição
  let corpo: unknown
  try {
    corpo = await request.json()
  } catch {
    return responder({ ok: false, erro: "Formato inválido." }, 400)
  }

  // 3. Valida os campos
  const dados = validar(corpo)
  if (!dados) {
    return responder({ ok: false, erro: "Verifique os campos e tente novamente." }, 400)
  }

  // 4. Envia o e-mail pela API do Resend
  const resposta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfólio <onboarding@resend.dev>",
      to: [env.CONTATO_EMAIL],
      reply_to: dados.email,
      subject: `Portfólio: mensagem de ${dados.nome}`,
      text: `Nome: ${dados.nome}\nE-mail: ${dados.email}\n\n${dados.mensagem}`,
    }),
  })

  if (!resposta.ok) {
    console.error("Falha no Resend. Status:", resposta.status)
    return responder({ ok: false, erro: "Não foi possível enviar a mensagem." }, 502)
  }

  // 5. Tudo certo
  return responder({ ok: true })
}