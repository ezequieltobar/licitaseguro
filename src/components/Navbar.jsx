import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const links = [
    { path: '/', label: 'Inicio' },
    { path: '/licitaciones', label: 'Licitaciones' },
    { path: '/proveedores', label: 'Proveedores' },
    { path: '/contacto', label: 'Contacto' },
  ]

  return (
    <nav className="navbar" role="navigation" aria-label="Navegacion principal">
      <div className="navbar__brand">
        <Link to="/" aria-label="LicitaSeguro - Ir al inicio">LicitaSeguro</Link>
      </div>
      <ul className="navbar__links" role="list">
        {links.map((link) => (
          <li key={link.path} role="listitem">
            <Link
              to={link.path}
              className={location.pathname === link.path ? 'active' : ''}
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

export default Navbar;
