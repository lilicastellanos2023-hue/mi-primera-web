# HISTORIAL — Página web del local de productos de limpieza

## Especificaciones

- **Pedido:** página web para un local de venta de productos de limpieza.
- **Nombre:** de ejemplo, “LimpiaMAX” (el real se reemplaza en un solo lugar).
- **Alcance acordado:** una página con catálogo, filtros, contacto y pedidos por
  WhatsApp. Sin carrito: cada consulta se envía por WhatsApp.
- **Datos de contacto:** de ejemplo (teléfono, dirección, correo, redes y precios),
  señalados como tales en el pie del sitio y en el README.
- **Restricciones:** funciona sin internet, sin dependencias externas ni
  compilación; se abre con doble clic en `index.html`.

## Tareas

1. Definir estructura y estilo visual (paleta verde agua / menta / lima).
2. Armar el catálogo de 27 productos en 6 categorías.
3. Implementar buscador, filtros, menú móvil, formulario → WhatsApp y botón flotante.
4. Verificar en navegador (escritorio, tablet y celular) y documentar.

## Trabajos realizados — 01/12/2026

- Se creó la carpeta `C:\IAGenerativa\Web_LimpiaMAX` con:
  - `index.html`: portada, categorías, catálogo, combo, beneficios, testimonios,
    contacto, mapa de referencia, pie y botón flotante de WhatsApp.
  - `css/styles.css`: estilos, animaciones suaves, foco visible y diseño adaptable.
  - `js/app.js`: objeto `CONFIG`, lista `PRODUCTOS`, render del catálogo, filtros,
    buscador, menú móvil, formulario con validación y enlaces de WhatsApp.
  - `README.md`: instrucciones para cambiar nombre, número, dirección, productos,
    colores, mapa y para publicar el sitio.
  - `capturas/`: dos vistas de referencia.
- Ilustración de portada dibujada en SVG (botellas, bidón y esponja) y tarjetas de
  categoría con arte CSS + emoji: el sitio no usa imágenes externas.
- Se intentó generar fotos con IA, pero el servicio devolvió “saldo insuficiente”.
  Se resolvió con ilustraciones propias, sin archivos faltantes.
- **Verificación:**
  - 27 productos renderizados y contador correcto.
  - Filtros: Hogar → 5, Lavandería → 5; búsqueda “lavanda” → 1; sin resultados
    muestra el estado vacío y el botón para reiniciar.
  - Formulario: vacío muestra los 3 errores; completo abre `wa.me` con el mensaje
    armado y muestra confirmación.
  - Sin desborde horizontal en 1440, 768 y 390 px; menú móvil abre, cierra y
    bloquea el scroll de fondo.
  - 0 errores de consola y 0 recursos externos solicitados.

### Subida a GitHub — 01/12/2026

- Se subió el sitio al repositorio público
  `https://github.com/lilicastellanos2023-hue/mi-primera-web` (rama `main`).
- El `index.html` quedó en la raíz del repo, junto a `css/`, `js/`, `capturas/`,
  `README.md` e `HISTORIAL.md`.
- Se conservó el texto original del README y se agregó la documentación del sitio.
- Commit: `3c78a0f` — “Agrega el sitio web del local de productos de limpieza”.

## Temas pendientes
- Reemplazar nombre, WhatsApp, teléfono, correo, dirección, redes y mapa reales
  (el número actual es `5491100000000`, de ejemplo).
- Revisar precios y testimonios antes de publicar.
- Opcional: reemplazar emojis por fotos reales de los productos y el isotipo por
  el logo del local.
- Opcional: insertar el mapa embebido de Google Maps en el bloque de referencia.
- Definir dominio y hosting (Netlify / GitHub Pages / Vercel) cuando se publique.
