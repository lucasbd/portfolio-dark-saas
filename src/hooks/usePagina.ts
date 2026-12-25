import { useEffect } from "react"

const SITE = "https://lucasbd.pages.dev"

// Troca um atributo de uma tag do <head> e devolve uma função que desfaz a troca
function definir(seletor: string, atributo: string, valor: string) {
  const elemento = document.querySelector(seletor)
  if (!elemento) return () => {}

  const anterior = elemento.getAttribute(atributo)
  elemento.setAttribute(atributo, valor)

  return () => {
    if (anterior !== null) elemento.setAttribute(atributo, anterior)
  }
}

export function usePagina(titulo: string, descricao: string, caminho: string) {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = titulo

    const desfazer = [
      definir('meta[name="description"]', "content", descricao),
      definir('meta[property="og:title"]', "content", titulo),
      definir('meta[property="og:description"]', "content", descricao),
      definir('meta[property="og:url"]', "content", SITE + caminho),
      definir('link[rel="canonical"]', "href", SITE + caminho),
    ]

    // Ao sair da página, devolve tudo como estava
    return () => {
      document.title = tituloAnterior
      desfazer.forEach((fn) => fn())
    }
  }, [titulo, descricao, caminho])
}