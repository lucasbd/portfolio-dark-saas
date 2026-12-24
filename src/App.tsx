import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Rodape from "./components/Rodape"
import ScrollToTop from "./components/ScrollToTop"
import Home from "./pages/Home"
import Caso from "./pages/Caso"
import NaoEncontrado from "./pages/NaoEncontrado"

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<Caso />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
      <Rodape />
    </div>
  )
}