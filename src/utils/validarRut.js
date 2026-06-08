export function validarRut(rut) {
    // Limpiar puntos y guion
    const rutLimpio = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase()

    // Verificar largo minimo
    if (rutLimpio.length < 2) return false

    // Separar cuerpo y digito verificador
    const cuerpo = rutLimpio.slice(0, -1)
    const dv = rutLimpio.slice(-1)

    // Verificar que el cuerpo sea numerico
    if (isNaN(cuerpo)) return false

    // Calcular digito verificador
    let suma = 0
    let multiplo = 2

    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo[i]) * multiplo
        multiplo = multiplo === 7 ? 2 : multiplo + 1
    }

    const resultado = 11 - (suma % 11)
    let dvEsperado

    if (resultado === 11) dvEsperado = '0'
    else if (resultado === 10) dvEsperado = 'K'
    else dvEsperado = String(resultado)

    return dv === dvEsperado
}

export function formatearRut(rut) {
    // Limpiar todo
    const rutLimpio = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase()
    if (rutLimpio.length < 2) return rut

    const cuerpo = rutLimpio.slice(0, -1)
    const dv = rutLimpio.slice(-1)

    // Agregar puntos cada 3 digitos
    const cuerpoFormateado = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.')

    return `${cuerpoFormateado}-${dv}`
}