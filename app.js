
/* =========================================
   HUELLA FELIZ - FUNCIONES DE LA TIENDA

   Aquí puedes:
   1. Añadir productos.
   2. Cambiar precios.
   3. Cambiar imágenes.
   4. Añadir enlaces de afiliado.
========================================= */


/* =========================================
   1. CONFIGURACIÓN

   IMPORTANTE:
   Deja estos datos vacíos hasta tener
   tu número y correo reales.
========================================= */

const WHATSAPP_PHONE = "";
const CONTACT_EMAIL = "";


/* =========================================
   2. CATEGORÍAS
========================================= */

const categories = [
  {
    id: "juguetes",
    es: "Juguetes",
    en: "Toys"
  },
  {
    id: "camas",
    es: "Camas y descanso",
    en: "Beds and comfort"
  },
  {
    id: "alimentacion",
    es: "Alimentación",
    en: "Feeding"
  },
  {
    id: "accesorios",
    es: "Accesorios y cuidado",
    en: "Accessories and care"
  }
];


/* =========================================
   3. PRODUCTOS

   Productos proporcionados por el usuario.
   Los precios son precios de cupón indicados
   por el usuario y pueden cambiar en Temu.
========================================= */

const products = [

  {
    id: 1,
    name: "Arnés antitirones ajustable para perro",
    nameEn: "Adjustable anti-pull dog harness",

    description:
      "El anuncio indica un conjunto con arnés, collar, correa, cinturón de seguridad retráctil y correa de almacenamiento. Se describe como reflectante, ajustable y transpirable, con asa.",
    descriptionEn:
      "The listing describes a set with a harness, collar, leash, retractable seat belt and storage leash. It is described as reflective, adjustable and breathable, with a handle.",

    price: 15.05,
    category: "accesorios",

    image: "assets/arnes-perros.jpg",
    imageAlt: "Arnés ajustable para perro",

    affiliateLink: "https://temu.to/k/pgp1if63a4z",
    example: false
  },

  {
    id: 2,
    name: "Casa acogedora tipo cueva para mascotas",
    nameEn: "Cozy enclosed pet cave",

    description:
      "Cama tipo cueva o iglú 2 en 1, plegable, con cortina antiviento y cojín extraíble y lavable. El anuncio la describe como una opción cálida para gatos y perros.",
    descriptionEn:
      "A foldable 2-in-1 cave or igloo bed with a windproof curtain and removable, washable cushion. The listing describes it as a warm option for cats and dogs.",

    price: 17.61,
    category: "camas",

    image: "assets/casa-acogedora-mascotas.jpg",
    imageAlt: "Casa cueva acogedora para mascotas",

    affiliateLink: "https://temu.to/k/pohm3fo8ssc",
    example: false
  },

  {
    id: 3,
    name: "Cama de felpa con forma de patita de oso",
    nameEn: "Plush bear-paw-shaped pet bed",

    description:
      "Cama redonda tipo dona con forma de patita de oso, descrita en el anuncio como suave, cálida y cómoda para perros y gatos.",
    descriptionEn:
      "A round, donut-style bed shaped like a bear paw, described in the listing as soft, warm and comfortable for dogs and cats.",

    price: 5.75,
    category: "camas",

    image: "assets/cama-patita-mascotas.jpg",
    imageAlt: "Cama de felpa para mascotas con forma de patita",

    affiliateLink: "https://temu.to/k/pwyffbjq5ds",
    example: false
  }

];


/* =========================================
   4. TEXTOS DE LOS DOS IDIOMAS
========================================= */

const translations = {

  es: {
    navHome: "Inicio",
    navProducts: "Productos",
    navAbout: "Nosotros",
    navContact: "Contacto",

    heroEyebrow: "PARA LOS QUE TIENEN PATITAS",
    heroTitle: "Todo lo que sus patitas necesitan.",
    heroDescription:
      "Descubre productos para consentir a tus mejores amigos.",
    heroButton: "Ver productos",

    productsEyebrow: "NUESTRO CATÁLOGO",
    productsTitle: "Encuentra sus favoritos",
    productsDescription:
      "Explora nuestros productos para perros y gatos.",

    searchLabel: "Buscar productos",
    searchPlaceholder: "Escribe un producto...",
    categoryLabel: "Categoría",
    allCategories: "Todas las categorías",
    sortLabel: "Ordenar por",
    sortDefault: "Orden original",
    sortPriceAsc: "Precio: menor a mayor",
    sortPriceDesc: "Precio: mayor a menor",
    sortName: "Nombre",

    emptyMessage:
      "No encontramos productos con esos criterios.",

    exampleNotice:
      "Los precios mostrados son los precios de cupón que se proporcionaron y pueden cambiar en Temu. Consulta el precio y las condiciones vigentes en la tienda antes de comprar.",

    exampleTag: "EJEMPLO",
    pendingLink: "Enlace pendiente",
    buyButton: "Ver tienda externa",
    whatsappProduct: "Consultar por WhatsApp",
    exampleWarning:
      "Producto ficticio. No disponible para compra.",

    aboutEyebrow: "NUESTRA FILOSOFÍA",
    aboutTitle: "Su felicidad también es la nuestra.",
    aboutDescription:
      "En Huella Feliz creemos que nuestras mascotas merecen cariño, atención y productos que acompañen sus momentos especiales.",

    contactEyebrow: "ESTAMOS PARA AYUDARTE",
    contactTitle: "Contacta con Huella Feliz",
    contactDescription:
      "¿Tienes alguna pregunta? Nos encantará ayudarte.",

    nameLabel: "Tu nombre",
    emailLabel: "Tu correo electrónico",
    messageLabel: "Tu mensaje",
    sendMessage: "Preparar correo",

    contactNote:
      "Este formulario prepara un correo en tu aplicación de correo. No envía ni almacena mensajes en un servidor.",

    whatsappTitle: "¿Prefieres WhatsApp?",
    whatsappDescription:
      "Puedes preparar una consulta para enviarla por WhatsApp.",
    whatsappPending: "WhatsApp pendiente de configurar",

    missingEmail:
      "El correo de contacto todavía no está configurado.",

    missingWhatsApp:
      "WhatsApp todavía no está configurado.",

    emailReady:
      "Vamos a abrir tu aplicación de correo para preparar el mensaje.",

    affiliateTitle: "Divulgación de afiliados",

    affiliateDescription:
      "Algunos enlaces pueden ser enlaces de afiliado. Si realizas una compra a través de ellos, podríamos recibir una comisión sin costo adicional para ti.",

    footerSlogan: "Todo lo que sus patitas necesitan.",
    rights: "Todos los derechos reservados.",

    results: "productos encontrados",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",

    invalidLink:
      "Enlace no disponible. Consulta la tienda externa cuando esté configurado."
  },


  en: {
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About us",
    navContact: "Contact",

    heroEyebrow: "FOR OUR FOUR-LEGGED FRIENDS",
    heroTitle: "Everything their little paws need.",
    heroDescription:
      "Discover products to spoil your best friends.",
    heroButton: "View products",

    productsEyebrow: "OUR CATALOG",
    productsTitle: "Find their favorites",
    productsDescription:
      "Explore our products for dogs and cats.",

    searchLabel: "Search products",
    searchPlaceholder: "Type a product...",
    categoryLabel: "Category",
    allCategories: "All categories",
    sortLabel: "Sort by",
    sortDefault: "Original order",
    sortPriceAsc: "Price: low to high",
    sortPriceDesc: "Price: high to low",
    sortName: "Name",

    emptyMessage:
      "We couldn't find products matching your search.",

    exampleNotice:
      "The displayed prices are the coupon prices provided and may change on Temu. Check the current price and terms in the store before purchasing.",

    exampleTag: "EXAMPLE",
    pendingLink: "Link pending",
    buyButton: "Visit external store",
    whatsappProduct: "Ask on WhatsApp",
    exampleWarning:
      "Fictional product. Not available for purchase.",

    aboutEyebrow: "OUR PHILOSOPHY",
    aboutTitle: "Their happiness is ours too.",
    aboutDescription:
      "At Huella Feliz, we believe our pets deserve love, attention and products that accompany their special moments.",

    contactEyebrow: "WE ARE HERE TO HELP",
    contactTitle: "Contact Huella Feliz",
    contactDescription:
      "Have a question? We would love to help.",

    nameLabel: "Your name",
    emailLabel: "Your email",
    messageLabel: "Your message",
    sendMessage: "Prepare email",

    contactNote:
      "This form prepares an email in your email application. It does not send or store messages on a server.",

    whatsappTitle: "Prefer WhatsApp?",
    whatsappDescription:
      "Prepare a question to send through WhatsApp.",
    whatsappPending: "WhatsApp not configured",

    missingEmail:
      "The contact email has not been configured yet.",

    missingWhatsApp:
      "WhatsApp has not been configured yet.",

    emailReady:
      "Your email application will open to prepare your message.",

    affiliateTitle: "Affiliate disclosure",

    affiliateDescription:
      "Some links may be affiliate links. If you make a qualifying purchase through them, we may receive a commission at no additional cost to you.",

    footerSlogan: "Everything their little paws need.",
    rights: "All rights reserved.",

    results: "products found",
    menuOpen: "Open menu",
    menuClose: "Close menu",

    invalidLink:
      "Link unavailable. Please check back when the external store is configured."
  }

};


/* =========================================
   5. ELEMENTOS DE LA PÁGINA
========================================= */

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsCount = document.getElementById("resultsCount");
const emptyMessage = document.getElementById("emptyMessage");

const languageSelect = document.getElementById("languageSelect");

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

const contactWhatsApp = document.getElementById("contactWhatsApp");

let currentLanguage = "es";


/* =========================================
   6. TRADUCIR LA PÁGINA
========================================= */

function translatePage() {

  const text = translations[currentLanguage];

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (text[key] !== undefined) {
      element.textContent = text[key];
    }

  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

    const key = element.dataset.i18nPlaceholder;

    if (text[key] !== undefined) {
      element.placeholder = text[key];
    }

  });

  const menuIsOpen = mainNav.classList.contains("is-open");

  menuToggle.textContent = menuIsOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-label",
    menuIsOpen ? text.menuClose : text.menuOpen
  );

  renderCategories();
  renderProducts();

}


/* =========================================
   7. CATEGORÍAS DEL FILTRO
========================================= */

function renderCategories() {

  const text = translations[currentLanguage];

  categoryFilter.replaceChildren();

  const allOption = document.createElement("option");

  allOption.value = "all";
  allOption.textContent = text.allCategories;

  categoryFilter.appendChild(allOption);

  categories.forEach(category => {

    const option = document.createElement("option");

    option.value = category.id;

    option.textContent =
      currentLanguage === "es" ? category.es : category.en;

    categoryFilter.appendChild(option);

  });

}


/* =========================================
   8. FORMATEAR PRECIOS
========================================= */

function formatPrice(price) {

  return new Intl.NumberFormat(
    currentLanguage === "es" ? "es-US" : "en-US",
    {
      style: "currency",
      currency: "USD"
    }
  ).format(price);

}


/* =========================================
   9. VALIDAR ENLACES DE AFILIADO
========================================= */

function getValidAffiliateLink(link) {

  if (typeof link !== "string" || !link.trim()) {
    return null;
  }

  try {

    const url = new URL(link);

    if (url.protocol !== "https:" && url.protocol !== "http:") {
      return null;
    }

    return url.href;

  } catch {

    return null;

  }

}


/* =========================================
   10. CREAR TARJETAS DE PRODUCTOS

   IMPORTANTE:
   Utilizamos textContent para los textos
   de productos y evitamos insertar HTML
   procedente de los datos.
========================================= */

function createProductCard(product) {

  const text = translations[currentLanguage];

  const category = categories.find(
    item => item.id === product.category
  );

  const card = document.createElement("article");
  card.className = "product-card";

  /* IMAGEN */

  const imageContainer = document.createElement("div");
  imageContainer.className = "product-image";

  const image = document.createElement("img");

  image.src = product.image;
  image.alt = product.imageAlt;
  image.loading = "lazy";

  const fallback = document.createElement("div");

  fallback.className = "image-fallback";
  fallback.hidden = true;

  const fallbackIcon = document.createElement("span");
  fallbackIcon.textContent = "🐾";

  const fallbackText = document.createElement("strong");
  fallbackText.textContent =
    currentLanguage === "es"
      ? "Imagen pendiente"
      : "Image pending";

  fallback.append(fallbackIcon, fallbackText);

  image.addEventListener("error", () => {

    image.hidden = true;
    fallback.hidden = false;

  });

  imageContainer.append(image, fallback);

  /* ETIQUETA DE EJEMPLO */

  if (product.example) {

    const tag = document.createElement("span");

    tag.className = "example-tag";
    tag.textContent = text.exampleTag;

    imageContainer.appendChild(tag);

  }

  /* INFORMACIÓN */

  const info = document.createElement("div");
  info.className = "product-info";

  const categoryName = document.createElement("span");
  categoryName.className = "product-category";

  categoryName.textContent = category
    ? (currentLanguage === "es" ? category.es : category.en)
    : "";

  const title = document.createElement("h3");

  title.textContent =
    currentLanguage === "es" ? product.name : product.nameEn;

  const description = document.createElement("p");

  description.className = "product-description";

  description.textContent =
    currentLanguage === "es"
      ? product.description
      : product.descriptionEn;

  const price = document.createElement("p");

  price.className = "product-price";
  price.textContent = formatPrice(product.price);

  const disclosure = document.createElement("p");

  disclosure.className = "product-disclosure";

  disclosure.textContent = product.example
    ? text.exampleWarning
    : text.affiliateTitle;

  /* BOTONES */

  const actions = document.createElement("div");
  actions.className = "product-actions";

  const affiliateLink = getValidAffiliateLink(
    product.affiliateLink
  );

  const buyButton = document.createElement("a");

  buyButton.className = "button button-primary";

  if (affiliateLink && !product.example) {

    buyButton.href = affiliateLink;
    buyButton.target = "_blank";
    buyButton.rel = "sponsored noopener noreferrer";

    buyButton.textContent = text.buyButton;

  } else {

    buyButton.removeAttribute("href");
    buyButton.setAttribute("aria-disabled", "true");
    buyButton.classList.add("is-disabled");

    buyButton.textContent = text.pendingLink;

    buyButton.addEventListener("click", event => {
      event.preventDefault();
    });

    buyButton.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
      }
    });

    buyButton.tabIndex = -1;

  }

  const whatsappButton = document.createElement("button");

  whatsappButton.type = "button";
  whatsappButton.className = "button button-whatsapp";
  whatsappButton.textContent = text.whatsappProduct;

  whatsappButton.addEventListener("click", () => {

    const message =
      currentLanguage === "es"
        ? `Hola, quisiera información sobre ${product.name}.`
        : `Hello, I would like information about ${product.name}.`;

    openWhatsApp(message);

  });

  actions.append(buyButton, whatsappButton);

  info.append(
    categoryName,
    title,
    description,
    price,
    disclosure,
    actions
  );

  card.append(imageContainer, info);

  return card;

}


/* =========================================
   11. BUSCAR, FILTRAR Y ORDENAR
========================================= */

function renderProducts() {

  const text = translations[currentLanguage];

  const searchTerm = searchInput.value
    .trim()
    .toLocaleLowerCase();

  const selectedCategory = categoryFilter.value;
  const selectedSort = sortFilter.value;

  let filteredProducts = products.filter(product => {

    const productName =
      currentLanguage === "es" ? product.name : product.nameEn;

    const productDescription =
      currentLanguage === "es"
        ? product.description
        : product.descriptionEn;

    const matchesSearch = (
      productName + " " + productDescription
    ).toLocaleLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  /* ORDENAR */

  if (selectedSort === "price-asc") {

    filteredProducts.sort((a, b) => a.price - b.price);

  } else if (selectedSort === "price-desc") {

    filteredProducts.sort((a, b) => b.price - a.price);

  } else if (selectedSort === "name-asc") {

    filteredProducts.sort((a, b) => {

      const nameA = currentLanguage === "es" ? a.name : a.nameEn;
      const nameB = currentLanguage === "es" ? b.name : b.nameEn;

      return nameA.localeCompare(nameB, currentLanguage);

    });

  }

  productsGrid.replaceChildren();

  filteredProducts.forEach(product => {

    productsGrid.appendChild(createProductCard(product));

  });

  resultsCount.textContent =
    `${filteredProducts.length} ${text.results}`;

  emptyMessage.hidden = filteredProducts.length !== 0;

}


/* =========================================
   12. WHATSAPP
========================================= */

function openWhatsApp(message) {

  const phone = WHATSAPP_PHONE.replace(/\D/g, "");

  if (!phone) {

    alert(translations[currentLanguage].missingWhatsApp);

    return;

  }

  const url =
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");

}


/* =========================================
   13. FORMULARIO DE CONTACTO

   Prepara un correo con mailto.
   No envía información a un servidor.
========================================= */

contactForm.addEventListener("submit", event => {

  event.preventDefault();

  if (!CONTACT_EMAIL.trim()) {

    contactStatus.textContent =
      translations[currentLanguage].missingEmail;

    return;

  }

  const formData = new FormData(contactForm);

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  const subject = encodeURIComponent(
    `Consulta de Huella Feliz - ${name}`
  );

  const body = encodeURIComponent(
    `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`
  );

  contactStatus.textContent =
    translations[currentLanguage].emailReady;

  window.location.href =
    `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

});


/* =========================================
   14. BOTÓN GENERAL DE WHATSAPP
========================================= */

contactWhatsApp.disabled = !WHATSAPP_PHONE.trim();

contactWhatsApp.addEventListener("click", () => {

  const message =
    currentLanguage === "es"
      ? "Hola, quisiera información sobre Huella Feliz."
      : "Hello, I would like information about Huella Feliz.";

  openWhatsApp(message);

});


/* =========================================
   15. MENÚ PARA TELÉFONOS
========================================= */

mainNav.id = "mainNav";

menuToggle.addEventListener("click", () => {

  const isOpen = mainNav.classList.toggle("is-open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-label",
    translations[currentLanguage][isOpen ? "menuClose" : "menuOpen"]
  );

});

mainNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("is-open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";

    menuToggle.setAttribute(
      "aria-label",
      translations[currentLanguage].menuOpen
    );

  });

});


/* =========================================
   16. EVENTOS DE LOS FILTROS
========================================= */

searchInput.addEventListener("input", renderProducts);

categoryFilter.addEventListener("change", renderProducts);

sortFilter.addEventListener("change", renderProducts);

languageSelect.addEventListener("change", () => {

  currentLanguage = languageSelect.value;

  translatePage();

});


/* =========================================
   17. AÑO AUTOMÁTICO
========================================= */

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


/* =========================================
   18. INICIAR LA TIENDA
========================================= */

translatePage();

console.log("Huella Feliz: tienda iniciada correctamente.");
