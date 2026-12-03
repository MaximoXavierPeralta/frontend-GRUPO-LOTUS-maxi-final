<p align="center">
  <img src="./public/kiroku_logo.png" width="120" alt="Kiroku Logo" style="border-radius: 24px;">
</p>

# Kiroku — Frontend

> **Plataforma web de seguimiento y reseñas de anime.**  
> Cátedra: **Programación III** — INSPT  
> Comisión: **3-601 TM** | Grupo: **LOTUS**  
> 🌐 **Frontend desplegado en Vercel:** [https://frontend-grupo-lotus.vercel.app](https://frontend-grupo-lotus.vercel.app)  
> ⚙️ **Backend desplegado en Render:** [https://backend-grupo-lotus.onrender.com](https://backend-grupo-lotus.onrender.com)  
> 
> 📘 **Documentación Integral (Word):** [docs/Documentacion_Frontend_KIROKU.docx](docs/Documentacion_Frontend_KIROKU.docx)  
> 📄 **Documentación Técnica Oficial:** [docs/DOCUMENTACION_TECNICA_FRONTEND.md](docs/DOCUMENTACION_TECNICA_FRONTEND.md)  
> 🎓 **Guía de Estudio para Defensa Oral:** [docs/GUIA_ESTUDIO_DEFENSA.md](docs/GUIA_ESTUDIO_DEFENSA.md)  

---

## 📖 Descripción del Proyecto

**Kiroku** (*記録* — registro / memoria) es una aplicación web interactiva desarrollada con **React, Vite y Tailwind CSS** que permite a los usuarios llevar un registro organizado de sus series de anime, marcar su progreso capítulo a capítulo, calificar títulos, publicar reseñas comunitarias y consultar métricas analíticas calculadas por MongoDB.

El frontend consume de forma completa los servicios proporcionados por la **API REST independiente desarrollada en el repositorio de backend**, manejando autenticación stateless mediante **JWT**, control de acceso basado en roles (**STD** y **ADMIN**) y diseño **100% responsive**.

---

## 🛠️ Tecnologías y Librerías Utilizadas

A continuación se detalla cada una de las librerías que integran el proyecto y su propósito específico (según consigna de evaluación):

### Dependencias de Producción (`dependencies`):
* **`react` (^18.3.1):** Biblioteca núcleo para la construcción de la SPA (Single Page Application) mediante componentes declarativos, gestión de estado con hooks (`useState`, `useEffect`) y reconciliación de DOM virtual.
* **`react-dom` (^18.3.1):** Provee el paquete de renderizado para conectar los componentes de React con el Document Object Model (DOM) del navegador mediante `createRoot`.
* **`lucide-react` (^1.16.0):** Conjunto integral de iconografía vectorial SVG modular, accesible y optimizada por tree-shaking para representar acciones interactivas (búsqueda, estrellas, filtros, sesión, alertas, navegación).

### Dependencias de Desarrollo y Compilación (`devDependencies`):
* **`vite` (^6.0.7):** Bundler y servidor de desarrollo moderno que aprovecha ES Modules nativos para brindar recarga rápida en caliente (HMR - Hot Module Replacement) y compilación optimizada para producción con Rollup.
* **`@vitejs/plugin-react` (^4.3.4):** Plugin oficial de Vite que habilita Fast Refresh y transformación eficiente de código JSX mediante Babel.
* **`tailwindcss` (^3.4.17):** Framework de estilos utilitarios (utility-first) utilizado para diseñar una interfaz cinematográfica oscura, coherente y 100% responsive (móvil, tablet y escritorio).
* **`postcss` (^8.4.49):** Herramienta que procesa y transforma los estilos CSS modernos utilizando plugins.
* **`autoprefixer` (^10.4.20):** Plugin de PostCSS que añade automáticamente prefijos propietarios de proveedores (`-webkit-`, etc.) para asegurar compatibilidad cross-browser.

---

## 💻 Requisitos de Software Necesario

Para poder instalar, ejecutar y compilar este proyecto se requiere contar previamente con:
* **Node.js:** Versión `18.0.0` o superior (se recomienda versión LTS activa `20.x` o `22.x`).
* **npm:** Versión `9.0.0` o superior (incluido automáticamente con Node.js).
* **Navegador Web Moderno:** Chrome, Firefox, Edge, Safari o cualquier navegador con soporte nativo de ES6+.

---

## 🚀 Instalación y Puesta en Marcha

### 1. Clonar el repositorio
```bash
git clone https://github.com/imsteffy/frontend-grupo-LOTUS.git
cd frontend-grupo-LOTUS
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto (puedes basarte en `.env.example`):
```env
# Conexión directa a la API REST de Kiroku desplegada en Render:
VITE_API_URL=https://backend-grupo-lotus.onrender.com/api

# O para desarrollo local contra tu servidor Express / Node:
# VITE_API_URL=http://localhost:3000/api
```

### 4. Modos de Ejecución

* **Modo Desarrollo (con HMR y acceso en red local):**
  ```bash
  npm run dev
  ```
  Inicia el servidor local en `http://localhost:5173`. Gracias al flag `--host` configurado en Vite, también muestra la IP de tu red para probar el comportamiento responsive directamente desde un teléfono móvil.

* **Modo Compilación para Producción:**
  ```bash
  npm run build
  ```
  Genera la carpeta optimizada y minificada `dist/` con todos los activos estáticos listos para desplegar.

* **Modo Vista Previa de Producción:**
  ```bash
  npm run preview
  ```
  Sirve localmente el bundle generado en `dist/` para validar el rendimiento y las rutas antes de subir a hosting.

---

## 🧩 Estructura del Proyecto y Responsabilidad de Carpetas

El árbol de directorios está organizado siguiendo el principio de separación de responsabilidades y modularidad:

```text
frontend-grupo-LOTUS/
├── docs/                         # Documentación técnica, académica y guías de defensa
│   ├── Documentacion_Frontend_KIROKU.docx # Documentación integral en formato Word
│   ├── DOCUMENTACION_TECNICA_FRONTEND.md # Documento técnico oficial en Markdown
│   ├── GUIA_ESTUDIO_DEFENSA.md   # Guía exhaustiva de conceptos, arquitectura y preguntas de examen
│   └── PROPUESTA.md              # Propuesta inicial del proyecto y alcance
├── public/                       # Activos estáticos públicos servidos directamente por el servidor
│   ├── favicon.png               # Ícono de pestaña del navegador
│   ├── kiroku_logo.png           # Logotipo oficial de la plataforma
│   ├── 404-sasuke.gif            # Animación temática para la vista 404
│   └── _redirects                # Regla de reescritura SPA para Netlify / Render Static Sites
├── src/                          # Código fuente modular de la aplicación React
│   ├── components/               # Componentes reutilizables organizados por dominio
│   │   ├── layout/               # Elementos estructurales (Navbar, Sidebar, Footer)
│   │   ├── common/               # Componentes transversales reutilizables
│   │   │   ├── Button.jsx        # Botón compartido con variantes de color
│   │   │   ├── Modal.jsx         # Contenedor compartido para ventanas modales
│   │   │   ├── RatingDisplay.jsx # Muestra una calificación con su estrella
│   │   │   ├── UserAvatar.jsx    # Avatar o iniciales con estilo para administradores
│   │   │   ├── ErrorBanner.jsx   # Aviso visual reutilizable para errores
│   │   │   ├── Toast.jsx         # Notificaciones visuales
│   │   │   └── RouteGuard.jsx    # Protección de vistas privadas
│   │   ├── anime/                # Componentes para las series
│   │   │   ├── AnimeCard.jsx     # Tarjeta reutilizable del catálogo
│   │   │   ├── GenreChip.jsx     # Etiqueta de género con variantes de estilo
│   │   │   └── AnimeDetailModal.jsx # Ficha técnica y reseñas de un anime
│   │   └── admin/                # Formularios y modales de gestión (AnimeFormModal, GenerosPatchModal)
│   ├── views/                    # Vistas principales de la SPA (rutas de la aplicación)
│   │   ├── CatalogView.jsx       # Catálogo oficial de animes, filtros combinados y paginador
│   │   ├── LibraryView.jsx       # Biblioteca personal, tabs por estado y botón +1 capítulo
│   │   ├── ReviewsView.jsx       # Muro de reseñas comunitarias, calificación 1-10 y spoilers
│   │   ├── DashboardView.jsx     # Analítica de MongoDB: horas vistas, estados y rankings
│   │   ├── ProfileView.jsx       # Autenticación (Login / Registro) y edición de perfil
│   │   ├── AdminView.jsx         # Consola de administración (Series, Géneros y Usuarios)
│   │   └── NotFoundView.jsx      # Pantalla 404 para URLs no reconocidas
│   ├── services/
│   │   └── api.js                # Cliente HTTP centralizado (fetch, JWT Bearer y manejo de 401)
│   ├── App.jsx                   # Orquestador liviano de rutas, modal y estado global
│   ├── main.jsx                  # Punto de entrada de React 18 (renderizado en #root)
│   └── index.css                 # Importación de Tailwind CSS y tipografía Plus Jakarta Sans
├── index.html                    # Documento HTML base de la SPA (Single Page Application)
├── package.json                  # Manifiesto del proyecto, dependencias y scripts de ejecución
├── postcss.config.js             # Configuración de PostCSS y Autoprefixer
├── tailwind.config.js            # Configuración de Tailwind CSS (colores oscuros y fuentes)
├── vercel.json                   # Reglas de reescritura para despliegue en Vercel
├── vite.config.js                # Configuración de Vite y del plugin de React
└── README.md                     # Documentación técnica completa del proyecto
```

### Componentes reutilizables

- **`AnimeCard.jsx`** reúne la portada, los géneros, la calificación y las acciones de cada anime. El catálogo usa el mismo componente para todos sus resultados, evitando repetir ese marcado.
- **`Button.jsx`** centraliza los colores de botones de acción compartidos mediante variantes (`primary`, `warning` y `success`).
- **`RatingDisplay.jsx`** centraliza la estrella y el número de la calificación, incluidos sus colores. Se usa en el catálogo, la ficha del anime, los rankings, la administración y las reseñas.
- **`Modal.jsx`** comparte la capa de fondo y el panel de los modales de anime y administración. Así se evita duplicar esa estructura sin cambiar cómo se cierra cada modal.
- **`UserAvatar.jsx`** comparte la presentación de fotos o iniciales y el estilo de administrador en las reseñas.
- **`ErrorBanner.jsx`** unifica el ícono y el mensaje de error en el catálogo, el perfil y la administración, conservando el estilo de cada pantalla.
- **`GenreChip.jsx`** muestra los géneros con variantes de estilo para la tarjeta, la ficha y la tabla de administración.

Se convirtieron en componentes las partes de interfaz que se repiten con un mismo propósito; no cada etiqueta `div` o `button`. Esas etiquetas siguen siendo elementos JSX normales de React.

### Cómo cambiar el aspecto de los componentes centralizados

Para que un cambio visual se aplique en todos los lugares que comparten un componente, edita su archivo fuente:

| Componente | Archivo | Qué cambiar |
| --- | --- | --- |
| Estrella y calificación | [src/components/common/RatingDisplay.jsx](src/components/common/RatingDisplay.jsx) | `STAR_CLASS_NAME` cambia el color y tamaño de la estrella; `RATING_VALUE_CLASS_NAME` cambia el color del número. |
| Botones de acción compartidos | [src/components/common/Button.jsx](src/components/common/Button.jsx) | Cambia las clases en `VARIANTS`: `primary` (violeta), `warning` (ámbar) o `success` (verde). En las vistas, usa `className` solo para tamaño y distribución. |
| Fondo y panel de los modales | [src/components/common/Modal.jsx](src/components/common/Modal.jsx) | Edita `VARIANTS` para ajustar el panel por tipo de modal; la capa común de fondo se modifica en el `className` del contenedor exterior. |
| Avisos de error | [src/components/common/ErrorBanner.jsx](src/components/common/ErrorBanner.jsx) | `ERROR_COLOR_CLASS_NAME` cambia el color compartido y `VARIANTS` controla el espaciado y la disposición. |
| Etiquetas de género | [src/components/anime/GenreChip.jsx](src/components/anime/GenreChip.jsx) | `COLOR_CLASS_NAME` define la paleta común y `VARIANTS` cambia tamaño y espaciado. |
| Avatar | [src/components/common/UserAvatar.jsx](src/components/common/UserAvatar.jsx) | Ajusta `imageStyle` y `fallbackStyle` para los colores; `imageSize` y `fallbackSize` controlan las dimensiones. |
| Tarjeta de anime | [src/components/anime/AnimeCard.jsx](src/components/anime/AnimeCard.jsx) | Cambia la estructura o las clases de la tarjeta para actualizar todas las tarjetas que renderiza el catálogo. |

### Estilos que se modifican en su contexto

Estos estilos dependen del contenido o del estado particular de una pantalla. Conviene cambiarlos en su archivo, en lugar de forzarlos dentro de un componente común:

| Archivo | Por qué mantiene estilos propios |
| --- | --- |
| [src/views/CatalogView.jsx](src/views/CatalogView.jsx) | Filtros, paginación y controles del catálogo tienen una distribución propia de esta vista. |
| [src/views/LibraryView.jsx](src/views/LibraryView.jsx) | Las pestañas activas, el progreso dinámico y los controles de episodios dependen del estado de cada seguimiento. |
| [src/views/DashboardView.jsx](src/views/DashboardView.jsx) | Las métricas y rankings presentan datos diferentes y usan visualizaciones específicas. |
| [src/views/ProfileView.jsx](src/views/ProfileView.jsx) | Los formularios de acceso y perfil tienen estados y composición propios. |
| [src/views/ReviewsView.jsx](src/views/ReviewsView.jsx) | Las reseñas y sus controles de puntuación o spoiler tienen comportamientos particulares. |
| [src/views/AdminView.jsx](src/views/AdminView.jsx) | Las tablas, insignias de rol y acciones administrativas dependen de permisos y estados. |
| [src/views/NotFoundView.jsx](src/views/NotFoundView.jsx) | La ilustración y composición de error 404 son únicas de esta pantalla. |
| [src/components/anime/AnimeCard.jsx](src/components/anime/AnimeCard.jsx) | El botón cambia de aspecto según si el anime ya está en la biblioteca; esa diferencia depende del estado `isAdded`. |
| [src/components/admin/AnimeFormModal.jsx](src/components/admin/AnimeFormModal.jsx) | Los campos del formulario de anime son específicos; solo el fondo y el panel se comparten mediante `Modal`. |
| [src/components/admin/GenerosPatchModal.jsx](src/components/admin/GenerosPatchModal.jsx) | La selección de géneros y sus acciones son específicas de esta operación; el contenedor sí se comparte. |
| [src/components/anime/AnimeDetailModal.jsx](src/components/anime/AnimeDetailModal.jsx) | La ficha, las reseñas y sus datos son particulares del detalle de cada anime; el contenedor sí se comparte. |

---

## 📋 Matriz de Endpoints Consumidos por Módulo

| Módulo | Endpoint Backend | Método | Funcionalidad en Frontend |
| :--- | :--- | :--- | :--- |
| **Auth & Usuarios** | `/api/auth/login`<br>`/api/auth/registro`<br>`/api/usuarios/me`<br>`/api/usuarios`<br>`/api/usuarios/:id/rol`<br>`/api/usuarios/:id` | `POST`<br>`POST`<br>`GET/PUT`<br>`GET`<br>`PATCH`<br>`DELETE` | Iniciar sesión y guardar JWT.<br>Registro de nuevos usuarios.<br>Consulta y actualización de nombre/avatar.<br>Listado general de usuarios (Admin).<br>Promoción o cambio de rol STD/ADMIN.<br>Baja definitiva de cuentas de usuario. |
| **Catálogo de Animes** | `/api/animes`<br>`/api/animes/:id`<br>`/api/animes`<br>`/api/animes/:id`<br>`/api/animes/:id/generos`<br>`/api/animes/:id`<br>`/api/animes/importar-externo` | `GET`<br>`GET`<br>`POST`<br>`PUT`<br>`PATCH`<br>`DELETE`<br>`POST` | Listado con filtros dinámicos y paginación.<br>Ficha técnica modal con chips de géneros.<br>Alta manual de anime con multiselect.<br>Modificación completa de anime.<br>Anexar géneros sin pisar existentes.<br>Eliminación de anime del catálogo.<br>Ingesta asistida desde MyAnimeList/Jikan. |
| **Catálogo de Géneros** | `/api/generos`<br>`/api/generos`<br>`/api/generos/:id`<br>`/api/generos/:id` | `GET`<br>`POST`<br>`PUT`<br>`DELETE` | Selector dinámico en filtros y en formularios.<br>Alta de nuevo género oficial.<br>Renombrado en línea.<br>Baja con validación de conflictos (409). |
| **Biblioteca & Seguimientos** | `/api/seguimientos`<br>`/api/seguimientos`<br>`/api/seguimientos/:id`<br>`/api/seguimientos/:id/incrementar`<br>`/api/seguimientos/:id` | `GET`<br>`POST`<br>`PUT`<br>`PATCH`<br>`DELETE` | Pestañas: Todos, Viendo, Completado, etc.<br>Añadir anime a la biblioteca personal.<br>Actualizar estado o capítulo.<br>Botón `+1 Cap` con regla de autocompletado.<br>Quitar título de la biblioteca. |
| **Reseñas Comunitarias** | `/api/resenas/anime/:id`<br>`/api/resenas`<br>`/api/resenas/:id`<br>`/api/resenas/:id` | `GET`<br>`POST`<br>`PUT`<br>`DELETE` | Consultar opiniones de un anime.<br>Publicar reseña (nota 1-10 y spoiler).<br>Modificar texto y puntuación.<br>Eliminación por el autor o moderación Admin. |
| **Analítica & Rankings** | `/api/usuarios/me/estadisticas`<br>`/api/stats/rankings` | `GET`<br>`GET` | Horas totales (minutos/60) y géneros más vistos.<br>Top 10 mejor puntuados y más seguidos. |
