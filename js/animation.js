document.addEventListener("DOMContentLoaded", function () {
  // Navbar scroll effect
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Slider functionality

  // Slider con flechas
  const sliderArrows = {
    init() {
      this.slides = document.querySelectorAll(".slide");
      this.currentSlide = 0;
      this.arrowLeft = document.querySelector(".slider-arrow-left");
      this.arrowRight = document.querySelector(".slider-arrow-right");

      this.arrowLeft.addEventListener("click", () => this.prevSlide());
      this.arrowRight.addEventListener("click", () => this.nextSlide());

      this.showSlide(this.currentSlide);
      this.autoSlide = setInterval(() => this.nextSlide(), 5000);

      // Pausar autoplay al interactuar
      document.querySelector(".slider").addEventListener("mouseenter", () => {
        clearInterval(this.autoSlide);
      });

      document.querySelector(".slider").addEventListener("mouseleave", () => {
        this.autoSlide = setInterval(() => this.nextSlide(), 5000);
      });
    },

    showSlide(index) {
      this.slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
      });
    },

    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
      this.showSlide(this.currentSlide);
    },

    prevSlide() {
      this.currentSlide =
        (this.currentSlide - 1 + this.slides.length) % this.slides.length;
      this.showSlide(this.currentSlide);
    },
  };

  // Inicializar el slider
  sliderArrows.init();

  // Menú hamburguesa para móviles
  const mobileMenu = {
    init() {
      this.menuButton = document.createElement("button");
      this.menuButton.className = "mobile-menu-button";
      this.menuButton.innerHTML = '<i class="bi bi-list"></i>';
      this.menuButton.addEventListener("click", () => this.toggleMenu());

      const navContainer = document.querySelector(".nav-container");
      navContainer.appendChild(this.menuButton);

      this.navLinks = document.querySelector(".nav-links");
    },

    toggleMenu() {
      this.navLinks.classList.toggle("active");
      this.menuButton.innerHTML = this.navLinks.classList.contains("active")
        ? '<i class="bi bi-x"></i>'
        : '<i class="bi bi-list"></i>';
    },
  };

  // Solo inicializar en móviles
  if (window.innerWidth <= 992) {
    mobileMenu.init();
  }

  // Actualizar al cambiar tamaño de pantalla
  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      const menuButton = document.querySelector(".mobile-menu-button");
      if (menuButton) menuButton.remove();
      const navLinks = document.querySelector(".nav-links");
      if (navLinks) navLinks.classList.remove("active");
    } else if (!document.querySelector(".mobile-menu-button")) {
      mobileMenu.init();
    }
  });
  // Auto slide change every 5 seconds
  setInterval(nextSlide, 5000);



  // Active link highlighting
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");
    });
  });
  
});
