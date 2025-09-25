document.addEventListener("DOMContentLoaded", function () {
  // Datos completos de los productos
  const productsData = {
    avocado: {
      title: "Avocado",
      description:
        "South Florida avocados, known for their smooth green skin and lighter oil content, differ from Mexican and Californian varieties. Originally from Central and South America, they are valued for their high nutritional content, creamy texture, and use in salads and shakes. The Florida season for avocados typically spans from late May to February, whereas avocados from the Dominican Republic are consistently available throughout the year.",
      image: "img/products/fruits/avocado.webp",
      origin: "Mexico, Peru",
      variety: "Hass",
      season: "Year-round",
      category: "fruits",
    },
    carambola: {
      title: "Carambola",
      description:
        "commonly known as star fruit, is a crisp, star-shaped tropical fruit characterized by its sweet-tart flavor profile. Packed with vitamin C and antioxidants, carambola is a versatile fruit that can be enjoyed fresh, incorporatedinto juices, salads, or utilized as a garnish. Its captivating visual appeal and refreshing taste elevate it to a unique and wholesome choice.",
      image: "img/products/fruits/carambolas.webp",
      origin: "Southeast Asia",
      variety: "Star fruit",
      season: "Summer to Fall",
      category: "fruits",
    },
    water_coco: {
      title: "Water Coco",
      description:
        "Water coconuts, or young green coconuts, contain refreshing, mildly sweet water and soft white meat. They are a natural source of electrolytes, perfect for hydration in hot climates. Widely enjoyed fresh and cold at beaches and tropical markets.",
      image: "img/products/fruits/cocoVerde.webp",
      origin: "Tropical regions",
      variety: "Young coconut",
      season: "Year-round",
      category: "fruits",
    },
    white_coco: {
      title: "White Coco",
      description:
        "White coconut, harvested at a mature stage, offers sweet and soft flesh ideal for desserts and health foods. It contains healthy fats and adds a tropical touch to smoothies, sweets, and traditional recipes.",
      image: "img/products/fruits/cocoBlanco.webp",
      origin: "Tropical regions",
      variety: "White coconut",
      season: "Year-round",
      category: "fruits",
    },
    normal_coco: {
      title: "Coco",
      description:
        "Mature brown coconuts are prized for their thick shell, firm meat, and rich flavor. Used widely in tropical cuisine, baking, and for coconut milk or oil extraction. They are a key ingredient in traditional and modern dishes alike.",
      image: "img/products/fruits/coco.webp",
      origin: "Tropical regions",
      variety: "Mature coconut",
      season: "Year-round",
      category: "fruits",
    },
    sweet_guava: {
      title: "Sweet Guava",
      description:
        "Pink guava, distinguished by its succulent pink flesh and captivating aroma, is a nutrient-rich fruit. It is abundant in vitamin C, fiber, and antioxidants. Widely consumed fresh or incorporated into diverse culinary creations, including juices, confectioneries, and jams, pink guava holds a prominent position as a staple in tropical regions worldwide.",
      image: "img/products/fruits/guava.webp",
      origin: "Central America",
      variety: "Sweet guava",
      season: "Year-round",
      category: "fruits",
    },
    thai_guava: {
      title: "Thai Guava",
      description:
        "Thai guava is a crisp, less sweet variety often enjoyed sliced with salt and chili. It’s low in sugar and rich in fiber and vitamin C, making it a popular snack in Southeast Asia and increasingly in global markets.",
      image: "img/products/fruits/guavaAgria.webp",
      origin: "Thailand",
      variety: "Thai variety",
      season: "Year-round",
      category: "fruits",
    },
    pitahaya: {
      title: "Pitahaya",
      description:
        "Also known as Pitahaya, dragon fruits are a vibrant tropical fruit characterized by mildly sweet flesh and black seeds. Packed with antioxidants, fiber, and vitamin C, dragon fruits are enjoyed fresh or incorporated into smoothies and desserts. We can find them with red flesh or white flesh and red skin, and also yellow skin and white flesh.",
      image: "img/products/fruits/pitahaya.webp",
      origin: "Central America, Southeast Asia",
      variety: "Dragon fruit",
      season: "Summer to Fall",
      category: "fruits",
    },
    rambutan: {
      title: "Rambutan",
      description:
        "Is a tropical fruit characterized by its hairy skin, possesses juicy, translucent flesh and a sweet, lychee-like flavor. It is an excellent source of vitamin C and iron. Rambutan is typically consumed fresh in tropical regions or utilized in desserts and preserves.",
      image: "img/products/fruits/rambutan.webp",
      origin: "Southeast Asia",
      variety: "Rambutan",
      season: "Summer",
      category: "fruits",
    },
    tamarind: {
      title: "Tamarind",
      description:
        "A brown pod-like fruit, contains tangy pulp that is utilized in beverages, sauces, and confectioneries. Recognized for its antioxidant and fiber content, tamarind is a staple in African, Indian, and Latin cuisines, celebrated for its unique sour-sweet flavor profile.",
      image: "img/products/fruits/tamarindo.webp",
      origin: "Africa, India",
      variety: "Tamarind",
      season: "Spring to Summer",
      category: "fruits",
    },
    uchuvas: {
      title: "Uchuvas",
      description:
        "Uchuvas or golden berries are small yellow-orange fruits encased in a paper husk. They have a sweet-tart flavor and are rich in vitamins A and C. Often eaten fresh or used in jams and desserts.",
      image: "img/products/fruits/uchuvas.webp",
      origin: "South America",
      variety: "Physalis",
      season: "Summer to Fall",
      category: "fruits",
    },
    passion_fruit: {
      title: "Passion Fruit",
      description:
        "Passion fruit, or Maracuyá, possesses a seedy, tart-sweet pulp characterized by an intense aroma. Its versatility extends to its incorporation into juices, desserts, and sauces. Notably, passion fruit is rich in antioxidants, fiber, and vitamins A and C, making it a refreshing and nutritious choice.",
      image: "img/products/fruits/passion_fruit.webp",
      origin: "South America",
      variety: "Maracuyá",
      season: "Year-round in tropics",
      category: "fruits",
    },
    mamey: {
      title: "Mamey",
      description:
        "Mamey sapote, a creamy and sweet fruit, possesses vibrant orange flesh and a flavor reminiscent of sweet potato and pumpkin. Renowned for its high fiber and vitamin B6 content, it finds its way into various culinary creations, including milkshakes, ice creams, and desserts.",
      image: "img/products/fruits/mamey.webp",
      origin: "Central America",
      variety: "Mamey sapote",
      season: "Spring to Summer",
      category: "fruits",
    },
    mango: {
      title: "Mango",
      description:
        "Mangos are delectable tropical fruits characterized by their succulent, vibrant orange-yellow flesh and delectable, fragrant taste. They are an excellent source of vitamins A and C, making them a versatile ingredient that can be enjoyed fresh, incorporated into smoothies, salads, or sauces.",
      image: "img/products/fruits/mango.webp",
      origin: "India, Mexico",
      variety: "Various",
      season: "Spring to Summer",
      category: "fruits",
    },
    sour_orange: {
      title: "Sour Orange",
      description:
        "Also known as bitter orange, possesses a tangy flavor profile that finds applications in marinades, dressings, and traditional culinary creations such as mojo. Its rich vitamin C content contributes to a citrusy zing that enhances the savory taste of various dishes.",
      image: "img/products/fruits/sour_orange.webp",
      origin: "Southeast Asia",
      variety: "Bitter orange",
      season: "Winter to Spring",
      category: "fruits",
    },
    chayote: {
      title: "Chayote",
      description:
        "Chayote is a light green squash, possesses a mild flavor and crisp texture, making it an ideal ingredient for stews, salads, or boiling. It is a low-calorie food that provides a substantial amount of fiber, vitamin C, and folate.",
      image: "img/products/vegetables/chayote.webp",
      origin: "Mesoamerica",
      variety: "Chayote squash",
      season: "Fall to Spring",
      category: "vegetables",
    },
    okra: {
      title: "Okra",
      description:
        "Okra, a green pod vegetable, undergoes a mucilaginous texture transformation when cooked. Its incorporation into stews such as gumbo provides a rich source of fiber, vitamin K, and folate, contributing to overall digestive well-being.",
      image: "img/products/vegetables/okra.webp",
      origin: "Africa",
      variety: "Okra",
      season: "Summer to Fall",
      category: "vegetables",
    },
    sugar_cane: {
      title: "Sugar Cane",
      description:
        "Sugar cane is a tall grass with fibrous stalks rich in sweet juice. It’s chewed fresh or processed into raw sugar, molasses, and rum. High in energy and widely cultivated in tropical zones.",
      image: "img/products/vegetables/caña.webp",
      origin: "New Guinea",
      variety: "Sugarcane",
      season: "Year-round",
      category: "vegetables",
    },
    aloe_vera: {
      title: "Aloe Vera",
      description:
        "Aloe vera is a succulent known for its gel-filled leaves used in skin care, digestion, and healing remedies. It's valued for its anti-inflammatory and moisturizing properties.",
      image: "img/products/vegetables/sabila.webp",
      origin: "Arabian Peninsula",
      variety: "Aloe vera",
      season: "Year-round",
      category: "vegetables",
    },
    jicama: {
      title: "Jicama",
      description:
        "Jicama is a crunchy root vegetable with white flesh and a mild sweet taste. It’s commonly eaten raw with lime and chili, or added to salads. Rich in fiber and vitamin C.",
      image: "img/products/vegetables/jicama.webp",
      origin: "Mexico",
      variety: "Mexican turnip",
      season: "Fall to Spring",
      category: "vegetables",
    },
    tomato: {
      title: "Tomato",
      description:
        "Tomatoes are juicy red fruits used in salads, sauces, and countless global dishes. They are rich in lycopene, vitamin C, and potassium, supporting heart and skin health.",
      image: "img/products/vegetables/tomate.webp",
      origin: "Spain, Netherlands",
      variety: "Cherry",
      season: "Summer",
      category: "vegetables",
    },
    habanero_pepper: {
      title: "Habanero Pepper",
      description:
        "Habanero peppers, characterized by their diminutive size and intense spiciness, possess a distinctive spicy and strong aroma. These peppers are commonly utilized in the culinary arts to elevate the heat level of hot sauces, salsas, marinades, and grilled dishes.",
      image: "img/products/vegetables/pimientoHabanero.webp",
      origin: "Amazon, Mexico",
      variety: "Habanero",
      season: "Summer to Fall",
      category: "vegetables",
    },
    zapallo: {
      title: "Zapallo",
      description:
        "Calabaza is a large squash with hard skin and sweet, dense orange flesh. It's commonly used in soups, stews, and purées, offering a rich source of fiber and beta-carotene.",
      image: "img/products/vegetables/zapallo.webp",
      origin: "South America",
      variety: "Winter squash",
      season: "Fall to Winter",
      category: "vegetables",
    },
    cassava: {
      title: "Cassava",
      description:
        "Cassava or yuca is a starchy tuber and dietary staple in tropical countries. It must be cooked before consumption and is used in fries, breads, and soups.",
      image: "img/products/vegetables/ñame.webp",
      origin: "South America",
      variety: "Cassava",
      season: "Year-round",
      category: "vegetables",
    },
    sweet_potato: {
      title: "Sweet Potato",
      description:
        "Sweet potato or boniato has earthy sweetness and is rich in fiber, beta-carotene, and vitamin A. It’s used in both savory and dessert preparations.",
      image: "img/products/vegetables/batataRoja.webp",
      origin: "Central America",
      variety: "Batata",
      season: "Fall",
      category: "vegetables",
    },
    taro: {
      title: "Taro",
      description:
        "Taro or malanga is a root vegetable characterized by its nutty flavor and purple-flecked flesh. It is typically cooked and is widely used in Caribbean, African, and Asian cuisines.",
      image: "img/products/vegetables/taro.webp",
      origin: "Southeast Asia",
      variety: "Taro",
      season: "Year-round",
      category: "vegetables",
    },
    yam: {
      title: "Yam",
      description:
        "Yams are starchy tubers similar to sweet potatoes but less sweet. Used in a variety of tropical dishes, they are high in energy and essential nutrients.",
      image: "img/products/vegetables/yam.webp",
      origin: "Africa, Asia",
      variety: "Ñame",
      season: "Fall to Winter",
      category: "vegetables",
    },
    green_plantain: {
      title: "Green Plantain",
      description:
        "Green plantains, characterized by their firmness and starch content, are versatile ingredients utilized in the preparation of tostones, chips, and savory culinary creations. Their cooking process is essential, and they have become an integral part of Latin American and Caribbean cuisines.",
      image: "img/products/vegetables/green_plantain.webp",
      origin: "Southeast Asia",
      variety: "Cooking banana",
      season: "Year-round",
      category: "vegetables",
    },
    indian_eggplant: {
      title: "Indian Eggplant",
      description:
        "Indian eggplants, characterized by their diminutive size, round shape, and deep purple hue, possess tender flesh. These versatile vegetables find their way into various culinary creations, including curries, roasted dishes, and grilled preparations. Notably, Indian eggplants are low in calories while simultaneously boasting a rich concentration of antioxidants.",
      image: "img/products/vegetables/indian_eggplant.webp",
      origin: "India",
      variety: "Indian eggplant",
      season: "Summer to Fall",
      category: "vegetables",
    },
    long_beans: {
      title: "Long Beans",
      description:
        "Long beans, also referred to as yardlong beans, possess a crisp texture and a grassy flavor profile. They are frequently utilized in stir-fries and salads within Asian culinary traditions.",
      image: "img/products/vegetables/long_beans.webp",
      origin: "Southeast Asia",
      variety: "Long beans",
      season: "Summer to Fall",
      category: "vegetables",
    },
    indian_bitter_melon: {
      title: "Indian Bitter Melon",
      description:
        "Bitter melon, a warty green vegetable characterized by its intense bitterness, is a staple ingredient in Indian and Ayurvedic cuisines. It is widely believed to facilitate digestion and regulate blood sugar levels.",
      image: "img/products/vegetables/indian_bitter_melon.webp",
      origin: "India",
      variety: "Karela",
      season: "Summer to Fall",
      category: "vegetables",
    },
    chinese_bitter_melon: {
      title: "Chinese Bitter Melon",
      description:
        "Chinese bitter melon possesses smoother skin and milder bitterness compared to its Indian counterparts. Its medicinal properties make it a common ingredient in soups and stir-fries.",
      image: "img/products/vegetables/chinese_bitter_melon.webp",
      origin: "China",
      variety: "Bitter melon",
      season: "Summer to Fall",
      category: "vegetables",
    },
    peppers: {
      title: "Peppers",
      description:
        "Peppers encompass a diverse spectrum, ranging from sweet bell peppers to fiery chilis. Renowned for their vitamin C content and delectable flavor, peppers find their way into an array of culinary creations, whether fresh, roasted, or incorporated into various dishes globally.",
      image: "img/products/vegetables/peppers.webp",
      origin: "Americas",
      variety: "Peppers",
      season: "Summer to Fall",
      category: "vegetables",
    },
    calabaza: {
      title: "Calabaza",
      description:
        "Calabaza is a large squash with hard skin and sweet, dense orange flesh. It&#39;s commonly used in soups, stews, and purées, offering a rich source of fiber and beta-carotene.",
      image: "img/products/vegetables/calabaza.webp",
      origin: "Mesoamerica",
      variety: "Winter squash",
      season: "Fall to Winter",
      category: "vegetables",
    },
    box_small: {
      title: "Small Box",
      description: "Caja de cartón corrugado para 10-12 frutas pequeñas.",
      image: "img/products/packaging/UchuvasBox.webp",
      origin: "Local",
      variety: "N/A",
      season: "N/A",
      category: "packaging",
    },
  };

  // Función para actualizar el contenido del producto según el idioma
  function updateProductContent(lang) {
    const translationData = translations[lang] || translations["en"];

    // Actualizar botones de filtro
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((button) => {
      const filterKey = button.getAttribute("data-i18n");
      if (translationData[filterKey]) {
        button.textContent = translationData[filterKey];
      }
    });

    // Actualizar tarjetas de productos
    const productCards = document.querySelectorAll(".product-card");
    productCards.forEach((card) => {
      const titleElement = card.querySelector("h3");
      const buttonElement = card.querySelector(".view-more-btn");
      const productKey = buttonElement.getAttribute("data-product");

      if (translationData[`product_${productKey}`]) {
        titleElement.textContent = translationData[`product_${productKey}`];
      }

      if (translationData["view_more"]) {
        buttonElement.textContent = translationData["view_more"];
      }
    });

    // Si el modal está abierto, actualizar su contenido también
    const modal = document.querySelector(".product-modal");
    if (modal && modal.style.display === "block") {
      const productKey = modal.getAttribute("data-current-product");
      if (productKey) {
        const modalTitle = modal.querySelector(".modal-title");
        const modalDescription = modal.querySelector(".modal-description");
        const modalOrigin = modal.querySelector(".origin");
        const modalVariety = modal.querySelector(".variety");
        const modalSeason = modal.querySelector(".season");

        if (translationData[`product_${productKey}`]) {
          modalTitle.textContent = translationData[`product_${productKey}`];
        }

        if (translationData[`product_${productKey}_description`]) {
          modalDescription.textContent =
            translationData[`product_${productKey}_description`];
        }

        // Para origen, variedad y temporada, mantenemos los valores originales
        // ya que son datos específicos que no necesitan traducción
      }
    }
  }

  // Generar los productos dinámicamente
  function generateProducts() {
    const productsGrid = document.querySelector(".products-grid");
    productsGrid.innerHTML = ""; // Limpiar el contenido inicial

    Object.keys(productsData).forEach((productKey, index) => {
      const product = productsData[productKey];
      const productHTML = `
        <div class="product-card" data-category="${product.category}">
          <div class="product-image" style="background-image: url('${product.image}');"></div>
          <div class="product-info">
            <h3 data-i18n-product="${productKey}" data-field="title">${product.title}</h3>
            <button class="view-more-btn" data-product="${productKey}" data-i18n="view_more">View More</button>
          </div>
        </div>
      `;
      productsGrid.innerHTML += productHTML;
    });

    // Inicializar las traducciones
    const currentLanguage = localStorage.getItem("preferredLanguage") || "en";
    updateProductContent(currentLanguage);
  }

  // Actualizar los botones de filtro en el HTML
  const filterButtonsContainer = document.querySelector(".filter-buttons");
  filterButtonsContainer.innerHTML = `
    <button class="filter-btn active" data-filter="all" data-i18n="filter_all">
      All
    </button>
    <button class="filter-btn" data-filter="fruits" data-i18n="filter_fruits">
      Fruits
    </button>
    <button class="filter-btn" data-filter="vegetables" data-i18n="filter_vegetables">
      Vegetables
    </button>
    <button class="filter-btn" data-filter="packaging" data-i18n="filter_packaging">
      Packaging
    </button>
  `;

  // Generar productos
  generateProducts();

  // Filtrado de productos
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      productCards.forEach((card) => {
        card.style.display =
          filter === "all" || card.dataset.category === filter
            ? "block"
            : "none";
      });
    });
  });

  // Modal de productos
  const modal = document.querySelector(".product-modal");
  const modalImage = document.querySelector(".modal-image");
  const modalTitle = document.querySelector(".modal-title");
  const modalDescription = document.querySelector(".modal-description");
  const modalOrigin = document.querySelector(".origin");
  const modalVariety = document.querySelector(".variety");
  const modalSeason = document.querySelector(".season");
  const closeModal = document.querySelector(".close-modal");
  const navbar = document.querySelector(".navbar");
  let scrollPosition = 0;

  // Abrir modal
  document.querySelector(".products-grid").addEventListener("click", (e) => {
    if (e.target.classList.contains("view-more-btn")) {
      const productKey = e.target.dataset.product;
      const product = productsData[productKey];

      if (product) {
        // Guardar posición del scroll
        scrollPosition =
          window.pageYOffset || document.documentElement.scrollTop;

        // Configurar todos los campos del modal
        modalImage.style.backgroundImage = `url('${product.image}')`;

        // Obtener traducciones actuales
        const currentLanguage =
          localStorage.getItem("preferredLanguage") || "en";
        const translationData =
          translations[currentLanguage] || translations["en"];

        // Usar traducciones si existen, de lo contrario usar valores por defecto
        modalTitle.textContent =
          translationData[`product_${productKey}`] || product.title;
        modalDescription.textContent =
          translationData[`product_${productKey}_description`] ||
          product.description;
        modalOrigin.textContent = product.origin;
        modalVariety.textContent = product.variety;
        modalSeason.textContent = product.season;

        // Guardar referencia al producto actual para futuras actualizaciones de idioma
        modal.setAttribute("data-current-product", productKey);

        // Mostrar modal y manejar navbar/scroll
        modal.style.display = "block";
        if (navbar) navbar.classList.add("hidden");
        document.body.classList.add("body-no-scroll");
        document.body.style.top = `-${scrollPosition}px`;
        modal.style.zIndex = "9999";
      }
    }
  });

  // Función para cerrar modal
  function closeModalFunction() {
    modal.style.display = "none";
    if (navbar) navbar.classList.remove("hidden");
    document.body.classList.remove("body-no-scroll");
    window.scrollTo(0, scrollPosition);
    document.body.style.top = "";
  }

  // Eventos de cierre
  closeModal.addEventListener("click", closeModalFunction);
  window.addEventListener("click", (e) => {
    if (e.target === modal) closeModalFunction();
  });

  // Escuchar cambios de idioma
  document.addEventListener("languageChanged", function (e) {
    updateProductContent(e.detail.language);
  });
});
