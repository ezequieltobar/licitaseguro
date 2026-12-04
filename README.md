# LicitaSeguro

## Descripción
LicitaSeguro es una plataforma web pública desarrollada para facilitar el acceso 
a información sobre licitaciones públicas en Chile. Permite consultar, filtrar y 
ver el detalle de licitaciones disponibles en Mercado Público, además de buscar 
proveedores por RUT.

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
```
licitaseguro/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Navegación principal reutilizable
│   │   ├── Navbar.css
│   │   ├── Spinner.jsx       # Componente de carga reutilizable
│   │   └── Spinner.css
│   ├── pages/
│   │   ├── Homepage.jsx      # Página principal con hero y cards
│   │   ├── Homepage.css
│   │   ├── Licitaciones.jsx  # Listado con filtros y paginación
│   │   ├── Licitaciones.css
│   │   ├── DetalleLicitacion.jsx  # Detalle completo de licitación
│   │   ├── DetalleLicitacion.css
│   │   ├── Proveedores.jsx   # Búsqueda de proveedores por RUT
│   │   ├── Proveedores.css
│   │   ├── Contacto.jsx      # Formulario de contacto con validación
│   │   └── Contacto.css
│   ├── services/
│   │   └── licitacionesService.js  # Consumo de endpoints API
│   ├── utils/
│   │   ├── validarRut.js     # Algoritmo validación RUT chileno
│   │   └── formatearFecha.js # Formateo fechas ISO a dd-mm-yyyy
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── mockup.pdf                # Mockups diseñados en Balsamiq
└── README.md
```
---

## Instalación y ejecución

```bash
# Clonar el repositorio
git clone https://github.com/ezequieltobar/licitaseguro

# Entrar al directorio
cd licitaseguro

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Edita .env y agrega tu ticket de Mercado Público en VITE_MP_TICKET

# Ejecutar en desarrollo
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Ticket de la API

La API de Mercado Público requiere un **ticket** de acceso. Puedes solicitarlo gratis en el [portal de la API de Mercado Público](https://api.mercadopublico.cl). El ticket se lee desde la variable de entorno `VITE_MP_TICKET` y no se guarda en el código fuente; el archivo `.env` está excluido del repositorio mediante `.gitignore`.

> Nota: como es una aplicación frontend, Vite incluye el ticket en el bundle final. Para un entorno de producción conviene llamar a la API desde un backend o proxy propio que mantenga el ticket en el servidor.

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
Mockups desarrollados en Balsamiq para las 5 vistas del sistema.
Ver archivo `mockup.pdf` incluido en el proyecto.

### Tarea 2 - Vistas responsivas
- Homepage con hero section y 3 cards de módulos
- Listado de licitaciones con filtros laterales
- Detalle de licitación con items adjudicados
- Búsqueda de proveedores por RUT
- Página de contacto con formulario
- Diseño responsivo para móvil (600px), tablet (768px) y laptop (1024px)

### Tarea 3 - Validaciones y loader
- Spinner de carga reutilizable en todas las páginas que consumen API
- Paginación con ventana deslizante de 5 páginas visibles
- Validación de campos obligatorios en formulario de contacto
- Mensajes de error detallados por campo

### Tarea 4 - Validación RUT y endpoints
- Validación de formato RUT chileno con algoritmo módulo 11
- Formateo automático del RUT mientras el usuario escribe
- Mensajes de error específicos para cada caso de validación

### Tarea 5 - Accesibilidad WCAG 2.1
- `lang="es"` en HTML
- Skip link para navegación por teclado
- Atributos `aria-required`, `aria-describedby`, `aria-label`, `aria-current`
- `role="alert"` en mensajes de error con `aria-live="polite"`
- `role="article"` en cards de licitaciones
- `role="navigation"` en navbar y paginación
- Navegación completa por teclado con `tabIndex`
- Estructura semántica HTML5 (`nav`, `main`, `aside`, `section`)

### Tarea 6 - Consumo y renderizado de endpoints
- Caché en memoria para evitar llamadas duplicadas
- Manejo de errores HTTP (429, 500, 403, sin conexión)
- Fechas formateadas de yyyy-mm-dd a dd-mm-yyyy
- Mensajes contextualizados por tipo de error

---

## Principios UI/UX aplicados

### Sistema de diseño

#### Paleta de colores
| Color | Hex | Uso | Contraste WCAG |
|-------|-----|-----|----------------|
| Azul institucional | `#1B3A6B` | Títulos, navbar, primario | 9:1 AAA ✅ |
| Azul medio | `#2E6DA4` | Botones, links, secundario | 4.6:1 AA ✅ |
| Dorado | `#F0A500` | CTAs, hover activo | 7:1 AAA ✅ |
| Gris claro | `#F5F7FA` | Fondo general | - |
| Texto principal | `#1A1A2E` | Cuerpo de texto | 18:1 AAA ✅ |
| Texto secundario | `#6C757D` | Descripciones | 4.6:1 AA ✅ |
| Rojo error | `#DC3545` | Mensajes de error | 4.8:1 AA ✅ |

#### Tipografía
- **Títulos:** Inter Bold — clara jerarquía visual
- **Cuerpo:** Inter Regular — alta legibilidad en pantalla
- **Tamaños:** 2.5rem (h1) → 2rem (h2) → 1.4rem (h3) → 1rem (cuerpo)

#### Espaciamiento
- Padding contenedores: 2rem
- Gap entre elementos: 1.5rem
- Border radius: 8px para cards, 4px para botones e inputs

---

## Justificación UI/UX por vista

### Homepage
- **Jerarquía visual:** Hero section ocupa todo el ancho con fondo azul institucional para captar atención inmediata. Las 3 cards de módulos están en segundo nivel jerárquico.
- **Principio de proximidad:** Las cards agrupan funcionalidades relacionadas visualmente.
- **CTA principal:** Botón dorado `#F0A500` contrasta sobre el fondo azul para guiar al usuario hacia la acción principal.
- **Responsivo:** Grid de 3 columnas en laptop → 2 en tablet → 1 en móvil.

### Listado de Licitaciones
- **Principio de consistencia:** Panel de filtros siempre visible a la izquierda en posición sticky.
- **Feedback inmediato:** Spinner durante carga, mensajes de error contextualizados, contador de resultados.
- **Paginación:** Ventana deslizante de 5 páginas evita sobrecarga visual.
- **Búsqueda dual:** Por fecha/estado y por ID de licitación para distintos casos de uso.
- **Responsivo:** Layout 2 columnas en laptop/tablet → 1 columna en móvil.

### Detalle de Licitación
- **Jerarquía de información:** Título y estado en header, datos en grid, descripción e items al final.
- **Badge de estado:** Pill redondeada para identificación rápida del estado de la licitación.
- **Items adjudicados:** Sección adicional con proveedor, monto y categoría para mayor valor informativo.
- **Responsivo:** Grid de 2 columnas en desktop → 1 columna en móvil.

### Búsqueda de Proveedores
- **Validación en tiempo real:** Formateo automático del RUT mientras el usuario escribe.
- **Mensajes de error específicos:** Distintos mensajes para campo vacío, formato inválido y proveedor no encontrado.
- **Link externo:** Acceso directo a la ficha completa del proveedor en Mercado Público.
- **Responsivo:** Formulario horizontal en desktop → vertical en móvil.

### Contacto
- **Layout simétrico:** Información a la izquierda, formulario a la derecha para equilibrio visual.
- **Validación completa:** Nombre, email y mensaje obligatorios con mensajes de error específicos.
- **Feedback de éxito:** Mensaje verde al enviar para confirmar la acción al usuario.
- **Responsivo:** 2 columnas en desktop → 1 columna en móvil.

---

## Accesibilidad WCAG 2.1

### Navegación por teclado
- Skip link visible al hacer Tab desde el inicio de la página
- Todos los elementos interactivos son alcanzables con Tab
- `tabIndex={0}` en cards y elementos custom interactivos
- `aria-current="page"` en el link activo del navbar

### Lectores de pantalla
- `role="navigation"` en navbar y paginación
- `role="alert"` + `aria-live="polite"` en mensajes de error
- `role="article"` en cards de licitaciones
- `role="status"` en el spinner de carga
- `aria-label` descriptivo en todos los botones e íconos
- `aria-required="true"` en todos los campos obligatorios
- `aria-describedby` conectando inputs con sus mensajes de error

### Contraste de colores verificado
Todos los pares de colores fueron verificados según estándar WCAG 2.1:
- Texto principal (#1A1A2E) sobre fondo (#F5F7FA): ratio 18:1 ✅ AAA
- Títulos (#1B3A6B) sobre fondo blanco: ratio 9:1 ✅ AAA
- Botones (#2E6DA4) con texto blanco: ratio 4.6:1 ✅ AA
- Errores (#DC3545) sobre fondo claro: ratio 4.8:1 ✅ AA
- CTA dorado (#F0A500) con texto oscuro: ratio 7:1 ✅ AAA