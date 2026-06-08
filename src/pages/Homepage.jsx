import { Link } from 'react-router-dom'
import './Homepage.css'

function Homepage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="hero" aria-label="Bienvenida">
        <div className="hero__content">
          <h1>Bienvenido a LicitaSeguro</h1>
          <p>Plataforma integral para consultar licitaciones públicas y buscar proveedores de Chile.</p>
          <Link to="/licitaciones" className="hero__btn">Ver Licitaciones</Link>
        </div>
      </section>

      {/* Cards */}
      <section className="modules" aria-label="Módulos principales">
        <h2>¿Qué puedes hacer?</h2>
        <div className="modules__grid">

          <div className="module-card">
            <h3>Gestión de Licitaciones</h3>
            <p>Consulta y navega el listado de licitaciones disponibles en Mercado Público. Filtra por fecha y estado, y revisa el detalle de cada una.</p>
            <Link to="/licitaciones" className="module-card__btn">Acceder</Link>
          </div>

          <div className="module-card">
            <h3>Búsqueda de Proveedores</h3>
            <p>Encuentra proveedores registrados en Mercado Público buscando por RUT.</p>
            <Link to="/proveedores" className="module-card__btn">Acceder</Link>
          </div>

          <div className="module-card">
            <h3>Contacto</h3>
            <p>¿Tienes dudas o necesitas ayuda? Contáctanos y te responderemos a la brevedad.</p>
            <Link to="/contacto" className="module-card__btn">Acceder</Link>
          </div>

        </div>
      </section>
    </main>
  )
}

export default Homepage