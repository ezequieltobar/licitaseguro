// ============================================================
// formatearFecha.js
// Utilidad para formatear fechas de la API Mercado Público
// La API devuelve fechas en formato ISO: yyyy-mm-ddTHH:mm:ss
// Se convierten al formato chileno: dd-mm-yyyy
// ============================================================

// ============================================================
// formatearFecha
// Convierte fecha ISO a formato dd-mm-yyyy
// @param {string} fecha - Fecha en formato ISO (ej: 2025-05-30T15:00:00)
// @returns {string} - Fecha formateada (ej: 30-05-2025) o 'No disponible'
// ============================================================
export function formatearFecha(fecha) {
    // Si la fecha es null, undefined o vacía retornar texto alternativo
    if (!fecha) return 'No disponible'

    // Separar fecha y hora por la T y quedarse solo con la fecha
    // Luego separar año, mes y día
    const [anio, mes, dia] = fecha.split('T')[0].split('-')

    // Retornar en formato chileno dd-mm-yyyy
    return `${dia}-${mes}-${anio}`
}