# mi-primera-web
Esta sera mi primera aplicacion web

---

# LimpiaMAX — Página web del local

Sitio de una sola página para un local de productos de limpieza. Está hecho con
HTML, CSS y JavaScript puro: **no necesita instalación, compilación ni internet**
(todo lo visual se dibuja con CSS y SVG propios).

## Qué incluye

- Portada con propuesta de valor y accesos directos a WhatsApp.
- Seis categorías: Hogar, Lavandería, Cocina, Desinfección, Accesorios e Industrial.
- Catálogo de 27 productos con buscador y filtros por categoría.
- Precios de referencia en pesos, con etiquetas de “Oferta” y “Nuevo”.
- Combo destacado de la semana.
- Sección “Por qué elegirnos” y testimonios.
- Datos de contacto, horarios y bloque de mapa.
- Formulario que arma el mensaje y abre WhatsApp con la consulta ya escrita.
- Botón flotante de WhatsApp y menú móvil.

## Cómo verla

Doble clic en `index.html` (se abre en el navegador). No hace falta servidor.

## Cómo personalizarla

### 1. Datos del local

Abrí `js/app.js` y editá el objeto `CONFIG` del comienzo:

```js
const CONFIG = {
  nombre: "LimpiaMAX",
  whatsapp: "5491100000000",   // formato internacional, sin + ni espacios
  telefonoVisible: "+54 9 11 0000-0000",
  email: "hola@limpiamax.com.ar",
  direccion: "Av. Siempre Limpia 742, Local 3",
  localidad: "Buenos Aires",
  horarios: [["Lunes a viernes", "8:30 a 19:00"], ...],
  instagram: "https://www.instagram.com/...",
  facebook: "https://www.facebook.com/...",
  mapa: "https://www.google.com/maps/...",
};
```

> El número de WhatsApp es un dato de ejemplo. Reemplazalo por el real:
> por ejemplo, un celular argentino `11 2345-6789` se escribe `5491123456789`.

### 2. Productos

En el mismo archivo, la lista `PRODUCTOS`. Cada producto tiene:

```js
{
  id: 1,
  nombre: "Limpiador multiuso lavanda",
  categoria: "hogar",            // hogar | lavanderia | cocina | desinfeccion | accesorios | industrial
  descripcion: "Brillo en pisos y azulejos.",
  medida: "900 ml",
  precio: 3900,                  // número, sin puntos ni $
  precioAnterior: 4500,          // opcional (para mostrar tachado)
  emoji: "🧴",                   // ilustración de la tarjeta
  etiqueta: "Oferta",            // opcional: "Oferta" | "Nuevo"
  tipoEtiqueta: "oferta"         // "oferta" | "nuevo"
}
```

Los nombres de las categorías están en `CATEGORIAS`. Si agregás una categoría
nueva, también hay que sumar su tarjeta en `index.html` y su botón de filtro.

### 3. Colores y tipografía

En `css/styles.css`, bloque `:root`, están los colores principales:

```css
--primary: #0ea5a0;   /* verde agua */
--accent:  #b8e63c;   /* lima */
--ink:     #0a2a2e;   /* texto */
```

Cambiando esos valores cambia todo el sitio.

### 4. Logo y nombre

El nombre aparece en `index.html` (encabezado, pie y `<title>`) dentro de
`Limpia<span class="logo__max">MAX</span>`. El isotipo es un SVG inline: se puede
reemplazar por el logo real.

### 5. Mapa

El bloque de mapa es un placeholder decorativo. Para poner el mapa real, en
`index.html` reemplazá `<div class="map-placeholder reveal">…</div>` por el
`<iframe>` que da Google Maps en “Compartir → Insertar un mapa”.

## Publicarla

Es una carpeta estática. Opciones simples y gratuitas:

- **Netlify Drop**: entrar a <https://app.netlify.com/drop> y arrastrar la carpeta.
- **GitHub Pages**: subir la carpeta a un repositorio y activar Pages.
- **Vercel**: importar el proyecto como sitio estático.

## Estructura

```
Web_LimpiaMAX/
├── index.html          Página completa
├── css/styles.css      Estilos, animaciones y responsive
├── js/app.js           Datos del local, productos y funcionalidad
├── capturas/           Vistas de referencia (inicio y página completa)
├── README.md           Este archivo
└── HISTORIAL.md        Registro del trabajo
```

## Datos de demostración

El nombre, la dirección, el teléfono, el correo, las redes, los precios y los
testimonios son de ejemplo. Reemplazarlos antes de publicar el sitio.

## Repositorio

<https://github.com/lilicastellanos2023-hue/mi-primera-web>
