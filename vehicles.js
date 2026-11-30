// Fahrzeuge als SVG (viewBox 0 0 640 210), gemeinsam genutzt von der Startseite (script.js)
// und den Reise-Seiten (_tools/cruise.mjs). Farben und Animationen stehen in style.css (Abschnitt "Fahrzeuge").
// car: Sportlimousine (Proportionen eines 3er), bus: Reisebus. top: kleines Symbol von oben für die Routenkarte.
window.VEHICLES = {
  car: {
    svg: `
  <defs>
    <linearGradient id="car-paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="paint-hi"/><stop offset=".42" class="paint-mid"/><stop offset="1" class="paint-lo"/></linearGradient>
    <linearGradient id="car-glass-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="glass-hi"/><stop offset="1" class="glass-lo"/></linearGradient>
  </defs>
  <ellipse class="car-shadow" cx="322" cy="206" rx="292" ry="7"/>
  <path class="car-beam" d="M594 120 800 86v80z"/>
  <g class="car-puffs" aria-hidden="true"><circle cx="46" cy="172" r="6"/><circle cx="46" cy="172" r="6"/><circle cx="46" cy="172" r="6"/></g>
  <path class="car-wheelhouse" d="M113 179A47.5 47.5 0 0 1 205 179ZM452 179A47.5 47.5 0 0 1 544 179Z"/>
  <path class="car-body" d="M54 178C46 176 42 170 42 158L43 127C44 113 48 104 58 100L130 92C140 91 147 90 153 89C176 80 214 54 244 42C252 39 262 37 276 37H352C368 37 378 40 390 48L446 90C452 94 460 96 472 97C520 100 560 105 584 110C594 112 598 118 599 128L600 160C600 170 596 176 588 178H544A47.5 47.5 0 0 0 452 178H205A47.5 47.5 0 0 0 113 178Z"/>
  <path class="car-sheen" d="M62 117C200 111 400 111 556 119L556 126C400 118 200 118 62 123Z"/>
  <path class="car-line" d="M54 112C200 107 400 107 562 116"/>
  <path class="car-crease" d="M214 151C300 148 380 146 448 145"/>
  <path class="car-dlo" d="M200 93C206 86 230 64 256 50C264 46 272 45 282 45H350C362 45 370 48 378 54L429 93Z"/>
  <path class="car-glass" d="M214 89C222 82 238 68 258 56C266 51 274 50 284 50H316V89ZM326 50H350C360 50 366 52 372 57L414 89H326Z"/>
  <path class="car-reflect" d="M252 89 284 50H298L266 89ZM350 89 373 60 381 66 362 89Z"/>
  <path class="car-chrome" d="M200 93.5H429M206 88C230 66 256 51 282 46.5H350C362 46.5 370 49 378 55"/>
  <path class="car-fin" d="M296 37.5C300 31 307 30 313 37.5Z"/>
  <path class="car-seam" d="M321 94V170M213 95C207 120 205 142 211 168M441 95C447 120 449 140 447 160"/>
  <rect class="car-handle" x="262" y="104" width="22" height="3.6" rx="1.8"/><rect class="car-handle" x="364" y="104" width="22" height="3.6" rx="1.8"/>
  <path class="car-mirror" d="M424 91C426 84 434 81 445 82L447 92 427 94Z"/>
  <path class="car-dark" d="M207 172C300 168 380 168 451 171L452 178H205ZM562 157 599 155V167L568 170ZM46 165 100 168 104 177H55C49 175 47 171 46 165Z"/>
  <path class="car-exhaust" d="M58 171h14l-1 5H59zM76 171h14l-1 5H77z"/>
  <path class="car-tail" d="M45 108 90 104.5 91.5 113 60 117 59 125H44Z"/>
  <path class="car-tail-hl" d="M48 110 88 106.6"/>
  <path class="car-head" d="M552 110 590 116C594 117 595 121 593 124L558 122Z"/>
  <path class="car-drl" d="M561 114.5 588 118.6"/>
  <g class="car-wheel" transform="translate(159 166)"><circle class="car-tyre" r="40"/><circle class="car-side" r="36.5"/><circle class="car-rim-bg" r="28.5"/><circle class="car-disc" r="21"/><path class="car-caliper" d="M-18-12A21.6 21.6 0 0 1-4-21.2L-2.6-15.4A15.6 15.6 0 0 0-12.6-8.8Z"/><path class="car-spokes" d="M0.5 -7.2L-1.1 -27.7L-7.5 -26.7L-2.7 -6.7ZM2.7 -6.7L7.5 -26.7L1.1 -27.7L-0.5 -7.2ZM7.0 -1.8L26.0 -9.6L23.0 -15.3L5.5 -4.6ZM7.2 0.5L27.7 -1.1L26.7 -7.5L6.7 -2.7ZM3.8 6.1L17.2 21.7L21.7 17.2L6.1 3.8ZM1.8 7.0L9.6 26.0L15.3 23.0L4.6 5.5ZM-4.6 5.5L-15.3 23.0L-9.6 26.0L-1.8 7.0ZM-6.1 3.8L-21.7 17.2L-17.2 21.7L-3.8 6.1ZM-6.7 -2.7L-26.7 -7.5L-27.7 -1.1L-7.2 0.5ZM-5.5 -4.6L-23.0 -15.3L-26.0 -9.6L-7.0 -1.8Z"/><circle class="car-rimlip" r="28.5"/><circle class="car-hub" r="6"/><circle class="car-cap" r="2.6"/></g>
  <g class="car-wheel" transform="translate(498 166)"><circle class="car-tyre" r="40"/><circle class="car-side" r="36.5"/><circle class="car-rim-bg" r="28.5"/><circle class="car-disc" r="21"/><path class="car-caliper" d="M-18-12A21.6 21.6 0 0 1-4-21.2L-2.6-15.4A15.6 15.6 0 0 0-12.6-8.8Z"/><path class="car-spokes" d="M0.5 -7.2L-1.1 -27.7L-7.5 -26.7L-2.7 -6.7ZM2.7 -6.7L7.5 -26.7L1.1 -27.7L-0.5 -7.2ZM7.0 -1.8L26.0 -9.6L23.0 -15.3L5.5 -4.6ZM7.2 0.5L27.7 -1.1L26.7 -7.5L6.7 -2.7ZM3.8 6.1L17.2 21.7L21.7 17.2L6.1 3.8ZM1.8 7.0L9.6 26.0L15.3 23.0L4.6 5.5ZM-4.6 5.5L-15.3 23.0L-9.6 26.0L-1.8 7.0ZM-6.1 3.8L-21.7 17.2L-17.2 21.7L-3.8 6.1ZM-6.7 -2.7L-26.7 -7.5L-27.7 -1.1L-7.2 0.5ZM-5.5 -4.6L-23.0 -15.3L-26.0 -9.6L-7.0 -1.8Z"/><circle class="car-rimlip" r="28.5"/><circle class="car-hub" r="6"/><circle class="car-cap" r="2.6"/></g>`,
    top: '<path d="M13-6q3 0 3 3v6q0 3-3 3H-12q-3 0-3-3v-6q0-3 3-3z"/><path class="route-ship-deck" d="M5-4v8M-8-4v8"/>'
  },
  bus: {
    svg: `
  <defs>
    <linearGradient id="bus-paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="paint-hi"/><stop offset=".42" class="paint-mid"/><stop offset="1" class="paint-lo"/></linearGradient>
    <linearGradient id="bus-glass-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="glass-hi"/><stop offset="1" class="glass-lo"/></linearGradient>
  </defs>
  <ellipse class="car-shadow" cx="314" cy="206" rx="304" ry="6"/>
  <path class="car-beam" d="M611 165 800 135v70z"/>
  <g class="car-puffs" aria-hidden="true"><circle cx="14" cy="190" r="6"/><circle cx="14" cy="190" r="6"/><circle cx="14" cy="190" r="6"/></g>
  <path class="car-wheelhouse" d="M141 196A34 34 0 0 1 209 196ZM441 196A34 34 0 0 1 509 196Z"/>
  <rect class="bus-roof" x="228" y="21" width="176" height="11" rx="5.5"/>
  <path class="bus-body" d="M24 196C15 196 10 191 10 182V50C10 38 18 30 32 30H556C580 30 594 36 600 52L611 118V184C611 191 607 196 600 196H504A34 34 0 0 0 446 196H204A34 34 0 0 0 146 196Z"/>
  <path class="bus-stripe" d="M10 152C150 142 300 162 450 130C520 115 570 112 611 114V127C560 125 520 129 456 143C300 177 150 157 10 167Z"/>
  <path class="bus-stripe2" d="M10 171C150 161 300 181 452 149C522 134 572 131 611 133"/>
  <path class="car-line" d="M14 46H592"/>
  <rect class="car-dlo" x="28" y="52" width="468" height="64" rx="6"/>
  <path class="bus-glass" d="M32.0 56h87.2v56h-87.2zM125.2 56h87.2v56h-87.2zM218.4 56h87.2v56h-87.2zM311.6 56h87.2v56h-87.2zM404.8 56h87.2v56h-87.2z"/>
  <path class="car-reflect" d="M60 112 96 56h14L74 112ZM248 112 284 56h10L258 112ZM420 112 456 56h14l-36 56Z"/>
  <rect class="car-dlo" x="510" y="50" width="44" height="144" rx="5"/>
  <path class="bus-glass" d="M514 54h36v62h-36zM514 122h36v68h-36z"/>
  <path class="car-dlo" d="M558 48H598L610 120H558Z"/>
  <path class="bus-glass" d="M562 52H595L605 116H562Z"/>
  <path class="car-reflect" d="M570 116 584 52h8l-14 64Z"/>
  <rect class="bus-sign" x="562" y="35" width="32" height="10" rx="2"/>
  <text class="bus-sign-text" x="578" y="42.6" text-anchor="middle">BALTICS</text>
  <path class="car-seam" d="M216 132H434M262 134V190M324 134V190M386 134V190"/>
  <rect class="car-handle" x="236" y="160" width="14" height="3.4" rx="1.7"/><rect class="car-handle" x="298" y="160" width="14" height="3.4" rx="1.7"/><rect class="car-handle" x="360" y="160" width="14" height="3.4" rx="1.7"/>
  <path class="car-dark" d="M204 189H446V196H204ZM592 186H611V190C611 193 608 196 604 196H592Z"/>
  <path class="bus-mirror-arm" d="M601 48C613 41 623 45 625 59"/>
  <rect class="car-dark" x="620" y="57" width="8" height="27" rx="3"/>
  <path class="car-head" d="M594 158 611 156V170L597 171Z"/>
  <path class="car-drl" d="M597 161.5 609 160.4"/>
  <rect class="car-tail" x="10" y="118" width="6.5" height="60" rx="2.5"/>
  <g class="car-wheel" transform="translate(175 180) scale(0.7)"><circle class="car-tyre" r="40"/><circle class="car-side" r="36.5"/><circle class="car-rim-bg" r="28.5"/><circle class="car-disc" r="21"/><path class="car-caliper" d="M-18-12A21.6 21.6 0 0 1-4-21.2L-2.6-15.4A15.6 15.6 0 0 0-12.6-8.8Z"/><path class="car-spokes" d="M0.5 -7.2L-1.1 -27.7L-7.5 -26.7L-2.7 -6.7ZM2.7 -6.7L7.5 -26.7L1.1 -27.7L-0.5 -7.2ZM7.0 -1.8L26.0 -9.6L23.0 -15.3L5.5 -4.6ZM7.2 0.5L27.7 -1.1L26.7 -7.5L6.7 -2.7ZM3.8 6.1L17.2 21.7L21.7 17.2L6.1 3.8ZM1.8 7.0L9.6 26.0L15.3 23.0L4.6 5.5ZM-4.6 5.5L-15.3 23.0L-9.6 26.0L-1.8 7.0ZM-6.1 3.8L-21.7 17.2L-17.2 21.7L-3.8 6.1ZM-6.7 -2.7L-26.7 -7.5L-27.7 -1.1L-7.2 0.5ZM-5.5 -4.6L-23.0 -15.3L-26.0 -9.6L-7.0 -1.8Z"/><circle class="car-rimlip" r="28.5"/><circle class="car-hub" r="6"/><circle class="car-cap" r="2.6"/></g>
  <g class="car-wheel" transform="translate(475 180) scale(0.7)"><circle class="car-tyre" r="40"/><circle class="car-side" r="36.5"/><circle class="car-rim-bg" r="28.5"/><circle class="car-disc" r="21"/><path class="car-caliper" d="M-18-12A21.6 21.6 0 0 1-4-21.2L-2.6-15.4A15.6 15.6 0 0 0-12.6-8.8Z"/><path class="car-spokes" d="M0.5 -7.2L-1.1 -27.7L-7.5 -26.7L-2.7 -6.7ZM2.7 -6.7L7.5 -26.7L1.1 -27.7L-0.5 -7.2ZM7.0 -1.8L26.0 -9.6L23.0 -15.3L5.5 -4.6ZM7.2 0.5L27.7 -1.1L26.7 -7.5L6.7 -2.7ZM3.8 6.1L17.2 21.7L21.7 17.2L6.1 3.8ZM1.8 7.0L9.6 26.0L15.3 23.0L4.6 5.5ZM-4.6 5.5L-15.3 23.0L-9.6 26.0L-1.8 7.0ZM-6.1 3.8L-21.7 17.2L-17.2 21.7L-3.8 6.1ZM-6.7 -2.7L-26.7 -7.5L-27.7 -1.1L-7.2 0.5ZM-5.5 -4.6L-23.0 -15.3L-26.0 -9.6L-7.0 -1.8Z"/><circle class="car-rimlip" r="28.5"/><circle class="car-hub" r="6"/><circle class="car-cap" r="2.6"/></g>`,
    top: '<path d="M17-6.5q3 0 3 3v7q0 3-3 3H-17q-3 0-3-3v-7q0-3 3-3z"/><path class="route-ship-deck" d="M13-4.5v9M-12 0h20"/>'
  }
};
