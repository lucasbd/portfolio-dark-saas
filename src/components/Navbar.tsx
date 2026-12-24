import { Link } from "react-router-dom"
import { perfil } from "../data/portfolio"

// Links do menu: apontam para a Home e rolam até a seção
const links = [
  { texto: "Projetos", to: "/#projetos" },
  { texto: "Stack", to: "/#stack" },
  { texto: "Contato", to: "/#contato" },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <Link to="/" className="font-semibold text-zinc-50">
          {perfil.nome}
        </Link>

        <ul className="flex gap-5 text-sm text-zinc-400">
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="transition-colors hover:text-zinc-50">
                {link.texto}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}