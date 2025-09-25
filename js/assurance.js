
document.addEventListener('DOMContentLoaded', function() {
  const featureCards = document.querySelectorAll('.feature-card');
  let activeCard = null;

  // Función para cerrar todos los cards
  function closeAllCards() {
    featureCards.forEach(card => {
      card.classList.remove('active');
    });
    activeCard = null;
  }

  featureCards.forEach(card => {
    const hoverElement = card.querySelector('.card-hover');
    
    // Evento para móviles (touch)
    card.addEventListener('click', function(e) {
      // Evita que el evento se propague
      e.stopPropagation();
      
      // Si el card ya está activo, lo cerramos
      if (card === activeCard) {
        card.classList.remove('active');
        activeCard = null;
      } else {
        // Cerramos cualquier card abierto previamente
        closeAllCards();
        // Abrimos el card actual
        card.classList.add('active');
        activeCard = card;
      }
    });
  });

  // Cerrar al tocar fuera del card
  document.addEventListener('click', function() {
    closeAllCards();
  });

  // Prevenir el cierre al tocar dentro del hover
  document.querySelectorAll('.card-hover').forEach(hover => {
    hover.addEventListener('click', function(e) {
      e.stopPropagation();
    });
  });
});