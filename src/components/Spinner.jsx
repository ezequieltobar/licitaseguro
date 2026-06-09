// ============================================================
// Spinner.jsx
// Componente reutilizable de carga
// Se muestra mientras se espera la respuesta de la API
// Usado en: Licitaciones, DetalleLicitacion, Proveedores
// ============================================================

import './Spinner.css'

function Spinner() {
    return (
        // role="status" indica al lector de pantalla que hay contenido en carga
        // aria-label describe el estado para usuarios con discapacidad visual
        <div className="spinner__contenedor" role="status" aria-label="Cargando contenido">
            {/* Animación CSS de rotación */}
            <div className="spinner" aria-hidden="true"></div>
            <p>Cargando...</p>
        </div>
    )
}

export default Spinner