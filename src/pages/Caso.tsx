import { Link, useParams } from "react-router-dom"
import { buscarCaso } from "../data/casos"
import NaoEncontrado from "./NaoEncontrado"

export default function Caso() {
    const { slug } = useParams()
    const caso = slug ? buscarCaso(slug) : undefined

    if (!caso) return <NaoEncontrado />
    
    return (
        <article className="mx-auto max-w-3xl px-6 py-20">
            <Link to="/#projetos" className="text-sm text-zinc-400 transition hover:text-zinc-50">
                ← Voltar aos projetos
            </Link>
            <h1 className="mt-6 text-3xl font-bold"> {caso.titulo}</h1>
            <p className="mt-4 text-zinc-400">{caso.resumo}</p>
        </article>
    )
}