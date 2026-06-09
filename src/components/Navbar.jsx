// ============================================================
// Navbar.jsx
// Componente de navegación principal reutilizable
// Muestra el logo y los links de navegación
// Usa useLocation para detectar la página activa
// ============================================================

import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  // Hook para obtener la ruta actual y marcar el link activo
  const location = useLocation()

  // Links de navegación principal
  const links = [
    { path: '/', label: 'Inicio' },
    { path: '/licitaciones', label: 'Licitaciones' },
    { path: '/proveedores', label: 'Proveedores' },
    { path: '/contacto', label: 'Contacto' },
  ]

  return (
    // role="navigation" y aria-label para lectores de pantalla
    <nav className="navbar" role="navigation" aria-label="Navegacion principal">
      <div className="navbar__brand">
        {/* Logo con link al inicio */}
        <Link to="/" aria-label="LicitaSeguro - Ir al inicio">LicitaSeguro</Link>
      </div>

      {/* Lista de links con role="list" para accesibilidad */}
      <ul className="navbar__links" role="list">
        {links.map((link) => (
          <li key={link.path} role="listitem">
            <Link
              to={link.path}
              // Clase activa para indicar página actual visualmente
              className={location.pathname === link.path ? 'active' : ''}
              // aria-current para indicar página actual a lectores de pantalla
              aria-current={location.pathname === link.path ? 'page' : undefined}
              tabIndex={0}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar