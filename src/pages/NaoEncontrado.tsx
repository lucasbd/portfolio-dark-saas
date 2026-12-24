import { Link } from "react-router-dom"

export default function NaoEncontrado() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-4xl font-bold">Página não encontrada</h1>
      <p className="mt-3 text-zinc-400">O endereço que você tentou abrir não existe.</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
      >
        Voltar ao início
      </Link>
    </section>
  )
}