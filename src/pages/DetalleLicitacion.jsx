import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getDetalleLicitacion } from '../services/licitacionesService'
import './DetalleLicitacion.css'
import Spinner from '../components/Spinner'
import { formatearFecha } from '../utils/formatearFecha'

function DetalleLicitacion() {
  const { codigo } = useParams()
  const navigate = useNavigate()

  const [licitacion, setLicitacion] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        const data = await getDetalleLicitacion(codigo)
        setLicitacion(data.Listado[0])
      } catch (err) {
        setError('Error al cargar el detalle de la licitacion.')
      } finally {
        setCargando(false)
      }
    }

    cargarDetalle()
  }, [codigo])

  if (cargando) return <Spinner />
  if (error) return <p className="detalle__error">{error}</p>
  if (!licitacion) return <p className="detalle__mensaje">No se encontro la licitacion.</p>

  return (
    <div className="detalle" id="main-content">
      <button className="detalle__volver" onClick={() => navigate(-1)}>
        Volver al Listado
      </button>

      <div className="detalle__card">
        <div className="detalle__header">
          <h1>{licitacion.Nombre}</h1>
          <span className="detalle__estado">{licitacion.Estado}</span>
        </div>

        <div className="detalle__grid">
          <div className="detalle__item">
            <span className="detalle__label">ID Licitacion</span>
            <span className="detalle__valor">{licitacion.CodigoExterno}</span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">Fecha Publicacion</span>
            <span className="detalle__valor">
              {formatearFecha(licitacion.Fechas?.FechaPublicacion)}
            </span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">Fecha Cierre</span>
            <span className="detalle__valor">
              {formatearFecha(licitacion.Fechas?.FechaCierre)}
            </span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">Monto Estimado</span>
            <span className="detalle__valor">
              {licitacion.MontoEstimado
                ? `$${Number(licitacion.MontoEstimado).toLocaleString('es-CL')}`
                : 'No especificado'}
            </span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">Organismo Comprador</span>
            <span className="detalle__valor">
              {licitacion.Comprador?.NombreOrganismo ?? 'No disponible'}
            </span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">RUT Organismo</span>
            <span className="detalle__valor">
              {licitacion.Comprador?.RutUnidad ?? 'No disponible'}
            </span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">Region</span>
            <span className="detalle__valor">
              {licitacion.Comprador?.RegionUnidad ?? 'No disponible'}
            </span>
          </div>

          <div className="detalle__item">
            <span className="detalle__label">Comuna</span>
            <span className="detalle__valor">
              {licitacion.Comprador?.ComunaUnidad ?? 'No disponible'}
            </span>
          </div>
        </div>

        <div className="detalle__descripcion">
          <h2>Descripcion</h2>
          <p>{licitacion.Descripcion ?? 'Sin descripcion disponible.'}</p>
        </div>

        {licitacion.Items?.Listado?.length > 0 && (
          <div className="detalle__items">
            <h2>Items Adjudicados</h2>
            <div className="items__tabla">
              {licitacion.Items.Listado.map((item, index) => (
                <div key={index} className="item__fila">
                  <div className="detalle__item">
                    <span className="detalle__label">Producto</span>
                    <span className="detalle__valor">{item.NombreProducto}</span>
                  </div>
                  <div className="detalle__item">
                    <span className="detalle__label">Categoria</span>
                    <span className="detalle__valor">{item.Categoria}</span>
                  </div>
                  <div className="detalle__item">
                    <span className="detalle__label">Cantidad</span>
                    <span className="detalle__valor">{item.Cantidad} {item.UnidadMedida}</span>
                  </div>
                  <div className="detalle__item">
                    <span className="detalle__label">Proveedor Adjudicado</span>
                    <span className="detalle__valor">
                      {item.Adjudicacion?.NombreProveedor ?? 'No disponible'}
                    </span>
                  </div>
                  <div className="detalle__item">
                    <span className="detalle__label">RUT Proveedor</span>
                    <span className="detalle__valor">
                      {item.Adjudicacion?.RutProveedor ?? 'No disponible'}
                    </span>
                  </div>
                  <div className="detalle__item">
                    <span className="detalle__label">Monto Unitario</span>
                    <span className="detalle__valor">
                      {item.Adjudicacion?.MontoUnitario
                        ? `$${Number(item.Adjudicacion.MontoUnitario).toLocaleString('es-CL')}`
                        : 'No disponible'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DetalleLicitacion