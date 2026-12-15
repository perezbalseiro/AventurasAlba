/* =====================================================================
   UTILIDADES DE LAS PANTALLAS DE LA APP (catálogo y karaoke «Canta con Alba»)
   Comparten el estilo css/catalogo.css: cielo estrellado y estantería que se
   desliza en horizontal con flechas discretas (sin barra de scroll).
   ===================================================================== */
window.AlbaUI = {
  // Estrellitas que parpadean en el fondo (.sky)
  cielo(n) {
    const sky = document.querySelector('.sky');
    if (!sky) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.style.left = Math.random() * 100 + '%'; s.style.top = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 3 + 's';
      sky.appendChild(s);
    }
  },
  // Flechas ‹ › a los lados de una estantería: solo se ven si hay más contenido hacia ese lado.
  // paso() devuelve cuántos píxeles se avanza en cada toque.
  flechas(estanteria, paso) {
    const prev = document.querySelector('.arrow.prev'), next = document.querySelector('.arrow.next');
    const actualizar = () => {
      const max = estanteria.scrollWidth - estanteria.clientWidth;
      prev.hidden = estanteria.scrollLeft <= 4;
      next.hidden = estanteria.scrollLeft >= max - 4;
    };
    prev.addEventListener('click', () => estanteria.scrollBy({ left: -paso(), behavior: 'smooth' }));
    next.addEventListener('click', () => estanteria.scrollBy({ left: paso(), behavior: 'smooth' }));
    estanteria.addEventListener('scroll', actualizar, { passive: true });
    addEventListener('resize', actualizar);
    actualizar();
    return actualizar;
  },
  // Registra el service worker (caché para jugar sin conexión) solo en la web publicada
  serviceWorker() {
    if ('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname !== 'localhost') {
      navigator.serviceWorker.register(SITE.ruta('sw.js')).catch(() => {});
    }
  }
};
