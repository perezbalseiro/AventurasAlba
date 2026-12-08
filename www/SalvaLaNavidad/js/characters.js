/* Personajes: Alba (la pequeña ayudante de Santa) y Pip (el petirrojo guía, en SVG). */
(function () {
  // Alba: ilustración original (img/alba.jpg) sin modificar; img/alba-cara.jpg es un recorte de la cara.
  // El "mood" solo cambia la animación (saltar, temblar, pensar).
  window.albaSVG = function (mood = 'happy', full = false) {
    return full
      ? `<img class="alba alba-full alba-${mood}" src="img/alba.jpg" alt="Alba">`
      : `<img class="alba alba-face alba-${mood}" src="img/alba-cara.jpg" alt="Alba">`;
  };

  // Pip: un petirrojo redondito con gorro de Navidad
  window.pipSVG = function () {
    return `<svg class="pip" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pip">
      <circle cx="50" cy="58" r="42" fill="#fff8e1" opacity=".18"/>
      <path d="M22 66 Q6 70 4 84 Q18 80 28 74 Z" fill="#6d4c41"/>
      <ellipse cx="50" cy="62" rx="30" ry="27" fill="#8d6e63"/>
      <ellipse cx="52" cy="68" rx="20" ry="18" fill="#ff7043"/>
      <ellipse cx="54" cy="76" rx="12" ry="8" fill="#fff3e0"/>
      <path d="M30 60 Q24 72 36 80 Q40 70 30 60 Z" fill="#6d4c41"/>
      <circle cx="44" cy="52" r="5" fill="#fff"/><circle cx="62" cy="52" r="5" fill="#fff"/>
      <circle cx="45" cy="53" r="2.6" fill="#222"/><circle cx="63" cy="53" r="2.6" fill="#222"/>
      <path d="M50 58 L58 58 L54 64 Z" fill="#ffb300"/>
      <circle cx="40" cy="62" r="3.5" fill="#ff8a80" opacity=".7"/><circle cx="67" cy="62" r="3.5" fill="#ff8a80" opacity=".7"/>
      <path d="M44 90 L42 97 M58 90 L60 97" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 40 Q46 6 74 24 L70 38 Q52 32 30 40 Z" fill="#e53935"/>
      <rect x="27" y="36" width="46" height="9" rx="4.5" fill="#fff"/>
      <circle cx="76" cy="22" r="6" fill="#fff"/>
    </svg>`;
  };
})();
