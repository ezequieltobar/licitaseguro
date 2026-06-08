import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { getLicitaciones, getDetalleLicitacion } from "../services/licitacionesService"
import Spinner from "../components/Spinner"
import "./Licitaciones.css"
import { formatearFecha } from '../utils/formatearFecha'

const ITEMS_POR_PAGINA = 10

function Licitaciones() {
  const fechaHoy = () => {
    const hoy = new Date()
    const anio = hoy.getFullYear()
    const mes = String(hoy.getMonth() + 1).padStart(2, '0')
    const dia = String(hoy.getDate()).padStart(2, '0')
    return `${anio}-${mes}-${dia}`
  }

  const [licitaciones, setLicitaciones] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [fecha, setFecha] = useState(fechaHoy())
  const [estado, setEstado] = useState("todas")
  const [paginaActual, setPaginaActual] = useState(1)
  const [idBusqueda, setIdBusqueda] = useState("")
  const [licitacionPorId, setLicitacionPorId] = useState(null)

  const navigate = useNavigate()

  const verDetalle = (codigo) => {
    navigate(`/licitaciones/${codigo}`)
  }

  const buscarLicitaciones = async (fechaBuscar, estadoBuscar) => {
    if (!fechaBuscar) {
      setError('Por favor selecciona una fecha antes de buscar.')
      return
    }

    setError(null)
    setCargando(true)
    setLicitaciones([])
    setLicitacionPorId(null)
    setPaginaActual(1)

    try {
      const data = await getLicitaciones(fechaBuscar, estadoBuscar)
      setLicitaciones(data.Listado)
    } catch (err) {
      console.log("Error detallado:", err)
      setError("Error al cargar las licitaciones. Intenta nuevamente.")
    } finally {
      setCargando(false)
    }
  }

  const buscarPorId = async () => {
    if (!idBusqueda.trim()) {
      setError("Por favor ingresa un ID de licitacion.")
      return
    }

    setError(null)
    setCargando(true)
    setLicitaciones([])
    setLicitacionPorId(null)
    setPaginaActual(1)

    try {
      const data = await getDetalleLicitacion(idBusqueda.trim())
      if (data.Listado && data.Listado.length > 0) {
        setLicitacionPorId(data.Listado[0])
      } else {
        setError("No se encontro licitacion con ese ID.")
      }
    } catch (err) {
      console.log("Error detallado:", err)
      setError("Error al buscar la licitacion. Intenta nuevamente.")
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    buscarLicitaciones(fechaHoy(), "todas")
  }, [])

  const totalPaginas = Math.ceil(licitaciones.length / ITEMS_POR_PAGINA)
  const inicio = (paginaActual - 1) * ITEMS_POR_PAGINA
  const fin = inicio + ITEMS_POR_PAGINA
  const licitacionesPaginadas = licitaciones.slice(inicio, fin)

  return (
    <div className="licitaciones" id="main-content">
      <h1>Listado de Licitaciones</h1>

      <div className="licitaciones__contenido">
        {/* Columna izquierda - Filtros */}
        <aside className="licitaciones__filtros">

          {/* Buscar por ID */}
          <div className="filtros__seccion">
            <h3>Buscar por ID</h3>
            <div className="filtro-grupo">
              <label htmlFor="idBusqueda">ID Licitacion:</label>
              <input
                type="text"
                id="idBusqueda"
                value={idBusqueda}
                onChange={(e) => setIdBusqueda(e.target.value)}
                placeholder="Ej: 2905-20-LE25"
                aria-required="false"
              />
            </div>
            <button onClick={buscarPorId}>Buscar por ID</button>
          </div>

          <div className="filtros__separador" />

          {/* Filtros por fecha y estado */}
          <div className="filtros__seccion">
            <h3>Filtrar por fecha</h3>
            <div className="filtro-grupo">
              <label htmlFor="fecha">Fecha:</label>
              <input
                type="date"
                id="fecha"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                aria-required="true"
              />
            </div>

            <div className="filtro-grupo">
              <label htmlFor="estado">Estado:</label>
              <select
                id="estado"
                value={estado}
                onChange={(e) => setEstado(e.target.value)}
              >
                <option value="todas">Todas</option>
                <option value="publicada">Publicada</option>
                <option value="cerrada">Cerrada</option>
                <option value="adjudicada">Adjudicada</option>
                <option value="revocada">Revocada</option>
                <option value="desierta">Desierta</option>
              </select>
            </div>

            <button onClick={() => buscarLicitaciones(fecha, estado)}>
              Aplicar Filtros
            </button>
          </div>

          {licitaciones.length > 0 && (
            <p className="filtros__total">
              {licitaciones.length} licitaciones encontradas
            </p>
          )}
        </aside>

        {/* Columna derecha - Resultados */}
        <div className="licitaciones__resultados">
          {cargando && <Spinner />}
          {error && (
            <div className="licitaciones__alerta" role="alert" aria-live="polite">
              ⚠️ {error}
            </div>
          )}

          {/* Resultado busqueda por ID */}
          {licitacionPorId && (
            <div className="licitaciones__grid">
              <div className="licitacion-card" role="article">
                <h3>{licitacionPorId.Nombre}</h3>
                <p><strong>Codigo:</strong> {licitacionPorId.CodigoExterno}</p>
                <p><strong>Estado:</strong> {licitacionPorId.Estado}</p>
                <p><strong>Fecha Cierre:</strong> {licitacionPorId.Fechas?.FechaCierre?.split("T")[0] ?? 'No disponible'}</p>
                <button
                  onClick={() => verDetalle(licitacionPorId.CodigoExterno)}
                  aria-label={`Ver detalle de licitacion ${licitacionPorId.CodigoExterno}`}
                >
                  Ver Detalle
                </button>
              </div>
            </div>
          )}

          {!cargando && !error && licitaciones.length === 0 && !licitacionPorId && fecha !== "" && (
            <p className="licitaciones__mensaje">
              No hay licitaciones para los filtros seleccionados.
            </p>
          )}

          {licitacionesPaginadas.length > 0 && (
            <>
              <div className="licitaciones__grid">
                {licitacionesPaginadas.map((lic, index) => (
                  <div
                    key={`${lic.CodigoExterno}-${index}`}
                    className="licitacion-card"
                    role="article"
                    aria-label={`Licitacion ${lic.CodigoExterno}`}
                  >
                    <h3>{lic.Nombre}</h3>
                    <p><strong>Codigo:</strong> {lic.CodigoExterno}</p>
                    <p><strong>Fecha Cierre:</strong> {formatearFecha(lic.FechaCierre)}</p>
                    <button
                      onClick={() => verDetalle(lic.CodigoExterno)}
                      tabIndex={0}
                      aria-label={`Ver detalle de licitacion ${lic.CodigoExterno}`}
                    >
                      Ver Detalle
                    </button>
                  </div>
                ))}
              </div>

              {totalPaginas > 1 && (
                <div className="paginacion" role="navigation" aria-label="Paginacion">
                  <button
                    className="paginacion__btn"
                    onClick={() => setPaginaActual(p => p - 1)}
                    disabled={paginaActual === 1}
                    aria-label="Pagina anterior"
                  >
                    Anterior
                  </button>

                  {paginaActual > 3 && (
                    <>
                      <button className="paginacion__btn" onClick={() => setPaginaActual(1)}>1</button>
                      <span className="paginacion__puntos">...</span>
                    </>
                  )}

                  {Array.from({ length: totalPaginas }, (_, i) => i + 1)
                    .filter(pagina => pagina >= paginaActual - 2 && pagina <= paginaActual + 2)
                    .map((pagina) => (
                      <button
                        key={pagina}
                        className={`paginacion__btn ${paginaActual === pagina ? 'paginacion__btn--activo' : ''}`}
                        onClick={() => setPaginaActual(pagina)}
                        aria-label={`Ir a pagina ${pagina}`}
                        aria-current={paginaActual === pagina ? 'page' : undefined}
                      >
                        {pagina}
                      </button>
                    ))}

                  {paginaActual < totalPaginas - 2 && (
                    <>
                      <span className="paginacion__puntos">...</span>
                      <button className="paginacion__btn" onClick={() => setPaginaActual(totalPaginas)}>
                        {totalPaginas}
                      </button>
                    </>
                  )}

                  <button
                    className="paginacion__btn"
                    onClick={() => setPaginaActual(p => p + 1)}
                    disabled={paginaActual === totalPaginas}
                    aria-label="Pagina siguiente"
                  >
                    Siguiente
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Licitaciones