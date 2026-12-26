import { projetos } from "../data/portfolio"
import { Link } from "react-router-dom"

export default function Projetos() {
  return (
    <section id="projetos" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="text-center text-3xl font-bold">Projetos</h2>
      <p className="mt-3 text-center text-zinc-400">
        Aplicações reais, da interface à infraestrutura.
      </p>

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 md:grid-cols-3">
        {projetos.map((projeto) => (
          <article key={projeto.titulo} className="flex flex-col bg-zinc-950 p-6">
            <span className="font-mono text-xs text-blue-400">{projeto.categoria}</span>
            <h3 className="mt-2 text-lg font-semibold">{projeto.titulo}</h3>
            <p className="mt-2 text-sm text-zinc-400">{projeto.descricao}</p>

            <ul className="mt-4 flex flex-wrap gap-1.5">
              {projeto.tecnologias.map((tecnologia) => (
                <li
                  key={tecnologia}
                  className="rounded-md border border-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
                >
                  {tecnologia}
                </li>
              ))}
            </ul>

            {(projeto.caso || projeto.link || projeto.repositorio) && (
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-medium">
                {projeto.caso && (
                  <Link
                    to={`/projetos/${projeto.caso}`}
                    aria-label={`Ler estudo de caso: ${projeto.titulo}`}
                    className="text-blue-400 transition hover:text-blue-300"
                  >
                    Ler estudo de caso →
                  </Link>
                )}

                {projeto.link && (
                  <a
                    href={projeto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${projeto.titulo} (nova aba)`}
                    className="text-blue-400 transition hover:text-blue-300"
                  >
                    Ver projeto →
                  </a>
                )}

                {projeto.repositorio && (
                  <a
                    href={projeto.repositorio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Código de ${projeto.titulo} no GitHub (nova aba)`}
                    className="text-blue-400 transition hover:text-blue-300"
                  >
                    Código →
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}