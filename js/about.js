document.addEventListener("DOMContentLoaded", function() {
  // Carrusel de la sección About Us
  const aboutCarousel = {
    init() {
      this.slides = document.querySelectorAll('.carousel-slide');
      this.currentSlide = 0;
      this.arrowLeft = document.querySelector('.carousel-arrow-left');
      this.arrowRight = document.querySelector('.carousel-arrow-right');
      this.autoSlideInterval = null;
      this.slideDuration = 5000; // 5 segundos

      // Inicializar eventos
      this.arrowLeft.addEventListener('click', () => this.prevSlide());
      this.arrowRight.addEventListener('click', () => this.nextSlide());
      
      // Iniciar autoplay
      this.startAutoSlide();
      
      // Pausar autoplay al interactuar
      const carousel = document.querySelector('.carousel-container');
      carousel.addEventListener('mouseenter', () => clearInterval(this.autoSlideInterval));
      carousel.addEventListener('mouseleave', () => this.startAutoSlide());
      
      // Mostrar primer slide
      this.showSlide(this.currentSlide);
    },
    
    showSlide(index) {
      // Oculta todos los slides
      this.slides.forEach(slide => {
        slide.classList.remove('active');
      });
      
      // Muestra el slide actual
      this.slides[index].classList.add('active');
    },
    
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.slides.length;
      this.showSlide(this.currentSlide);
      this.resetAutoSlide();
    },
    
    prevSlide() {
      this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
      this.showSlide(this.currentSlide);
      this.resetAutoSlide();
    },
    
    startAutoSlide() {
      this.autoSlideInterval = setInterval(() => this.nextSlide(), this.slideDuration);
    },
    
    resetAutoSlide() {
      clearInterval(this.autoSlideInterval);
      this.startAutoSlide();
    }
  };

  // Inicializar el carrusel
  if (document.querySelector('.about-carousel')) {
    aboutCarousel.init();
  }

  // Aquí puedes mantener el resto de tu código JavaScript existente
  // como el del slider principal, navbar, etc.
});