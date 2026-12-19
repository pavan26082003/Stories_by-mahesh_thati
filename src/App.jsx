import About from './components/About'
import Albums from './components/Albums'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'
import WhatsAppFloat from './components/WhatsAppFloat'
import Work from './components/Work'
import { ThemeProvider } from './context/ThemeProvider'

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Work />
        <Albums />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </ThemeProvider>
  )
}
