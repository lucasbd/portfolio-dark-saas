import { useState, type SubmitEvent } from "react"
import { perfil } from "../data/portfolio"

//As 4 situações possiveis do formulario
type Status = "ocioso" | "enviando" | "sucesso" | "erro"

// Formato da resposta da nossa API
interface RespostaApi {
    ok: boolean
    erro?: string
}

export default function Contato() {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [mensagem, setMensagem] = useState("")
    const [status, setStatus] = useState<Status>("ocioso")
    const [aviso, setAviso] = useState("")

    async function enviar(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault() // impede o navegador de recarregar a pagina

        setStatus("enviando")
        setAviso("")

        try {
            const resposta = await fetch("/api/contato", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({ nome, email, mensagem}),
            })

            // Se a repsosta não for JSON (ex.: pagina erro), vira null
            const dados = (await resposta.json().catch(() => null)) as RespostaApi | null

            if (!resposta.ok || !dados || !dados.ok) {
                throw new Error(dados?.erro ?? "Não foi possivel enviar a mensagem.")
            }

            setStatus("sucesso")
            setAviso("Mensagem enviada! Responderei em breve.")
            setNome("")
            setEmail("")
            setMensagem("")
        } catch (erro) {
            setStatus("erro")
            setAviso( erro instanceof Error ? erro.message : "Não foi possível enviar a mensagem.")
        }
    }

    const estiloCampo = "w-full rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-50 placeholder:text-zinc-500 outline-none transition focus:border-blue-500"

    return (
        <section id="contato" className="border-t border-zinc-800 px-6 py-20">
            <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
                {/* Coluna da esquerda: texto e links */}
                <div>
                    <h2 className="text-3xl font-bold">Vamos conversar?</h2>
                    <p className="mt-3 text-zinc-400">
                       Tem uma oportunidade, uma ideia de projeto ou quer trocar uma ideia sobre DevOps e desenvolvimento? Mande uma mensagem.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <a href={perfil.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium transition hover:border-zinc-500">
                                LinkedIn
                        </a>
                        <a href={perfil.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium transition hover:border-zinc-500">
                                GitHub
                        </a>
                    </div>
                </div>

                {/* Coluna da direita: formulário */}
                <form onSubmit={enviar} className="space-y-4">
                    <div>
                        <label htmlFor="contato-nome" className="mb-1.5 block text-sm text-zinc-300">
                            Nome
                        </label>
                        <input id="contato-nome" type="text" required minLength={2} maxLength={100} autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)}
                        className={estiloCampo}/>
                    </div>
                    <div>
            <label htmlFor="contato-email" className="mb-1.5 block text-sm text-zinc-300">
              E-mail
            </label>
            <input
              id="contato-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={estiloCampo}
            />
          </div>

          <div>
            <label htmlFor="contato-mensagem" className="mb-1.5 block text-sm text-zinc-300">
              Mensagem
            </label>
            <textarea
              id="contato-mensagem"
              required
              minLength={10}
              maxLength={5000}
              rows={5}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              className={estiloCampo}
            />
          </div>

          <button
            type="submit"
            disabled={status === "enviando"}
            className="w-full rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 disabled:opacity-50"
          >
            {status === "enviando" ? "Enviando..." : "Enviar mensagem"}
          </button>

          <p
            aria-live="polite"
            className={`text-sm ${status === "erro" ? "text-red-400" : "text-green-400"}`}
          >
            {aviso}
          </p>
                </form>
            </div>
        </section>
    )
}