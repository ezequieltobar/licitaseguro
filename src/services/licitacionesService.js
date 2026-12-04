// ============================================================
// licitacionesService.js
// Servicio de consumo de endpoints de la API Mercado Público
// Documentación oficial: https://api.mercadopublico.cl
// ============================================================

// Ticket de acceso a la API, leído desde la variable de entorno VITE_MP_TICKET
// (definida en el archivo .env, que no se sube al repositorio)
const TICKET = import.meta.env.VITE_MP_TICKET

if (!TICKET) {
  console.error(
    'Falta VITE_MP_TICKET. Copia .env.example como .env y agrega tu ticket de Mercado Público.'
  )
}

// URL base de la API pública de Mercado Público
const BASE_URL = 'https://api.mercadopublico.cl/servicios/v1/publico'

// Cache en memoria para evitar llamadas duplicadas a la API
// Clave: URL completa | Valor: respuesta JSON
const cache = {}

// ============================================================
// getLicitaciones
// Obtiene el listado de licitaciones filtradas por fecha y estado
// @param {string} fecha - Formato yyyy-mm-dd (se convierte a ddmmyyyy)
// @param {string} estado - Estado de la licitación (todas, publicada, cerrada, etc.)
// @returns {object} - Objeto con Cantidad y Listado de licitaciones
// ============================================================
export async function getLicitaciones(fecha, estado) {
  // Convertir fecha de yyyy-mm-dd a ddmmyyyy que espera la API
  const [anio, mes, dia] = fecha.split('-')
  const fechaFormateada = `${dia}${mes}${anio}`

  // Si estado es "todas" no se envía el parámetro para traer todos los estados
  const estadoParam = estado === 'todas' ? '' : `&estado=${estado}`

  // Construir URL con parámetros
  const url = `${BASE_URL}/licitaciones.json?fecha=${fechaFormateada}${estadoParam}&ticket=${TICKET}`

  // Verificar si la respuesta ya está en caché
  if (cache[url]) {
    console.log('Respuesta desde cache:', url)
    return cache[url]
  }

  console.log('Llamada a la API:', url)

  // Realizar petición HTTP GET
  const response = await fetch(url)

  // Manejar errores HTTP según código de respuesta
  if (response.status === 429) throw new Error('Demasiadas solicitudes. Espera un momento e intenta nuevamente.')
  if (response.status === 500) throw new Error('Error interno del servidor de Mercado Público.')
  if (response.status === 403) throw new Error('Sin permisos para acceder al recurso.')
  if (!response.ok) throw new Error('Servidor no disponible. Intenta más tarde.')

  // Parsear respuesta JSON
  const data = await response.json()

  // Validar que Listado exista, si no inicializar como array vacío
  if (!data.Listado) data.Listado = []

  // Guardar en caché para futuras llamadas
  cache[url] = data
  return data
}

// ============================================================
// getDetalleLicitacion
// Obtiene el detalle completo de una licitación por su código
// @param {string} codigo - Código externo de la licitación (ej: 2905-20-LE25)
// @returns {object} - Objeto con detalle completo de la licitación
// ============================================================
export async function getDetalleLicitacion(codigo) {
  // Construir URL con el código de la licitación
  const url = `${BASE_URL}/licitaciones.json?codigo=${codigo}&ticket=${TICKET}`

  // Verificar si la respuesta ya está en caché
  if (cache[url]) {
    console.log('Respuesta desde cache:', url)
    return cache[url]
  }

  console.log('Llamada a la API:', url)

  // Realizar petición HTTP GET
  const response = await fetch(url)

  // Manejar errores HTTP según código de respuesta
  if (response.status === 429) throw new Error('Demasiadas solicitudes. Espera un momento e intenta nuevamente.')
  if (response.status === 500) throw new Error('Error interno del servidor de Mercado Público.')
  if (response.status === 403) throw new Error('Sin permisos para acceder al recurso.')
  if (!response.ok) throw new Error('Servidor no disponible. Intenta más tarde.')

  // Parsear respuesta JSON
  const data = await response.json()

  // Validar que Listado exista, si no inicializar como array vacío
  if (!data.Listado) data.Listado = []

  // Guardar en caché para futuras llamadas
  cache[url] = data
  return data
}

// ============================================================
// getProveedor
// Busca un proveedor registrado en Mercado Público por RUT
// @param {string} rut - RUT del proveedor (ej: 77.653.382-3)
// @returns {object} - Objeto con listaEmpresas del proveedor
// ============================================================
export async function getProveedor(rut) {
  // Construir URL con el RUT del proveedor
  const url = `https://api.mercadopublico.cl/servicios/v1/Publico/Empresas/BuscarProveedor?rutempresaproveedor=${rut}&ticket=${TICKET}`

  // Verificar si la respuesta ya está en caché
  if (cache[url]) {
    console.log('Respuesta desde cache:', url)
    return cache[url]
  }

  console.log('Llamada a la API:', url)

  // Realizar petición HTTP GET
  const response = await fetch(url)

  // Manejar errores HTTP según código de respuesta
  if (response.status === 429) throw new Error('Demasiadas solicitudes. Espera un momento e intenta nuevamente.')
  if (response.status === 500) throw new Error('Error interno del servidor de Mercado Público.')
  if (response.status === 403) throw new Error('Sin permisos para acceder al recurso.')
  if (!response.ok) throw new Error('Servidor no disponible. Intenta más tarde.')

  // Parsear respuesta JSON
  const data = await response.json()

  // Validar que listaEmpresas exista, si no inicializar como array vacío
  if (!data.listaEmpresas) data.listaEmpresas = []

  // Guardar en caché para futuras llamadas
  cache[url] = data
  return data
}