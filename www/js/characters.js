/* Personajes: Alba (la protagonista, una pequeña aprendiz de bruja) y Lumi (la luciérnaga guía, en SVG). */
(function () {
  // Alba: ilustración original (img/alba.jpg) sin modificar; img/alba-cara.jpg es un recorte de la cara.
  // El "mood" solo cambia la animación (saltar, temblar, pensar).
  window.albaSVG = function (mood = 'happy', full = false) {
    return full
      ? `<img class="alba alba-full alba-${mood}" src="img/alba.jpg" alt="Alba">`
      : `<img class="alba alba-face alba-${mood}" src="img/alba-cara.jpg" alt="Alba">`;
  };

  window.lumiSVG = function () {
    return `<svg class="lumi" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lumi">
      <circle cx="50" cy="55" r="40" fill="#fff59d" opacity=".25"/>
      <ellipse cx="32" cy="38" rx="16" ry="10" fill="#e3f2fd" opacity=".85" transform="rotate(-30 32 38)"/>
      <ellipse cx="68" cy="38" rx="16" ry="10" fill="#e3f2fd" opacity=".85" transform="rotate(30 68 38)"/>
      <ellipse cx="50" cy="66" rx="16" ry="18" fill="#ffe14d"/>
      <circle cx="50" cy="44" r="15" fill="#5c4b8a"/>
      <circle cx="44" cy="42" r="3.5" fill="#fff"/><circle cx="56" cy="42" r="3.5" fill="#fff"/>
      <circle cx="45" cy="43" r="1.8" fill="#222"/><circle cx="57" cy="43" r="1.8" fill="#222"/>
      <path d="M44 50 Q50 55 56 50" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M44 30 Q40 20 36 18 M56 30 Q60 20 64 18" stroke="#5c4b8a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="36" cy="18" r="3" fill="#ffe14d"/><circle cx="64" cy="18" r="3" fill="#ffe14d"/>
    </svg>`;
  };
})();
