/* ==========================================================================
   LimpiaMAX — Lógica de la página
   Para personalizar el local, editá únicamente el objeto CONFIG y la lista
   de PRODUCTOS. El resto funciona solo.
   ========================================================================== */

const CONFIG = {
  nombre: "LimpiaMAX",
  // Número de WhatsApp en formato internacional, sin "+", espacios ni guiones.
  // Ejemplo Argentina: 5491123456789
  whatsapp: "5491100000000",
  telefonoVisible: "+54 9 11 0000-0000",
  email: "hola@limpiamax.com.ar",
  direccion: "Av. Siempre Limpia 742, Local 3",
  localidad: "Buenos Aires",
  horarios: [
    ["Lunes a viernes", "8:30 a 19:00"],
    ["Sábados", "9:00 a 14:00"],
    ["Domingos y feriados", "Cerrado"],
  ],
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  mapa: "https://www.google.com/maps/search/?api=1&query=Av.+Siempre+Limpia+742",
};

const CATEGORIAS = {
  hogar: "Hogar",
  lavanderia: "Lavandería",
  cocina: "Cocina",
  desinfeccion: "Desinfección",
  accesorios: "Accesorios",
  industrial: "Industrial",
};

const PRODUCTOS = [
  {
    id: 1,
    nombre: "Limpiador multiuso lavanda",
    categoria: "hogar",
    descripcion: "Brillo en pisos, azulejos y superficies lavables.",
    medida: "900 ml",
    precio: 3900,
    emoji: "🧴",
  },
  {
    id: 2,
    nombre: "Detergente concentrado limón",
    categoria: "hogar",
    descripcion: "Rinde hasta 3 veces más que el detergente común.",
    medida: "750 ml",
    precio: 2800,
    emoji: "🍋",
    etiqueta: "Nuevo",
    tipoEtiqueta: "nuevo",
  },
  {
    id: 3,
    nombre: "Limpiavidrios brillo total",
    categoria: "hogar",
    descripcion: "Sin rayas en ventanas, espejos y mamparas.",
    medida: "500 ml",
    precio: 3200,
    emoji: "🪟",
  },
  {
    id: 4,
    nombre: "Desinfectante de pisos",
    categoria: "hogar",
    descripcion: "Aroma fresco duradero, apto para toda la casa.",
    medida: "2 L",
    precio: 4600,
    precioAnterior: 5500,
    emoji: "✨",
    etiqueta: "Oferta",
    tipoEtiqueta: "oferta",
  },
  {
    id: 5,
    nombre: "Paños de microfibra",
    categoria: "hogar",
    descripcion: "Pack x3, absorben y no dejan pelusa.",
    medida: "3 unidades",
    precio: 2400,
    emoji: "🧻",
  },
  {
    id: 6,
    nombre: "Detergente líquido para ropa",
    categoria: "lavanderia",
    descripcion: "Limpieza profunda y cuidado de las fibras.",
    medida: "3 L",
    precio: 8900,
    emoji: "🧴",
  },
  {
    id: 7,
    nombre: "Suavizante floral",
    categoria: "lavanderia",
    descripcion: "Ropa suave con perfume que dura días.",
    medida: "2 L",
    precio: 4200,
    emoji: "🌸",
  },
  {
    id: 8,
    nombre: "Jabón en polvo multiuso",
    categoria: "lavanderia",
    descripcion: "Ideal para ropa blanca y de color.",
    medida: "3 kg",
    precio: 9800,
    precioAnterior: 11400,
    emoji: "🧼",
    etiqueta: "Oferta",
    tipoEtiqueta: "oferta",
  },
  {
    id: 9,
    nombre: "Perfume para ropa",
    categoria: "lavanderia",
    descripcion: "Notas cítricas, se aplica en el último enjuague.",
    medida: "500 ml",
    precio: 3600,
    emoji: "💐",
  },
  {
    id: 10,
    nombre: "Quitamanchas oxígeno activo",
    categoria: "lavanderia",
    descripcion: "Funciona en manchas de café, vino y pasto.",
    medida: "1 kg",
    precio: 5400,
    emoji: "🫧",
  },
  {
    id: 11,
    nombre: "Desengrasante de cocina",
    categoria: "cocina",
    descripcion: "Disuelve grasa en hornos, campanas y azulejos.",
    medida: "1 L",
    precio: 5200,
    emoji: "🧽",
  },
  {
    id: 12,
    nombre: "Detergente para vajilla",
    categoria: "cocina",
    descripcion: "Espuma abundante y aroma a limón.",
    medida: "1,2 L",
    precio: 3400,
    emoji: "🍽️",
  },
  {
    id: 13,
    nombre: "Esponja doble uso",
    categoria: "cocina",
    descripcion: "Lado suave y lado abrasivo, pack x4.",
    medida: "4 unidades",
    precio: 1900,
    emoji: "🧽",
  },
  {
    id: 14,
    nombre: "Limpiahornos en gel",
    categoria: "cocina",
    descripcion: "Acción desincrustante sin esfuerzo.",
    medida: "500 ml",
    precio: 4800,
    emoji: "🔥",
  },
  {
    id: 15,
    nombre: "Alcohol en gel",
    categoria: "desinfeccion",
    descripcion: "Higiene de manos con aloe vera.",
    medida: "500 ml",
    precio: 2600,
    emoji: "🧴",
  },
  {
    id: 16,
    nombre: "Alcohol etílico 70%",
    categoria: "desinfeccion",
    descripcion: "Uso doméstico y profesional.",
    medida: "1 L",
    precio: 3100,
    emoji: "💧",
  },
  {
    id: 17,
    nombre: "Toallitas desinfectantes",
    categoria: "desinfeccion",
    descripcion: "Pack x80, limpian y desinfectan en un paso.",
    medida: "80 unidades",
    precio: 4300,
    emoji: "🧻",
  },
  {
    id: 18,
    nombre: "Jabón líquido antibacterial",
    categoria: "desinfeccion",
    descripcion: "Espuma suave para baño y cocina.",
    medida: "1 L",
    precio: 3500,
    emoji: "🧼",
    etiqueta: "Nuevo",
    tipoEtiqueta: "nuevo",
  },
  {
    id: 19,
    nombre: "Balde reforzado",
    categoria: "accesorios",
    descripcion: "Plástico resistente con medidas internas.",
    medida: "12 L",
    precio: 5600,
    emoji: "🪣",
  },
  {
    id: 20,
    nombre: "Secador de piso",
    categoria: "accesorios",
    descripcion: "Mango largo y goma de doble filo.",
    medida: "40 cm",
    precio: 6900,
    emoji: "🧹",
  },
  {
    id: 21,
    nombre: "Lampazo con mango de aluminio",
    categoria: "accesorios",
    descripcion: "Liviano, giratorio y fácil de escurrir.",
    medida: "Mango 1,2 m",
    precio: 7500,
    emoji: "🧽",
  },
  {
    id: 22,
    nombre: "Guantes de látex",
    categoria: "accesorios",
    descripcion: "Pack x2 pares, talle único reforzado.",
    medida: "2 pares",
    precio: 2200,
    emoji: "🧤",
  },
  {
    id: 23,
    nombre: "Escoba de cerdas suaves",
    categoria: "accesorios",
    descripcion: "Barre pisos y rincones sin rayar.",
    medida: "Cerdas 30 cm",
    precio: 4100,
    emoji: "🧹",
  },
  {
    id: 24,
    nombre: "Detergente industrial",
    categoria: "industrial",
    descripcion: "Para locales, consorcios y comercios.",
    medida: "5 L",
    precio: 14900,
    emoji: "🛢️",
  },
  {
    id: 25,
    nombre: "Desengrasante concentrado",
    categoria: "industrial",
    descripcion: "Dilución 1:10, alto poder de limpieza.",
    medida: "5 L",
    precio: 18500,
    precioAnterior: 22000,
    emoji: "⚙️",
    etiqueta: "Oferta",
    tipoEtiqueta: "oferta",
  },
  {
    id: 26,
    nombre: "Lavandina concentrada",
    categoria: "industrial",
    descripcion: "Desinfección de superficies y sanitarios.",
    medida: "5 L",
    precio: 6400,
    emoji: "🧪",
  },
  {
    id: 27,
    nombre: "Trapeador industrial",
    categoria: "industrial",
    descripcion: "Gramaje alto para uso intensivo.",
    medida: "60 cm",
    precio: 12800,
    emoji: "🧹",
  },
];

/* ---------- Utilidades ---------- */
const formatoPrecio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function linkWhatsApp(mensaje) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

function mensajeProducto(producto) {
  return `¡Hola ${CONFIG.nombre}! Quiero consultar por: ${producto.nombre} (${producto.medida}). ¿Me pasás precio y disponibilidad?`;
}

/* ---------- Catálogo ---------- */
const grid = $("#products-grid");
const contador = $("#products-count");
const vacio = $("#catalog-empty");
const buscador = $("#product-search");
const chips = $$(".chip[data-filter]");
const tarjetasCategoria = $$("[data-category-link]");

let filtroActivo = "todos";
let terminoBusqueda = "";

function crearTarjeta(producto) {
  const etiqueta = producto.etiqueta
    ? `<span class="badge ${producto.tipoEtiqueta === "oferta" ? "badge--sale" : "badge--new"}">${producto.etiqueta}</span>`
    : "";

  const precioAnterior = producto.precioAnterior
    ? `<span class="product__old">${formatoPrecio.format(producto.precioAnterior)}</span>`
    : "";

  return `
    <article class="product">
      <div class="product__media product__media--${producto.categoria}">
        ${etiqueta}
        <span class="product__emoji" role="img" aria-label="${CATEGORIAS[producto.categoria]}">${producto.emoji}</span>
      </div>
      <div class="product__body">
        <span class="product__cat">${CATEGORIAS[producto.categoria]}</span>
        <h3 class="product__name">${producto.nombre}</h3>
        <p class="product__desc">${producto.descripcion}</p>
        <div class="product__foot">
          <p class="product__price">
            <span class="visually-hidden">Precio: </span>${formatoPrecio.format(producto.precio)}${precioAnterior}
            <small>${producto.medida}</small>
          </p>
          <a class="product__cta" href="${linkWhatsApp(mensajeProducto(producto))}" target="_blank" rel="noopener" aria-label="Consultar por ${producto.nombre} por WhatsApp" title="Consultar por WhatsApp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.19-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.37-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.24-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z"/></svg>
          </a>
        </div>
      </div>
    </article>`;
}

function renderCatalogo() {
  const termino = terminoBusqueda.trim().toLowerCase();

  const visibles = PRODUCTOS.filter((producto) => {
    const coincideCategoria =
      filtroActivo === "todos" || producto.categoria === filtroActivo;
    const texto = `${producto.nombre} ${producto.descripcion} ${CATEGORIAS[producto.categoria]}`.toLowerCase();
    const coincideBusqueda = !termino || texto.includes(termino);
    return coincideCategoria && coincideBusqueda;
  });

  grid.innerHTML = visibles.map(crearTarjeta).join("");
  contador.textContent = `${visibles.length} ${
    visibles.length === 1 ? "producto" : "productos"
  }`;
  vacio.classList.toggle("is-visible", visibles.length === 0);
}

function actualizarChips() {
  chips.forEach((chip) => {
    chip.setAttribute("aria-pressed", String(chip.dataset.filter === filtroActivo));
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filtroActivo = chip.dataset.filter;
    actualizarChips();
    renderCatalogo();
  });
});

buscador.addEventListener("input", (event) => {
  terminoBusqueda = event.target.value;
  renderCatalogo();
});

$("#reset-filters").addEventListener("click", () => {
  filtroActivo = "todos";
  terminoBusqueda = "";
  buscador.value = "";
  actualizarChips();
  renderCatalogo();
});

tarjetasCategoria.forEach((enlace) => {
  enlace.addEventListener("click", () => {
    filtroActivo = enlace.dataset.categoryLink;
    terminoBusqueda = "";
    buscador.value = "";
    actualizarChips();
    renderCatalogo();
  });
});

/* ---------- Conteos de categorías ---------- */
$$("[data-category-count]").forEach((el) => {
  const total = PRODUCTOS.filter(
    (producto) => producto.categoria === el.dataset.categoryCount
  ).length;
  el.textContent = `${total} productos`;
});

/* ---------- Datos de contacto en la página ---------- */
$$("[data-wa-link]").forEach((el) => {
  const mensaje = el.dataset.waMessage || `¡Hola ${CONFIG.nombre}! Quiero hacer una consulta.`;
  el.href = linkWhatsApp(mensaje);
});

$$("[data-phone-text]").forEach((el) => {
  el.textContent = CONFIG.telefonoVisible;
});

$$("[data-phone-link]").forEach((el) => {
  el.href = `tel:+${CONFIG.whatsapp}`;
});

$$("[data-address]").forEach((el) => {
  el.textContent = `${CONFIG.direccion}, ${CONFIG.localidad}`;
});

$$("[data-email-text]").forEach((el) => {
  el.textContent = CONFIG.email;
});

$$("[data-email-link]").forEach((el) => {
  el.href = `mailto:${CONFIG.email}`;
});

$$("[data-map-link]").forEach((el) => {
  el.href = CONFIG.mapa;
});

$$("[data-instagram]").forEach((el) => {
  el.href = CONFIG.instagram;
});

$$("[data-facebook]").forEach((el) => {
  el.href = CONFIG.facebook;
});

const listaHorarios = $("#horarios-lista");
if (listaHorarios) {
  listaHorarios.innerHTML = CONFIG.horarios
    .map(
      ([dia, hora]) =>
        `<li><span>${dia}</span><strong>${hora}</strong></li>`
    )
    .join("");
}

/* ---------- Encabezado ---------- */
const header = $(".site-header");
const menuToggle = $(".menu-toggle");
const mobileMenu = $("#mobile-menu");

function cerrarMenu() {
  menuToggle.classList.remove("is-open");
  mobileMenu.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

menuToggle.addEventListener("click", () => {
  const abierto = mobileMenu.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", abierto);
  menuToggle.setAttribute("aria-expanded", String(abierto));
  document.body.style.overflow = abierto ? "hidden" : "";
});

$$("a", mobileMenu).forEach((enlace) => enlace.addEventListener("click", cerrarMenu));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
    cerrarMenu();
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
});

/* ---------- Navegación activa ---------- */
const secciones = $$("main section[id]");
const enlacesNav = $$(".nav__link");

if ("IntersectionObserver" in window && secciones.length) {
  const observadorNav = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        enlacesNav.forEach((enlace) => {
          enlace.classList.toggle(
            "is-active",
            enlace.getAttribute("href") === `#${entrada.target.id}`
          );
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  secciones.forEach((seccion) => observadorNav.observe(seccion));
}

/* ---------- Animaciones de aparición ---------- */
const elementosReveal = $$(".reveal");

if ("IntersectionObserver" in window) {
  const observadorReveal = new IntersectionObserver(
    (entradas, observador) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  elementosReveal.forEach((elemento) => observadorReveal.observe(elemento));
} else {
  elementosReveal.forEach((elemento) => elemento.classList.add("is-visible"));
}

/* ---------- Formulario de contacto ---------- */
const form = $("#contact-form");
const formExito = $("#form-success");

function marcarError(campo, mensaje) {
  const contenedor = campo.closest(".field");
  const error = contenedor.querySelector(".field__error");
  campo.setAttribute("aria-invalid", "true");
  if (error) error.textContent = mensaje;
}

function limpiarError(campo) {
  const contenedor = campo.closest(".field");
  const error = contenedor.querySelector(".field__error");
  campo.removeAttribute("aria-invalid");
  if (error) error.textContent = "";
}

$$("input, textarea", form).forEach((campo) => {
  campo.addEventListener("input", () => limpiarError(campo));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombre = $("#nombre");
  const telefono = $("#telefono");
  const mensaje = $("#mensaje");
  let valido = true;

  if (nombre.value.trim().length < 2) {
    marcarError(nombre, "Contanos tu nombre (mínimo 2 letras).");
    valido = false;
  }

  if (!/^[0-9+\s()-]{6,}$/.test(telefono.value.trim())) {
    marcarError(telefono, "Ingresá un teléfono válido, con código de área.");
    valido = false;
  }

  if (mensaje.value.trim().length < 5) {
    marcarError(mensaje, "Escribí qué necesitás (mínimo 5 caracteres).");
    valido = false;
  }

  if (!valido) {
    formExito.classList.remove("is-visible");
    const primeroConError = form.querySelector('[aria-invalid="true"]');
    if (primeroConError) primeroConError.focus();
    return;
  }

  const texto = `¡Hola ${CONFIG.nombre}! Soy ${nombre.value.trim()}.\nTeléfono: ${telefono.value.trim()}\nConsulta: ${mensaje.value.trim()}`;

  $$("input, textarea", form).forEach(limpiarError);
  formExito.classList.add("is-visible");
  window.open(linkWhatsApp(texto), "_blank", "noopener");
  form.reset();
});

/* ---------- Año del pie ---------- */
$("#year").textContent = new Date().getFullYear();

/* ---------- Inicio ---------- */
actualizarChips();
renderCatalogo();
