import type { ReactNode } from "react";

interface Props {
    titulo: string
    children: ReactNode
}

export default function SecaoCaso ({ titulo, children }: Props) {
    return (
        <section className="border-t border-zinc-800 py-10">
            <h2 className="mb-6 text-2xl font-semibold text-zinc-50">
                {titulo}
            </h2>

            <div className="text-zinc-400 leading-relaxed">
                {children}
            </div>
        </section>
    )
}