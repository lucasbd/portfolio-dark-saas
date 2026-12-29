import { Link, useParams } from "react-router-dom"

import { buscarCaso } from "../data/casos"
import SecaoCaso from "../components/SecaoCaso"
import NaoEncontrado from "./NaoEncontrado"
import Galeria from "../components/Galeria"
import Conversa from "../components/Conversa"
import { usePagina } from "../hooks/usePagina"


export default function Caso() {
    const { slug } = useParams()
    const caso = slug ? buscarCaso(slug) : undefined

usePagina(
  caso ? `${caso.titulo} | Lucas Oliveira` : "Página não encontrada | Lucas Oliveira",
  caso ? caso.resumo : "O endereço que você tentou abrir não existe.",
  `/projetos/${slug ?? ""}`,
)

    if (!caso) return <NaoEncontrado />

    return (
        <article className="mx-auto max-w-5xl px-6 py-16">

            {/* VOLTAR */}
            <Link to="/#projetos" className="text-sm text-zinc-400 transition hover:text-zinc-50">
                ← Voltar aos projetos
            </Link>

            {/*APRESENTAÇÃO*/}
            <header className="mt-10 mb-6">

                <span className="font-mono text-sm text-blue-400">
                    Estudo de caso
                </span>

                <h1 className="mt-4 max-w-4xl font-bold leading-tight sm:text-5xl">
                    {caso.titulo}
                </h1>

                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-400">
                    {caso.resumo}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                    {caso.tecnologias.map((tecnologia) => (
                        <span key={tecnologia} className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300">
                            {tecnologia}
                        </span>
                    ))}
                </div>

            </header>

            {/* CONTEXTO */}
            <SecaoCaso titulo="Contexto">
                <p>{caso.contexto}</p>
            </SecaoCaso>

            {/* PROBLEMA*/}
            <SecaoCaso titulo={caso.tituloProblema ?? "O problema"}>
                <ul className="list-disc space-y-3 pl-5">
                    {caso.problema.map((item) => (
                        <li key={item}> {item}</li>
                    ))}
                </ul>
            </SecaoCaso>

            {/* SOLUÇÃO */}
            <SecaoCaso titulo="A solução">
                <p>{caso.solucao}</p>
            </SecaoCaso>


            {caso.midias.length > 0 && (
                <SecaoCaso titulo="Telas da skill">
                    <Galeria midias={caso.midias} />
                </SecaoCaso>
            )}

            {caso.dialogo && (
                <SecaoCaso titulo="Abertura de chamado por voz">
                    <p className="mb-6">
                        O diálogo conduz o editor em etapas, com uma pergunta por vez, até a confirmação do envio.
                        Em cada etapa, o Echo Show mostra na tela as opções disponíveis, e o editor responde por
                        voz, dizendo, por exemplo, apenas o número da opção.
                    </p>
                    <Conversa mensagens={caso.dialogo} />
                </SecaoCaso>
            )}

            {/* CONTRIBUIÇÕES */}
            <SecaoCaso titulo="O que desenvolvi">
                <ul className="space-y-4">
                    {caso.oQueEuFiz.map((item) => (
                        <li key={item} className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                            {item}
                        </li>
                    ))}
                </ul>
            </SecaoCaso>

            {/* DESAFIOS */}
            <SecaoCaso titulo="Desafios técnicos">

                <div className="grid gap-4 md:grid-cols-2">

                    {caso.desafios.map((desafio) => (
                        <div key={desafio.titulo} className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
                            <h3 className="mb-3 font-semibold text-zinc-50">
                                {desafio.titulo}
                            </h3>

                            <p className="text-sm leading-relaxed">
                                {desafio.descricao}
                            </p>
                        </div>
                    ))}

                </div>

            </SecaoCaso>

            {/* BENEFÍCIOS */}
            <SecaoCaso titulo="Benefícios e resultados">
                <ul className="list-disc space-y-3 pl-5">
                    {caso.beneficios.map((beneficio) => (
                        <li key={beneficio}>
                            {beneficio}
                        </li>
                    ))}
                </ul>
            </SecaoCaso>

            {/* OBSERVAÇÕES */}
            <SecaoCaso titulo="Sobre a implementação">
                <ul className="space-y-3">
                    {caso.observacoes.map((observacao) => (
                        <li key={observacao}>
                            {observacao}
                        </li>
                    ))}
                </ul>
            </SecaoCaso>

            {/* PRÓXIMAS EVOLUÇÕES */}
            {caso.proximasEvolucoes.length > 0 && (
                <SecaoCaso titulo="Próximas evoluções">
                    <ul className="list-disc space-y-3 pl-5">
                        {caso.proximasEvolucoes.map((evolucao) => (
                            <li key={evolucao}>{evolucao}</li>
                        ))}
                    </ul>
                </SecaoCaso>
            )}

            {/* RODAPÉ DO ESTUDO */}
            <div className="mt-12 border-t border-zinc-800 pt-8">

                <Link to="/#projetos" className="inline-flex rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500">
                    ← Voltar aos projetos
                </Link>
            </div>
        </article>
    )
}