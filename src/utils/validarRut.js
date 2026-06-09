// ============================================================
// validarRut.js
// Utilidad para validar y formatear RUT chileno
// Algoritmo oficial de validación con módulo 11
// ============================================================

// ============================================================
// validarRut
// Valida si un RUT chileno es válido usando el algoritmo módulo 11
// El algoritmo multiplica cada dígito por una secuencia 2-7
// y verifica el dígito verificador con 11 - (suma % 11)
// @param {string} rut - RUT con o sin formato (ej: 12.345.678-9)
// @returns {boolean} - true si el RUT es válido, false si no
// ============================================================
export function validarRut(rut) {
    // Limpiar puntos y guion para trabajar con el número puro
    const rutLimpio = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase()

    // Verificar largo mínimo (al menos 2 caracteres)
    if (rutLimpio.length < 2) return false

    // Separar cuerpo (números) y dígito verificador (último caracter)
    const cuerpo = rutLimpio.slice(0, -1)
    const dv = rutLimpio.slice(-1)

    // Verificar que el cuerpo sea numérico
    if (isNaN(cuerpo)) return false

    // Aplicar algoritmo módulo 11
    // Se multiplica cada dígito de derecha a izquierda por la secuencia 2,3,4,5,6,7
    // Cuando llega a 7 vuelve a empezar desde 2
    let suma = 0
    let multiplo = 2

    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo[i]) * multiplo
        // Resetear secuencia al llegar a 7
        multiplo = multiplo === 7 ? 2 : multiplo + 1
    }

    // Calcular dígito verificador esperado
    const resultado = 11 - (suma % 11)
    let dvEsperado

    // Casos especiales del algoritmo
    if (resultado === 11) dvEsperado = '0'      // Resultado 11 → dígito es 0
    else if (resultado === 10) dvEsperado = 'K' // Resultado 10 → dígito es K
    else dvEsperado = String(resultado)          // Otro → ese número es el dígito

    // Comparar dígito calculado con el ingresado
    return dv === dvEsperado
}

// ============================================================
// formatearRut
// Formatea un RUT al estándar chileno con puntos y guión
// Ejemplo: 12345678-9 → 12.345.678-9
// @param {string} rut - RUT sin formato
// @returns {string} - RUT formateado
// ============================================================
export function formatearRut(rut) {
    // Limpiar puntos y guion existentes
    const rutLimpio = rut.replace(/\./g, '').replace(/-/g, '').toUpperCase()

    // Si el largo es menor a 2 retornar sin cambios
    if (rutLimpio.length < 2) return rut

    // Separar cuerpo y dígito verificador
    const cuerpo = rutLimpio.slice(0, -1)
    const dv = rutLimpio.slice(-1)

    // Agregar puntos cada 3 dígitos usando expresión regular
    const cuerpoFormateado = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.')

    // Retornar RUT formateado con guión antes del dígito verificador
    return `${cuerpoFormateado}-${dv}`
}