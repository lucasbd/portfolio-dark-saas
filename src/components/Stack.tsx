import { tecnologias } from "../data/portfolio";

export default function Stack() {
    return (
        <section
            id="stack"
            aria-label="Tecnologias"
            className="border-y border-zinc-800 px-6 py-5"
        >
            <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-2 font-mono text-sm text-zinc-500">
                {tecnologias.map((tecnologia) => (
                    <li key={tecnologia}>{tecnologia}</li>
                ))}
            </ul>
        </section>
    )
}