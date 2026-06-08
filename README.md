# LicitaSeguro

## Descripción
LicitaSeguro es una plataforma web pública desarrollada para facilitar el acceso a información sobre licitaciones públicas en Chile. Permite consultar, filtrar y ver el detalle de licitaciones disponibles en Mercado Público, además de buscar proveedores por RUT.

## Estudiante
- **Nombre:** Ezequiel Tobar
- **Institución:** Instituto Profesional San Sebastián
- **Asignatura:** Desarrollo Frontend
- **Evaluación:** Examen Final - Unidad 3

---

## Tecnologías utilizadas
- React 18 + Vite
- React Router DOM
- CSS Modular
- API Mercado Público (api.mercadopublico.cl)

---

## Estructura del proyecto
licitaseguro/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Spinner.jsx
│   │   └── Spinner.css
│   ├── pages/
│   │   ├── Homepage.jsx
│   │   ├── Homepage.css
│   │   ├── Licitaciones.jsx
│   │   ├── Licitaciones.css
│   │   ├── DetalleLicitacion.jsx
│   │   ├── DetalleLicitacion.css
│   │   ├── Proveedores.jsx
│   │   ├── Proveedores.css
│   │   ├── Contacto.jsx
│   │   └── Contacto.css
│   ├── services/
│   │   └── licitacionesService.js
│   ├── utils/
│   │   ├── validarRut.js
│   │   └── formatearFecha.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── README.md
└── package.json
---

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Entrar al directorio
cd licitaseguro

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## Endpoints consumidos

| Endpoint | Descripción |
|----------|-------------|
| `GET /licitaciones.json?fecha={fecha}&estado={estado}&ticket={ticket}` | Listado de licitaciones filtradas por fecha y estado |
| `GET /licitaciones.json?codigo={codigo}&ticket={ticket}` | Detalle de una licitación por código |
| `GET /Empresas/BuscarProveedor?rutempresaproveedor={rut}&ticket={ticket}` | Búsqueda de proveedor por RUT |

---

## Funcionalidades implementadas

### Tarea 1 - Mockups UI/UX
- Mockups desarrollados en Balsamiq para las 5 vistas del sistema
- Sistema de diseño basado en paleta institucional azul (#1B3A6B, #2E6DA4)
- Tipografía Inter para títulos y cuerpo
- Contraste WCAG AA/AAA verificado

### Tarea 2 - Vistas responsivas
- Homepage con hero section y 3 cards de módulos
- Listado de licitaciones con filtros por fecha y estado
- Detalle de licitación con items adjudicados
- Búsqueda de proveedores por RUT
- Página de contacto
- Diseño responsivo para móvil (600px), tablet (768px) y laptop (1024px)

### Tarea 3 - Validaciones y loader
- Spinner de carga en todas las páginas que consumen API
- Paginación con ventana deslizante de 5 páginas
- Validación de campos obligatorios en formulario de contacto
- Mensajes de error detallados por campo

### Tarea 4 - Validación RUT y endpoints
- Validación de formato RUT chileno (puntos, guión, dígito verificador)
- Formateo automático del RUT mientras el usuario escribe
- Algoritmo de validación del dígito verificador con módulo 11
- Mensajes de error específicos para cada caso de validación

### Tarea 5 - Accesibilidad
- `lang="es"` en HTML
- Skip link para navegación por teclado
- Atributos `aria-required`, `aria-describedby`, `aria-label`, `aria-current`
- `role="alert"` en mensajes de error con `aria-live="polite"`
- `role="article"` en cards de licitaciones
- `role="navigation"` en navbar y paginación
- Navegación completa por teclado con `tabIndex`
- Estructura semántica HTML5 (`nav`, `main`, `aside`, `section`)

### Tarea 6 - Consumo y renderizado de endpoints
- Caché en memoria para evitar llamadas duplicadas a la API
- Manejo de errores HTTP (429, 500, sin conexión)
- Fechas formateadas de yyyy-mm-dd a dd-mm-yyyy
- Listado null manejado como array vacío
- Mensajes de error para servidor no disponible y respuesta vacía

---

## Principios UI/UX aplicados

### Paleta de colores
| Color | Hex | Uso |
|-------|-----|-----|
| Azul institucional | `#1B3A6B` | Títulos, navbar, primario |
| Azul medio | `#2E6DA4` | Botones, links, secundario |
| Dorado | `#F0A500` | CTAs, hover activo |
| Gris claro | `#F5F7FA` | Fondo general |
| Rojo error | `#DC3545` | Mensajes de error |

### Accesibilidad WCAG 2.1
- Contraste `#1B3A6B` sobre `#F5F7FA` → ratio 9:1 ✅ AAA
- Contraste texto blanco sobre `#2E6DA4` → ratio 4.6:1 ✅ AA
- Todos los inputs tienen `label` asociado
- Errores anunciados automáticamente por lectores de pantalla

---

## Mockups
Los mockups se encuentran en el archivo `Mockup.pdf` incluido en el proyecto.

### Vistas diseñadas
1. Homepage
2. Listado de Licitaciones
3. Detalle de Licitación
4. Búsqueda de Proveedor
5. Contacto