import { useState } from "react";
import type { EstudoDeCaso } from "../data/casos";

//Tipo de um item da lista "midias", reaproveitado da interface
type Midia = EstudoDeCaso["midias"][number]

export default function Galeria({ midias }: { midias: Midia[] }) {
    const [indice, setIndice] = useState(0)
    const atual = midias[indice]

    if (!atual) return null

    return (
        <div role="group" aria-label="Galeria de telas">
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-black">
                <img
                    src={atual.src}
                    alt={atual.legenda}
                    width={1020}
                    height={637}
                    className="h-auto w-full"
                />

                <p aria-live="polite" className="mt-3 text-sm text-zinc-400">
                    {atual.legenda}
                </p>

                <ul className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {midias.map((midia, i) => (
                        <li key={midia.src} >
                            <button
                                type="button"
                                onClick={() => setIndice(i)}
                                aria-label={`Ver tela ${i + 1} de ${midias.length}`}
                                aria-current={i === indice}
                                className={`block w-full overflow-hidden rounded-md border transition ${i === indice ? "border-blue-500" : "border-zinc-800 opacity-60 hover:opacity-100"}`}>
                                <img
                                    src={midia.src}
                                    alt=""
                                    loading="lazy"
                                    className="aspect-16/10 w-full object-cover"
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}