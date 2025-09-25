// Efectos de movimiento y rotación para decoraciones
document.addEventListener('DOMContentLoaded', function() {
  const decorations = document.querySelectorAll('.deco-element');
  
  // Rotación aleatoria inicial
  decorations.forEach(deco => {
    const randomRotate = Math.floor(Math.random() * 60) - 30; // -30° a 30°
    const currentTransform = deco.style.transform || '';
    deco.style.transform = `${currentTransform} rotate(${randomRotate}deg)`;
  });
  
  // Efecto parallax con movimiento del mouse
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    decorations.forEach((deco, index) => {
      const speed = 0.03 + (index * 0.01);
      const xMove = (x - 0.5) * 40 * speed;
      const yMove = (y - 0.5) * 40 * speed;
      
      deco.style.transform = `translate(${xMove}px, ${yMove}px) ${deco.style.transform.includes('rotate') ? deco.style.transform.split(')')[1] : ''}`;
    });
  });
});