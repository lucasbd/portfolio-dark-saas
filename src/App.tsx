import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stack from "./components/Stack";
import Projetos from "./components/Projetos";
import Contato from "./components/Contato";
import Rodape from "./components/Rodape";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <Navbar />
      <main>
        <Hero />
        <Stack />
        <Projetos />
        <Contato />
      </main>
      <Rodape />
    </div>
  )
}