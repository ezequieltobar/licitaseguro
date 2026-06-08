import { useState } from 'react'
import './Contacto.css'

function Contacto() {
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [errores, setErrores] = useState({ nombre: '', email: '', mensaje: '' })
    const [enviado, setEnviado] = useState(false)

    const validarFormulario = () => {
        const nuevosErrores = { nombre: '', email: '', mensaje: '' }
        let valido = true

        if (!nombre.trim()) {
            nuevosErrores.nombre = 'El nombre es obligatorio.'
            valido = false
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!email.trim()) {
            nuevosErrores.email = 'El email es obligatorio.'
            valido = false
        } else if (!regexEmail.test(email)) {
            nuevosErrores.email = 'Ingresa un email válido.'
            valido = false
        }

        if (!mensaje.trim()) {
            nuevosErrores.mensaje = 'El mensaje es obligatorio.'
            valido = false
        }

        setErrores(nuevosErrores)
        return valido
    }

    const handleEnviar = () => {
        if (!validarFormulario()) return

        setEnviado(true)
        setNombre('')
        setEmail('')
        setMensaje('')
        setErrores({ nombre: '', email: '', mensaje: '' })
    }

    return (
        <div className="contacto" id="main-content">
            <h1>Contacto</h1>

            <div className="contacto__contenido">
                {/* Información */}
                <div className="contacto__info">
                    <h2>LicitaSeguro</h2>
                    <p>Plataforma integral para consultar licitaciones públicas y buscar proveedores de Chile.</p>

                    <div className="contacto__datos">
                        <div className="contacto__dato">
                            <span className="contacto__label">Email</span>
                            <span className="contacto__valor">contacto@licitaseguro.cl</span>
                        </div>
                        <div className="contacto__dato">
                            <span className="contacto__label">Teléfono</span>
                            <span className="contacto__valor">+56 2 2345 6789</span>
                        </div>
                        <div className="contacto__dato">
                            <span className="contacto__label">Dirección</span>
                            <span className="contacto__valor">Santiago, Chile</span>
                        </div>
                        <div className="contacto__dato">
                            <span className="contacto__label">Horario</span>
                            <span className="contacto__valor">Lunes a Viernes 9:00 - 18:00</span>
                        </div>
                    </div>
                </div>

                {/* Formulario */}
                <div className="contacto__formulario">
                    <h2>Envíanos un mensaje</h2>

                    {enviado && (
                        <div className="contacto__exito">
                            ✅ Mensaje enviado correctamente. Te responderemos pronto.
                        </div>
                    )}

                    <div className="form-grupo">
                        <label htmlFor="nombre">Nombre completo</label>
                        <input
                            type="text"
                            id="nombre"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Tu nombre"
                            aria-required="true"
                            aria-describedby="nombre-error"
                        />
                        {errores.nombre && <span className="form-error" id="nombre-error" role="alert">{errores.nombre}</span>}
                    </div>

                    <div className="form-grupo">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu@email.com"
                            aria-required="true"
                            aria-describedby="email-error"
                        />
                        {errores.email && <span className="form-error" id="email-error" role="alert">{errores.email}</span>}
                    </div>

                    <div className="form-grupo">
                        <label htmlFor="mensaje">Mensaje</label>
                        <textarea
                            id="mensaje"
                            rows="5"
                            value={mensaje}
                            onChange={(e) => setMensaje(e.target.value)}
                            placeholder="En que podemos ayudarte?"
                            aria-required="true"
                            aria-describedby="mensaje-error"
                        />
                        {errores.mensaje && <span className="form-error" id="mensaje-error" role="alert">{errores.mensaje}</span>}
                    </div>

                    <button onClick={handleEnviar}>Enviar Mensaje</button>
                </div>
            </div>
        </div>
    )
}

export default Contacto