import Contacto from './components/Contacto'
import Documentos from './components/Documentos'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import OfertaEducativa from './components/OfertaEducativa'
import QuienesSomos from './components/QuienesSomos'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-navy-950 focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="contenido-principal">
        <Hero />
        <QuienesSomos />
        <OfertaEducativa />
        <Documentos />
        <Contacto />
      </main>

      <Footer />
    </div>
  )
}
