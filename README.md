# CamisetasShop

Tienda online de camisetas desarrollada con **Node.js, Express y EJS** para el examen práctico de Desarrollo de Interfaces Web.

- **Aplicación desplegada:** https://tienda-camisetas-lf4v.onrender.com/
- **Repositorio:** https://github.com/adrinnnnnnn/tienda-camisetas
- **Vídeo de demostración:** https://youtu.be/QIg4IQZg3dw
- **Autor:** Adrin · 2DAW · Desarrollo de Interfaces Web · 2026

> Render (plan gratuito) duerme el servicio tras un rato sin visitas: la primera carga puede tardar unos segundos.

## Evidencia del funcionamiento

La demostración del funcionamiento de la aplicación se entrega en **vídeo**:

**▶ [Ver vídeo de demostración en YouTube](https://youtu.be/QIg4IQZg3dw)**

El enlace también se incluye en el **archivo de texto (bloc de notas)** adjunto a la entrega.

## Acceso de administrador

| Usuario | Contraseña |
|---------|------------|
| `admin` | `admin123` |

## Ejecutar en local

```bash
npm install
npm start
```

Abrir http://localhost:3000

## Tecnologías

- **Node.js y Express** (proyecto creado con Express Generator)
- **EJS** con partials para la cabecera, el menú, el pie y las tarjetas
- **express-session** para la sesión del administrador
- **HTML5 semántico**: `header`, `nav`, `main`, `footer`, `section`, `article`
- **CSS3 propio**, sin librerías: variables, Flexbox, Grid y diseño responsive (menos de 700px)
- **JavaScript vanilla** en el cliente: filtro de color y galería de imágenes
- **jsonStoreSyncCamisetas.js** para todo el acceso a datos (`data/productos.json`)
- **Git y GitHub** para el control de versiones; **Render** para el despliegue

## Estructura del proyecto

```
tienda-camisetas/
├── app.js                       Configuración: vistas, middlewares, rutas, 404 y errores
├── bin/www                      Arranque del servidor
├── data/
│   ├── jsonStoreSyncCamisetas.js  Acceso a datos (lectura y borrado)
│   └── productos.json             Catálogo de camisetas
├── middlewares/
│   └── requireAdmin.js          Protege las acciones de administrador
├── routes/
│   ├── index.js                 Inicio y sobre nosotros
│   ├── camisetas.js             Listado por estilo, ficha y eliminación
│   └── auth.js                  Login y logout
├── views/
│   ├── partials/                header, footer y tarjeta
│   ├── index.ejs, estilo.ejs, camiseta.ejs, nosotros.ejs, login.ejs, error.ejs
└── public/
    ├── stylesheets/             style.css (punto de entrada con @import) y un CSS por sección
    └── javascripts/             filtro.js y galeria.js
```

## Arquitectura

La aplicación separa tres capas:

- **Datos** (`data/jsonStoreSyncCamisetas.js`): único acceso al JSON. No conoce `req`, `res` ni EJS.
- **Controladores** (`routes/`): leen la petición (`req.params`, `req.query`, `req.body`), llaman a la capa de datos y deciden la respuesta (`res.render`, `res.redirect`, `res.status`).
- **Vistas** (`views/`): reciben los datos y generan el HTML.

## Historias de usuario

| HU | Descripción | Estado |
|----|-------------|--------|
| HU1 | Camisetas en oferta en la página de inicio | ✅ |
| HU2 | Camisetas de cada estilo en una cuadrícula | ✅ |
| HU3 | Filtro por los colores que existen en ese estilo | ✅ |
| HU4 | Ficha con nombre, precio, talla, color, estilo y oferta | ✅ |
| HU5 | Descripción con formato (negritas y listas) | ✅ |
| HU6 | Galería: cambiar la imagen principal al pulsar una miniatura sin recargar | ✅ |
| HU7 | Enlace desde la ficha al listado de su estilo | ✅ |
| HU8 | Página sobre nosotros | ✅ |
| HU9 | Mensaje de error claro si la camiseta o el estilo no existen | ✅ |
| HU10 | Inicio de sesión del administrador | ✅ |
| HU11 | Aviso de credenciales incorrectas | ✅ |
| HU12 | Cerrar sesión desde el menú | ✅ |
| HU13 | Botón para eliminar en la ficha (solo administrador) | ✅ |
| HU14 | Volver al inicio tras eliminar | ✅ |
| HU15 | Solo un administrador identificado puede eliminar, aunque se conozca la URL | ✅ |

## Uso de inteligencia artificial

Durante el desarrollo se ha utilizado una herramienta de inteligencia artificial como apoyo, tal y como permite el examen. Se ha usado para:

- **Facilitar y agilizar la escritura de código**: generar la base de rutas, vistas EJS y hojas de estilo a partir del diseño y de las historias de usuario, siguiendo la estructura y las prácticas vistas en clase.
- **Depurar errores**: interpretar los mensajes de error de Node.js y Express (por ejemplo `MODULE_NOT_FOUND` o `Router.use() requires a middleware function`) y localizar su causa.
- **Revisar el proyecto**: comprobar que cada historia de usuario funcionaba antes de hacer cada commit.

El desarrollo se ha hecho **paso a paso**: cada cambio se ha revisado, probado en local y subido con su propio commit.