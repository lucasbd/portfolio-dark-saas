interface Mensagem {
    de: "usuario" | "alexa"
    texto: string
}

export default function Conversa({ mensagens }: { mensagens: Mensagem[] }) {
    return (
        <ol className="mx-auto max-w-lg space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5">
            {mensagens.map((mensagem, i) => (
                <li
                    key={i}
                    className={`flex ${mensagem.de === "usuario" ? "justify-end" : "justify-start"}`}
                >
                    <span className="sr-only"> {mensagem.de === "usuario" ? "Editor: " : "Alexa: "}</span>

                    <p className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${mensagem.de === "usuario" ? "bg-blue-600 text-white" : "bg-zinc-800 text-zinc-200"}`}>
                        {mensagem.texto}
                    </p>
                </li>
            ))}
        </ol>
    )
}