export function formatearFecha(fecha) {
    if (!fecha) return 'No disponible'
    const [anio, mes, dia] = fecha.split('T')[0].split('-')
    return `${dia}-${mes}-${anio}`
}