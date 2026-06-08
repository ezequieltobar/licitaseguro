import { useState } from "react"
import { getProveedor } from "../services/licitacionesService"
import { validarRut, formatearRut } from "../utils/validarRut"
import Spinner from "../components/Spinner"
import "./Proveedores.css"

function Proveedores() {
    const [rut, setRut] = useState("")
    const [proveedor, setProveedor] = useState(null)
    const [cargando, setCargando] = useState(false)
    const [error, setError] = useState(null)

    const handleRutChange = (e) => {
        const valor = e.target.value
        const formateado = formatearRut(valor)
        setRut(formateado)
    }

    const buscarProveedor = async () => {
        if (!rut) {
            setError("Por favor ingresa un RUT.")
            return
        }

        if (!validarRut(rut)) {
            setError("El RUT ingresado no es valido. Verifica el formato y digito verificador.")
            return
        }

        setError(null)
        setCargando(true)
        setProveedor(null)

        try {
            const data = await getProveedor(rut)
            if (data.listaEmpresas && data.listaEmpresas.length > 0) {
                setProveedor(data.listaEmpresas[0])
            } else {
                setError("No se encontro proveedor con ese RUT.")
            }
        } catch (err) {
            console.log("Error detallado:", err)
            setError("Error al buscar el proveedor. Intenta nuevamente.")
        } finally {
            setCargando(false)
        }
    }

    return (
        <div className="proveedores" id="main-content">
            <h1>Busqueda de Proveedores</h1>

            <div className="proveedores__formulario">
                <div className="filtro-grupo">
                    <label htmlFor="rut">RUT del Proveedor:</label>
                    <input
                        type="text"
                        id="rut"
                        value={rut}
                        onChange={handleRutChange}
                        placeholder="Ej: 77.653.382-3"
                        maxLength={12}
                        aria-describedby="rut-error"
                    />
                </div>
                <button onClick={buscarProveedor}>Buscar Proveedor</button>
            </div>

            {error && (
                <div className="proveedores__alerta" role="alert" id="rut-error" aria-live="polite">
                    ⚠️ {error}
                </div>
            )}

            {cargando && <Spinner />}

            {proveedor && (
                <div className="proveedor__card">
                    <h2>Resultado</h2>
                    <div className="proveedor__grid">
                        <div className="detalle__item">
                            <span className="detalle__label">Codigo Empresa</span>
                            <span className="detalle__valor">{proveedor.CodigoEmpresa}</span>
                        </div>
                        <div className="detalle__item">
                            <span className="detalle__label">Nombre Empresa</span>
                            <span className="detalle__valor">{proveedor.NombreEmpresa}</span>
                        </div>
                    </div>
                    <div className="proveedor__acciones">
                        <a
                            href={`https://proveedor.mercadopublico.cl/ficha/${rut}`}
                            target="_blank"
                            rel="noreferrer"
                            className="detalle__link"
                        >
                            Ver ficha en Mercado Publico
                        </a>
                    </div>
                </div>
            )}
        </div >
    )
}

export default Proveedores