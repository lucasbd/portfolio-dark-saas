import { perfil } from "../data/portfolio";

export default function Hero () {
    return (
        <section
        id="inicio"
        className="bg-[radial-gradient(ellipse_at_top,#1e3a8a_0%,#09090b_65%)] px-6 pt-20 pb-16 text-center">
           
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
                Aplicações web, automação e{" "}
                <span className="bg-linear-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                    cloud
                </span>
                , com a visão de quem opera sistemas em produção.
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-zinc-400">
                Desenvolvedor Full Stack com experiência em redes e infraestrutura. Projetos envolvendo React, TypeScript, automação, serviços em nuvem e inteligência artificial.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#projetos"
                className="rounded-lg bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200">
                    Ver Projetos
            </a>
            <a href={perfil.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-zinc-700 px-5 py-2.5 text-sm font-medium transition hover:border-zinc-500">
                    LinkedIn
            </a>
            </div>
        </section>
    )
}