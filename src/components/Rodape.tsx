import { perfil } from "../data/portfolio";

export default function Rodape() {
   const anoAtual = new Date().getFullYear();

   return (
      <footer className="border-t border-zinc-800 px-6 py-8">
         <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-zinc-500 sm:flex-row">
            <p>
               © {anoAtual} {perfil.nome}. Feito com React, Tailwind e {" "} <a
                  href={perfil.repositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 underline-offset-4 transition hover:text-zinc-50 hover:underline">código aberto no GitHub</a>.
            </p>

            <nav aria-label="Links do rodapé" className="flex gap-5">
               <a
                  href={perfil.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-zinc-50"
               >
                  GitHub
               </a>
               <a
                  href={perfil.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-zinc-50"
               >
                  LinkedIn
               </a>
               <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="transition hover:text-zinc-50"
               >
                  Voltar ao topo ↑
               </button>
            </nav>
         </div>
      </footer>
   )
}