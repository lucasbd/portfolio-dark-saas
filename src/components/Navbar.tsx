import { perfil } from "../data/portfolio";

// Links do menu: o "href" aponta para o id de cada seção da página
const links = [
    { texto: "Projetos", href: "#projetos" },
    { texto: "Stack", href: "#stack" },
    { texto: "Contato", href: "#contato" },
]
export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
            <nav
                aria-label="Navegação Principal"
                className="mx-auto flex max-w-5x1 items-center justify-between px-6 py-4"
            >
                <a href="#inicio" className="font-semibold text-zinc-50">
                    {perfil.nome}
                </a>

                <ul className="flex gap-5 text-sm text-zinc-400">
                    {links.map((link) =>(
                        <li key={link.href}>
                            <a href={link.href} className="transition-colors hover:text-zinc-50">
                                {link.texto}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}