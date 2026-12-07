/* Personajes dibujados en SVG: Alba (la protagonista) y Lumi (la luciérnaga guía).
   Alba está inspirada en su dibujo: melena rizada y dorada, ojos oscuros,
   sonrisa enorme y vestido claro con bordados. */
(function () {
  // Rizos: círculos repartidos alrededor de la cabeza
  function curls(cx, cy, rx, ry, n, r, from, to, fill) {
    let c = '', l = '';
    for (let i = 0; i < n; i++) {
      const a = from + (to - from) * (i / (n - 1));
      const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
      const d = x < cx ? -1 : 1; // los rizos se enroscan hacia fuera
      c += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}"/>`;
      l += `<path d="M${(x - d * r * 0.45).toFixed(1)} ${(y + r * 0.1).toFixed(1)} q${(d * r * 0.45).toFixed(1)} ${(-r * 0.7).toFixed(1)} ${(d * r * 0.9).toFixed(1)} 0" stroke="#c98a1c" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    }
    return c + l;
  }

  const MOUTHS = {
    happy: '<path d="M80 128 Q100 150 120 128 Q100 136 80 128Z" fill="#8a2b2b"/><path d="M84 129 Q100 135 116 129 L115 133 Q100 138 85 133Z" fill="#fff"/>',
    cheer: '<path d="M78 126 Q100 160 122 126 Q100 132 78 126Z" fill="#8a2b2b"/><path d="M82 127 Q100 132 118 127 L117 132 Q100 137 83 132Z" fill="#fff"/><ellipse cx="100" cy="146" rx="8" ry="4" fill="#e57373"/>',
    think: '<path d="M90 134 Q100 130 110 134" stroke="#8a2b2b" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    oops: '<ellipse cx="100" cy="134" rx="6" ry="7" fill="#8a2b2b"/>'
  };

  window.albaSVG = function (mood = 'happy') {
    const hair = '#f3c75f';
    const eyesClosed = mood === 'cheer';
    const eyes = eyesClosed
      ? '<path d="M70 104 Q80 94 90 104" stroke="#3b2414" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M110 104 Q120 94 130 104" stroke="#3b2414" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : '<ellipse cx="80" cy="103" rx="8" ry="9" fill="#3b2414"/><ellipse cx="120" cy="103" rx="8" ry="9" fill="#3b2414"/><circle cx="83" cy="99" r="3" fill="#fff"/><circle cx="123" cy="99" r="3" fill="#fff"/><circle cx="78" cy="107" r="1.4" fill="#fff"/><circle cx="118" cy="107" r="1.4" fill="#fff"/>';
    const brows = mood === 'think'
      ? '<path d="M68 88 Q80 80 92 86" stroke="#b98326" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M108 84 Q120 82 132 88" stroke="#b98326" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
      : '<path d="M68 88 Q80 80 92 86" stroke="#b98326" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M108 86 Q120 80 132 88" stroke="#b98326" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    return `<svg class="alba alba-${mood}" viewBox="0 0 200 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Alba">
      <!-- pelo de atrás -->
      ${curls(100, 112, 66, 72, 15, 20, Math.PI * 0.05, Math.PI * 0.95, hair)}
      ${curls(100, 100, 70, 62, 13, 22, Math.PI * 1.0, Math.PI * 2.0, hair)}
      <!-- cuello y vestido -->
      <rect x="88" y="150" width="24" height="26" rx="8" fill="#f6d2b4"/>
      <path d="M40 250 Q42 186 70 174 Q100 166 130 174 Q158 186 160 250Z" fill="#fff6e6" stroke="#e8d6b8" stroke-width="2"/>
      <path d="M70 174 Q100 196 130 174" stroke="#2e9d8f" stroke-width="5" fill="none"/>
      <path d="M74 180 Q100 200 126 180" stroke="#e86f8a" stroke-width="2.5" fill="none" stroke-dasharray="4 4"/>
      <g transform="translate(100 220)" fill="none" stroke="#2e9d8f" stroke-width="2.5" stroke-linecap="round">
        <path d="M0 -18 Q10 -8 0 4 Q-10 -8 0 -18Z" fill="#f7b7c6"/>
        <path d="M-4 0 Q-22 -6 -28 6 M4 0 Q22 -6 28 6"/>
        <path d="M-14 14 Q0 4 14 14"/>
        <circle cx="-30" cy="8" r="3" fill="#f3c75f" stroke="none"/><circle cx="30" cy="8" r="3" fill="#f3c75f" stroke="none"/>
      </g>
      <!-- cara -->
      <ellipse cx="100" cy="108" rx="48" ry="52" fill="#fbe0c8"/>
      <ellipse cx="70" cy="122" rx="9" ry="6" fill="#f6a6a6" opacity=".55"/>
      <ellipse cx="130" cy="122" rx="9" ry="6" fill="#f6a6a6" opacity=".55"/>
      ${brows}${eyes}
      <path d="M100 108 Q96 118 101 120" stroke="#d9a07c" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      ${MOUTHS[mood] || MOUTHS.happy}
      <!-- flequillo rizado -->
      ${curls(100, 66, 40, 16, 7, 15, Math.PI * 1.05, Math.PI * 1.95, hair)}
      <circle cx="56" cy="82" r="13" fill="${hair}"/><circle cx="144" cy="82" r="13" fill="${hair}"/>
    </svg>`;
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
