const siteData = {
  brand: "Panic Panties",
  email: "info.panicpanties@gmail.com",
  shipping: "Envios a toda Argentina",
  microcopy: ["Siempre lista", "Por si acaso", "Un basico que no falla", "Tranquilidad en tu cartera"],
  nav: [
    { id: "home", label: "Inicio", href: "index.html" },
    { id: "productos", label: "Productos", href: "productos.html" },
    { id: "colecciones", label: "Colecciones", href: "colecciones.html" },
    { id: "colaboradoras", label: "Colaboradoras", href: "colaboradoras.html" },
    { id: "contacto", label: "Contacto", href: "contacto.html" },
  ],
  trust: [
    {
      title: "Envios a todo el pais",
      copy: "Una marca preparada para acompanarte en cualquier punto de Argentina.",
      icon: "assets/icons/delivery.svg",
    },
    {
      title: "Atencion personalizada",
      copy: "Te guiamos para elegir el modelo, pack o linea que mejor vaya con vos.",
      icon: "assets/icons/heart.svg",
    },
    {
      title: "Practicidad real",
      copy: "Pensadas para estar cerca cuando la rutina cambia sin avisar.",
      icon: "assets/icons/bag.svg",
    },
    {
      title: "Comodidad y calidad",
      copy: "Texturas suaves, calces limpios y una experiencia femenina y cuidada.",
      icon: "assets/icons/check.svg",
    },
  ],
  steps: [
    {
      step: "Paso 01",
      title: "Elegis tu modelo o pack",
      copy: "Seleccionas la linea y la silueta que mejor acompana tu dia a dia.",
      icon: "assets/icons/layers.svg",
    },
    {
      step: "Paso 02",
      title: "Lo llevas con vos",
      copy: "Lo guardas en tu cartera, bolso, mochila, valija o auto sin ocupar de mas.",
      icon: "assets/icons/bag.svg",
    },
    {
      step: "Paso 03",
      title: "Lo usas cuando lo necesitas",
      copy: "Una solucion simple y discreta para esos cambios inesperados de rutina.",
      icon: "assets/icons/spark.svg",
    },
    {
      step: "Paso 04",
      title: "Seguis tu dia con tranquilidad",
      copy: "Volves a enfocarte en vos con comodidad, seguridad y calma.",
      icon: "assets/icons/check.svg",
    },
  ],
  collections: [
    {
      id: "laser-cut",
      name: "Laser Cut",
      image: "assets/img/catalog/page-02.jpg",
      mood: "Perfil limpio y microfibra liviana para una presencia pulida y discreta.",
      description:
        "Una linea minimal y precisa para quienes priorizan un calce invisible, liviano y prolijo durante todo el dia.",
      bullets: [
        "Microfibra liviana y terminacion limpia",
        "Ideal para prendas ajustadas o looks pulidos",
        "Modelos disponibles: Colaless y Vedetina",
      ],
      models: ["Colaless", "Vedetina"],
    },
    {
      id: "tercera-piel",
      name: "Tercera Piel",
      image: "assets/img/catalog/page-05.jpg",
      mood: "Seda con lycra, sin hilos y con una sensacion suave, flexible y casi imperceptible.",
      description:
        "La linea mas amplia de Panic Panties, pensada para acompanarte con delicadeza en diferentes prendas, ritmos y preferencias.",
      bullets: [
        "Tacto suave y flexible para uso prolongado",
        "Sensacion segunda piel, ligera y funcional",
        "Modelos disponibles: Colaless, Vedetina, Culotte, Tiro alto y Tiro corto",
      ],
      models: ["Colaless", "Vedetina", "Culotte", "Tiro alto", "Tiro corto"],
    },
    {
      id: "heat-fusion",
      name: "Heat Fusion",
      image: "assets/img/catalog/page-11.jpg",
      mood: "Microfibra fusionada con calor para un ajuste seguro y una silueta limpia.",
      description:
        "Una linea moderna con estructura comoda en pierna y cintura, pensada para quienes buscan estabilidad y practicidad real.",
      bullets: [
        "Elastico fusionado en cintura y pierna",
        "Ajuste estable con presencia femenina y actual",
        "Modelos disponibles: Colaless y Vedetina",
      ],
      models: ["Colaless", "Vedetina"],
    },
  ],
  products: [
    {
      id: "laser-colaless",
      name: "Colaless",
      collectionId: "laser-cut",
      collection: "Laser Cut",
      image: "assets/img/catalog/page-03.jpg",
      description: "Minimal, liviana y pensada para un calce limpio con perfil casi invisible.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: true,
    },
    {
      id: "laser-vedetina",
      name: "Vedetina",
      collectionId: "laser-cut",
      collection: "Laser Cut",
      image: "assets/img/catalog/page-04.jpg",
      description: "Una silueta equilibrada para sumar suavidad y seguridad todos los dias.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: false,
    },
    {
      id: "tp-colaless",
      name: "Colaless",
      collectionId: "tercera-piel",
      collection: "Tercera Piel",
      image: "assets/img/catalog/page-06.jpg",
      description: "Ligera, flexible y delicada para acompanarte con discrecion en movimiento.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: true,
    },
    {
      id: "tp-vedetina",
      name: "Vedetina",
      collectionId: "tercera-piel",
      collection: "Tercera Piel",
      image: "assets/img/catalog/page-07.jpg",
      description: "Suavidad practica con una silueta comoda para una rutina real.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: false,
    },
    {
      id: "tp-culotte",
      name: "Culotte",
      collectionId: "tercera-piel",
      collection: "Tercera Piel",
      image: "assets/img/catalog/page-08.jpg",
      description: "Mas cobertura y un tacto suave para sentirte comoda durante jornadas largas.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: true,
    },
    {
      id: "tp-tiro-alto",
      name: "Tiro alto",
      collectionId: "tercera-piel",
      collection: "Tercera Piel",
      image: "assets/img/catalog/page-09.jpg",
      description: "Contencion suave y cintura alta con una terminacion limpia y femenina.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: false,
    },
    {
      id: "tp-tiro-corto",
      name: "Tiro corto",
      collectionId: "tercera-piel",
      collection: "Tercera Piel",
      image: "assets/img/catalog/page-10.jpg",
      description: "Perfil bajo, suave y funcional para usar con tranquilidad todos los dias.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: false,
    },
    {
      id: "hf-colaless",
      name: "Colaless",
      collectionId: "heat-fusion",
      collection: "Heat Fusion",
      image: "assets/img/catalog/page-12.jpg",
      description: "Terminacion limpia y un ajuste firme para acompanarte con seguridad.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: false,
    },
    {
      id: "hf-vedetina",
      name: "Vedetina",
      collectionId: "heat-fusion",
      collection: "Heat Fusion",
      image: "assets/img/catalog/page-13.jpg",
      description: "Comoda, estable y delicada para sostener un dia largo con naturalidad.",
      pack: "Pack x3",
      sizes: "S al XL",
      featured: true,
    },
  ],
  collaborators: [
    {
      name: "Julieta Lencerias",
      handle: "@julietalencerias",
      link: "https://www.instagram.com/julietalencerias?igsh=aWVhZnBmM2t5amgz",
      note: "Cuenta amiga",
    },
    {
      name: "Jimena Viva",
      handle: "@jimena_viva",
      link: "https://www.instagram.com/jimena_viva?igsh=d3kydHZjdTZqc201",
      note: "Colaboradora",
    },
    {
      name: "Monimar Express",
      handle: "@monimar.express",
      link: "https://www.instagram.com/monimar.express?igsh=MWZnMTVnYndqYWg3ag==",
      note: "Punto de contacto",
    },
    {
      name: "Casa Ario Oficial",
      handle: "@casaarioficial",
      link: "https://www.instagram.com/casaarioficial?igsh=djdta3ppeTMzZmdy",
      note: "Cuenta amiga",
    },
    {
      name: "Lenceria Julieta Misiones",
      handle: "@lenceriajulieta.misionesok",
      link: "https://www.instagram.com/lenceriajulieta.misionesok?igsh=MWZtMWsxaWxjOGN0ag==",
      note: "Punto de venta",
    },
  ],
};

const pageId = document.body.dataset.page || "home";

const mailtoForProduct = (product) =>
  `mailto:${siteData.email}?subject=${encodeURIComponent(
    `Consulta Panic Panties - ${product.name} ${product.collection}`
  )}`;

const productCard = (product) => `
  <article class="product-card" data-reveal>
    <figure class="product-media">
      <span class="product-status">${product.featured ? "Mas elegido" : product.collection}</span>
      <img src="${product.image}" alt="${product.name} ${product.collection} de Panic Panties" loading="lazy" />
    </figure>
    <div class="product-content">
      <div class="pill-row">
        <span class="pill">${product.collection}</span>
        <span class="pill">${product.pack}</span>
      </div>
      <h3 data-fit-text>${product.name}</h3>
      <p>${product.description}</p>
      <div class="product-meta">
        <span class="meta-pill">Talles ${product.sizes}</span>
        <span class="meta-pill">Lista para llevar</span>
      </div>
      <a class="inline-link" href="${mailtoForProduct(product)}">Consultar</a>
    </div>
  </article>
`;

const collectionCard = (collection) => {
  const count = siteData.products.filter((product) => product.collectionId === collection.id).length;

  return `
    <article class="collection-card" data-reveal>
      <figure class="collection-media">
        <img src="${collection.image}" alt="Linea ${collection.name} de Panic Panties" loading="lazy" />
      </figure>
      <div class="collection-copy">
        <span class="eyebrow">Linea</span>
        <h3 data-fit-text>${collection.name}</h3>
        <p>${collection.mood}</p>
        <div class="pill-row">
          <span class="pill">${count} modelos</span>
          <span class="pill">Packs x3</span>
        </div>
        <a class="inline-link" href="colecciones.html#${collection.id}">Ver linea</a>
      </div>
    </article>
  `;
};

const collectionFeature = (collection) => {
  const products = siteData.products.filter((product) => product.collectionId === collection.id);

  return `
    <article class="collection-feature" id="${collection.id}" data-reveal>
      <figure class="collection-media">
        <img src="${collection.image}" alt="Presentacion de ${collection.name}" loading="lazy" />
      </figure>
      <div class="collection-copy">
        <span class="eyebrow">Coleccion</span>
        <h3 data-fit-text>${collection.name}</h3>
        <p>${collection.description}</p>
        <ul>
          ${collection.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
        </ul>
        <div class="collection-models">
          ${products.map((product) => `<span class="pill">${product.name}</span>`).join("")}
        </div>
        <a class="inline-link" href="productos.html#${collection.id}">Explorar modelos</a>
      </div>
    </article>
  `;
};

const collaboratorCard = (item) => `
  <article class="collab-card" data-reveal>
    <div class="collab-media">
      <div class="collab-placeholder">${item.name.charAt(0)}</div>
    </div>
    <div class="collab-copy">
      <span class="eyebrow">${item.note}</span>
      <h3 data-fit-text>${item.name}</h3>
      <p>${item.handle}</p>
      <a class="inline-link" href="${item.link}" target="_blank" rel="noreferrer">Ver Instagram</a>
    </div>
  </article>
`;

const trustCard = (item) => `
  <article class="trust-card" data-reveal>
    <div class="icon-badge">
      <img src="${item.icon}" alt="" aria-hidden="true" />
    </div>
    <h3 data-fit-text>${item.title}</h3>
    <p>${item.copy}</p>
  </article>
`;

const stepCard = (item) => `
  <article class="step-card" data-reveal>
    <div class="icon-badge">
      <img src="${item.icon}" alt="" aria-hidden="true" />
    </div>
    <strong>${item.step}</strong>
    <h3 data-fit-text>${item.title}</h3>
    <p>${item.copy}</p>
  </article>
`;

const renderHeader = () => {
  const mount = document.querySelector("[data-site-header]");
  if (!mount) return;

  const navLinks = siteData.nav
    .map(
      (item) =>
        `<a href="${item.href}" class="${item.id === pageId ? "is-active" : ""}">${item.label}</a>`
    )
    .join("");

  mount.innerHTML = `
    <header class="site-header">
      <div class="shell">
        <div class="header-bar">
          <a class="brand" href="index.html" aria-label="Ir al inicio de Panic Panties">
            <span class="brand-mark">PP</span>
            <span class="brand-copy">
              <small>Siempre lista</small>
              <span>${siteData.brand}</span>
            </span>
          </a>

          <nav class="site-nav" aria-label="Navegacion principal">
            ${navLinks}
          </nav>

          <div class="nav-actions">
            <a class="button" href="contacto.html">Consultar</a>
            <button class="nav-toggle" type="button" aria-expanded="false" aria-label="Abrir menu" data-nav-toggle>
              <span></span>
            </button>
          </div>
        </div>

        <nav class="mobile-nav" aria-label="Navegacion mobile" data-mobile-nav>
          ${navLinks}
          <a class="button" href="contacto.html">Consultar</a>
        </nav>
      </div>
    </header>
  `;
};

const renderFooter = () => {
  const mount = document.querySelector("[data-site-footer]");
  if (!mount) return;

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="shell footer-grid">
        <div class="footer-column">
          <span class="footer-brand">
            <span class="brand-mark">PP</span>
            <span>${siteData.brand}</span>
          </span>
          <p>Un basico inteligente para acompanarte con tranquilidad, practicidad y seguridad.</p>
        </div>

        <div class="footer-column">
          <span class="footer-title">Navegacion</span>
          <div class="footer-links">
            ${siteData.nav
              .map((item) => `<a href="${item.href}">${item.label}</a>`)
              .join("")}
          </div>
        </div>

        <div class="footer-column">
          <span class="footer-title">Contacto</span>
          <div class="footer-links">
            <a href="mailto:${siteData.email}">${siteData.email}</a>
            <a href="contacto.html">${siteData.shipping}</a>
          </div>
        </div>

        <div class="footer-column">
          <span class="footer-title">Microcopy</span>
          <div class="footer-links">
            ${siteData.microcopy.map((item) => `<span>${item}</span>`).join("")}
          </div>
        </div>
      </div>
    </footer>
  `;
};

const renderHomeProducts = () => {
  const mount = document.querySelector("[data-home-products]");
  if (!mount) return;

  const featured = siteData.products.filter((product) => product.featured).slice(0, 4);
  mount.innerHTML = `<div class="product-grid">${featured.map(productCard).join("")}</div>`;
};

const renderProductCatalog = () => {
  const mount = document.querySelector("[data-product-catalog]");
  if (!mount) return;

  mount.innerHTML = `
    <div class="catalog-shell">
      ${siteData.collections
        .map((collection) => {
          const products = siteData.products.filter((product) => product.collectionId === collection.id);

          return `
            <section class="catalog-group" id="${collection.id}" data-reveal>
              <header>
                <div>
                  <span class="eyebrow">Coleccion</span>
                  <h2 data-fit-text>${collection.name}</h2>
                </div>
                <p>${collection.mood}</p>
              </header>
              <div class="product-grid">
                ${products.map(productCard).join("")}
              </div>
            </section>
          `;
        })
        .join("")}
    </div>
  `;
};

const renderCollectionsPreview = () => {
  const mount = document.querySelector("[data-collections-preview]");
  if (!mount) return;
  mount.innerHTML = `<div class="collection-grid">${siteData.collections.map(collectionCard).join("")}</div>`;
};

const renderCollectionsFull = () => {
  const mount = document.querySelector("[data-collections-full]");
  if (!mount) return;
  mount.innerHTML = siteData.collections.map(collectionFeature).join("");
};

const renderCollaborators = () => {
  const previewMount = document.querySelector("[data-collaborators-preview]");
  const fullMount = document.querySelector("[data-collaborators-full]");

  if (previewMount) {
    previewMount.innerHTML = `<div class="collab-grid">${siteData.collaborators
      .slice(0, 3)
      .map(collaboratorCard)
      .join("")}</div>`;
  }

  if (fullMount) {
    fullMount.innerHTML = `<div class="collab-grid">${siteData.collaborators
      .map(collaboratorCard)
      .join("")}</div>`;
  }
};

const renderSteps = () => {
  const mount = document.querySelector("[data-steps-grid]");
  if (!mount) return;
  mount.innerHTML = `<div class="step-grid">${siteData.steps.map(stepCard).join("")}</div>`;
};

const renderTrust = () => {
  const mount = document.querySelector("[data-trust-grid]");
  if (!mount) return;
  mount.innerHTML = `<div class="trust-grid">${siteData.trust.map(trustCard).join("")}</div>`;
};

const setupHeaderState = () => {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
};

const setupMobileNav = () => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (!toggle || !mobileNav) return;

  const syncNavState = () => {
    if (window.innerWidth > 920) {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  };

  toggle.addEventListener("click", () => {
    const nextState = !document.body.classList.contains("nav-open");
    document.body.classList.toggle("nav-open", nextState);
    toggle.setAttribute("aria-expanded", String(nextState));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  window.addEventListener("resize", syncNavState, { passive: true });
  syncNavState();
};

const debounce = (callback, delay = 120) => {
  let timeoutId;

  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(...args), delay);
  };
};

const fitTargets = () =>
  document.querySelectorAll(
    "[data-fit-text], .hero-copy h1, .page-hero-inner h1, .section-head h2, .catalog-group h2, .cta-panel h2"
  );

const spacingTargets = () =>
  document.querySelectorAll(".section-head, .catalog-group header, .hero-aside-card, .button-row");

const safeCards = () =>
  document.querySelectorAll(
    ".feature-card, .step-card, .trust-card, .product-card, .collection-card, .collab-card, .contact-card"
  );

const resetFittedText = (element) => {
  element.style.fontSize = "";
  element.dataset.baseFontSize = window.getComputedStyle(element).fontSize;
  element.style.fontSize = element.dataset.baseFontSize;
  element.classList.remove("layout-tight");
};

const fitText = (element) => {
  if (!element || !element.clientWidth) return;

  resetFittedText(element);

  let fontSize = Number.parseFloat(window.getComputedStyle(element).fontSize);
  let attempts = 0;

  while (
    attempts < 8 &&
    fontSize > 21 &&
    element.scrollWidth > element.clientWidth + 1
  ) {
    fontSize *= 0.96;
    element.style.fontSize = `${fontSize}px`;
    attempts += 1;
  }

  if (attempts > 0) {
    element.classList.add("layout-tight");
  }
};

const setHeroCollageSafeMode = () => {
  const collage = document.querySelector("[data-hero-collage]");
  if (!collage) return;

  collage.classList.remove("hero-collage--safe");
  const shouldUseSafeMode = window.innerWidth <= 920;
  collage.classList.toggle("hero-collage--safe", shouldUseSafeMode);
};

const setSpacingGuards = () => {
  spacingTargets().forEach((element) => {
    if (!element) return;
    const isTight = element.scrollWidth > element.clientWidth + 2;
    element.classList.toggle("layout-relaxed", isTight);
  });

  safeCards().forEach((card) => {
    if (!card) return;
    const hasOverflow = card.scrollHeight > card.clientHeight + 2;
    card.classList.toggle("layout-safe-card", hasOverflow);
  });
};

const runLayoutAudit = () => {
  setHeroCollageSafeMode();
  fitTargets().forEach((element) => fitText(element));
  setSpacingGuards();
};

const queueLayoutAudit = () => window.requestAnimationFrame(runLayoutAudit);
const debouncedLayoutAudit = debounce(queueLayoutAudit);

const setupRevealObserver = () => {
  const revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -2% 0px",
      }
    );

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 38, 220)}ms`;
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
};

const init = () => {
  renderHeader();
  renderFooter();
  renderHomeProducts();
  renderProductCatalog();
  renderCollectionsPreview();
  renderCollectionsFull();
  renderCollaborators();
  renderSteps();
  renderTrust();
  setupHeaderState();
  setupMobileNav();
  setupRevealObserver();

  window.addEventListener("resize", debouncedLayoutAudit, { passive: true });
  window.addEventListener("orientationchange", queueLayoutAudit);
  window.addEventListener("load", queueLayoutAudit);

  if (document.fonts?.ready) {
    document.fonts.ready.then(queueLayoutAudit).catch(() => {});
  }

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(debouncedLayoutAudit);
    [
      document.querySelector("[data-hero-collage]"),
      ...spacingTargets(),
      ...fitTargets(),
    ].forEach((element) => {
      if (element) {
        resizeObserver.observe(element);
      }
    });
  }

  queueLayoutAudit();
};

init();
