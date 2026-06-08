import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import Licitaciones from './pages/Licitaciones'
import DetalleLicitacion from './pages/DetalleLicitacion'
import Proveedores from './pages/Proveedores'
import Contacto from './pages/Contacto'

function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/licitaciones" element={<Licitaciones />} />
        <Route path="/licitaciones/:codigo" element={<DetalleLicitacion />} />
        <Route path="/proveedores" element={<Proveedores />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App