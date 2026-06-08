import './Spinner.css'

function Spinner() {
    return (
        <div className="spinner__contenedor" role="status" aria-label="Cargando">
            <div className="spinner"></div>
            <p>Cargando...</p>
        </div>
    )
}

export default Spinner