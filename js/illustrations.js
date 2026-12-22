/* ==========================================================================
   ILUSTRAÇÕES SVG ARTESANAIS — Estética de Livro Romântico Ilustrado
   Inclui cenas exclusivas: A Igreja (Primeiro Olhar), Shake Mix e Mapa de Araguaína, TO
   ========================================================================== */

window.AlbumArt = (() => {
  /**
   * 1. Ex Libris Vintage Cupid Engraving
   */
  function cupidEngraving() {
    return `
    <svg viewBox="0 0 220 124" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="62" rx="92" ry="48" stroke="#8f7553" stroke-width="1.2" stroke-dasharray="3 2"/>
      <ellipse cx="110" cy="62" rx="82" ry="40" stroke="#7d6446" stroke-width="1"/>
      <g fill="#9e825c" opacity="0.72">
        <ellipse cx="26" cy="54" rx="5" ry="2.2" transform="rotate(-65 26 54)"/>
        <ellipse cx="32" cy="40" rx="5" ry="2.2" transform="rotate(-48 32 40)"/>
        <ellipse cx="44" cy="29" rx="5" ry="2.2" transform="rotate(-32 44 29)"/>
        <ellipse cx="27" cy="70" rx="5" ry="2.2" transform="rotate(65 27 70)"/>
        <ellipse cx="35" cy="84" rx="5" ry="2.2" transform="rotate(44 35 84)"/>
        <ellipse cx="194" cy="54" rx="5" ry="2.2" transform="rotate(65 194 54)"/>
        <ellipse cx="188" cy="40" rx="5" ry="2.2" transform="rotate(48 188 40)"/>
        <ellipse cx="176" cy="29" rx="5" ry="2.2" transform="rotate(32 176 29)"/>
        <ellipse cx="193" cy="70" rx="5" ry="2.2" transform="rotate(-65 193 70)"/>
        <ellipse cx="185" cy="84" rx="5" ry="2.2" transform="rotate(-44 185 84)"/>
      </g>
      <g stroke="#b89f7c" stroke-width="0.6" opacity="0.45">
        <line x1="50" y1="36" x2="170" y2="36"/>
        <line x1="42" y1="44" x2="178" y2="44"/>
        <line x1="38" y1="52" x2="182" y2="52"/>
        <line x1="40" y1="60" x2="180" y2="60"/>
      </g>
      <path d="M46 82 C46 74, 58 70, 68 74 C74 64, 92 64, 99 72 C108 65, 124 65, 132 73 C142 68, 158 70, 162 78 C170 78, 174 84, 170 88 L48 88 C42 88, 42 82, 46 82 Z" fill="#efe4cc" stroke="#7a6042" stroke-width="1.2"/>
      <path d="M98 54 C80 42, 74 28, 86 27 C95 26, 102 38, 104 48" fill="#f5ecd8" stroke="#6f5539" stroke-width="1.2"/>
      <path d="M96 57 C82 52, 78 42, 88 41" stroke="#6f5539" stroke-width="1"/>
      <circle cx="111" cy="40" r="10.5" fill="#f5ecd8" stroke="#6f5539" stroke-width="1.2"/>
      <path d="M102 36 C104 28, 118 28, 120 36 C116 32, 106 32, 102 36 Z" fill="#8f7250"/>
      <circle cx="114" cy="40" r="1" fill="#5e442c"/>
      <path d="M105 50 C100 56, 100 68, 108 72 L119 72 C125 68, 124 56, 117 50 Z" fill="#f5ecd8" stroke="#6f5539" stroke-width="1.2"/>
      <path d="M118 51 L144 43" stroke="#6f5539" stroke-width="1.6" stroke-linecap="round"/>
      <polygon points="142,41 153,37 151,46" fill="#c9a664" stroke="#6f5539" stroke-width="0.9"/>
      <path d="M160 40 C160 40, 154 36.2, 154 33 C154 31.2, 155.4 30, 157 30 C158.3 30, 159.3 30.8, 160 31.8 C160.7 30.8, 161.7 30, 163 30 C164.6 30, 166 31.2, 166 33 C166 36.2, 160 40, 160 40 Z" fill="#9a263f"/>
    </svg>`;
  }

  /**
   * 2. Clock Tower Twilight Scene ("Juntos há...")
   */
  function clockTowerScene() {
    const romanNumerals = [
      { n: 'XII', a: 0 }, { n: 'I', a: 30 }, { n: 'II', a: 60 },
      { n: 'III', a: 90 }, { n: 'IV', a: 120 }, { n: 'V', a: 150 },
      { n: 'VI', a: 180 }, { n: 'VII', a: 210 }, { n: 'VIII', a: 240 },
      { n: 'IX', a: 270 }, { n: 'X', a: 300 }, { n: 'XI', a: 330 }
    ];

    const romanMarks = romanNumerals.map(({ n, a }) => {
      const rad = ((a - 90) * Math.PI) / 180;
      const x = 200 + Math.cos(rad) * 39;
      const y = 247 + Math.sin(rad) * 39 + 3;
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="8.2" font-family="Cormorant Garamond, Georgia, serif" font-weight="600" fill="#473322">${n}</text>`;
    }).join('');

    return `
    <svg viewBox="0 0 400 660" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="clockSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c3a65"/>
          <stop offset="32%" stop-color="#7c637c"/>
          <stop offset="56%" stop-color="#e3b193"/>
          <stop offset="68%" stop-color="#f0c8a4"/>
          <stop offset="76%" stop-color="#5d4868"/>
          <stop offset="100%" stop-color="#261e3d"/>
        </linearGradient>
        <linearGradient id="towerStone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#c39f84"/>
          <stop offset="50%" stop-color="#d5b397"/>
          <stop offset="100%" stop-color="#9e7a65"/>
        </linearGradient>
        <radialGradient id="dialGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#fff8e6"/>
          <stop offset="100%" stop-color="#e7d6b1"/>
        </radialGradient>
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff7cc" stop-opacity="1"/>
          <stop offset="100%" stop-color="#fff7cc" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect width="400" height="660" fill="url(#clockSky)"/>
      <path d="M0 150 Q 90 135 165 152 T 400 144 L400 185 L0 185 Z" fill="#f4d2b4" opacity="0.2"/>
      <path d="M0 295 Q 110 278 220 296 T 400 288 L400 340 L0 340 Z" fill="#ffe1c2" opacity="0.28"/>
      <path d="M312 248 Q 317 244 322 248 Q 327 244 332 248" stroke="#533d52" stroke-width="1.5" fill="none" opacity="0.65"/>
      <path d="M72 192 Q 76 189 80 192 Q 84 189 88 192" stroke="#533d52" stroke-width="1.2" fill="none" opacity="0.5"/>
      <circle cx="200" cy="96" r="56" stroke="#f7e3bd" stroke-width="0.8" opacity="0.45" fill="none"/>
      <circle cx="212" cy="40" r="9" fill="url(#starGlow)"/>
      <path d="M0 398 L28 386 L62 392 L95 376 L132 390 L268 388 L308 375 L348 390 L400 380 L400 480 L0 480 Z" fill="#9c7e8c" opacity="0.5"/>

      <g>
        <line x1="200" y1="24" x2="200" y2="52" stroke="#5e433c" stroke-width="2"/>
        <path d="M188 34 L214 34" stroke="#d4b375" stroke-width="1.4"/>
        <polygon points="154,70 200,44 246,70" fill="#524667" stroke="#362c48" stroke-width="1.5"/>
        <polygon points="164,70 200,50 236,70" fill="#6b5c82"/>
        <rect x="160" y="70" width="80" height="58" fill="url(#towerStone)" stroke="#7a5b4a" stroke-width="1.2"/>
        <path d="M182 126 L182 94 A 18 18 0 0 1 218 94 L218 126 Z" fill="#46364e"/>
        <path d="M190 112 C190 98, 195 92, 200 92 C205 92, 210 98, 210 112 L214 119 L186 119 Z" fill="#c7974a" stroke="#66451b" stroke-width="1.2"/>
        <circle cx="200" cy="121" r="3.2" fill="#704b1d"/>
        <rect x="128" y="128" width="144" height="24" rx="2" fill="#b48d75" stroke="#765545" stroke-width="1.2"/>
        <rect x="134" y="132" width="132" height="16" fill="#9d7864"/>
        <text x="200" y="144" text-anchor="middle" font-size="12" letter-spacing="4" font-family="Cormorant Garamond, Georgia, serif" font-weight="600" fill="#f7e6c9">JUNTOS HÁ</text>
        <rect x="112" y="152" width="176" height="318" fill="url(#towerStone)" stroke="#7d5d4d" stroke-width="1.4"/>
        <g stroke="#8e6c5a" stroke-width="0.7" opacity="0.35">
          <line x1="112" y1="186" x2="288" y2="186"/>
          <line x1="112" y1="220" x2="288" y2="220"/>
          <line x1="112" y1="286" x2="288" y2="286"/>
          <line x1="112" y1="316" x2="288" y2="316"/>
          <line x1="112" y1="364" x2="288" y2="364"/>
          <line x1="112" y1="412" x2="288" y2="412"/>
        </g>
        <circle cx="200" cy="247" r="56" fill="#caa45e" stroke="#7d5c2b" stroke-width="2"/>
        <circle cx="200" cy="247" r="51" fill="url(#dialGlow)" stroke="#9e7a3b" stroke-width="1.2"/>
        <circle cx="200" cy="247" r="46" fill="none" stroke="#c8ab75" stroke-width="0.7" stroke-dasharray="1.5 2"/>
        ${romanMarks}
        <path d="M200 223 C200 223, 197 221, 197 219.5 C197 218.5, 197.8 218, 198.6 218 C199.3 218, 199.8 218.4, 200 218.9 C200.2 218.4, 200.7 218, 201.4 218 C202.2 218, 203 218.5, 203 219.5 C203 221, 200 223, 200 223 Z" fill="#a02941"/>
        <rect x="106" y="314" width="188" height="9" rx="2" fill="#9a7562" stroke="#6c4d3e" stroke-width="1"/>
      </g>

      <path d="M0 442 L18 442 L26 408 L34 442 L58 442 L58 424 L84 424 L84 438 L108 438 L108 456 L292 456 L292 436 L316 436 L316 420 L344 420 L344 438 L372 438 L382 412 L392 438 L400 438 L400 660 L0 660 Z" fill="#2c2345"/>
      <g fill="#f5d59c" opacity="0.35">
        <rect x="65" y="432" width="4" height="6" rx="1"/>
        <rect x="74" y="432" width="4" height="6" rx="1"/>
        <rect x="323" y="428" width="4" height="6" rx="1"/>
        <rect x="332" y="428" width="4" height="6" rx="1"/>
      </g>
    </svg>`;
  }

  /**
   * 2b. CAPÍTULO II — A Igreja, o Vestido Lindo e o Olhar pela Porta Lateral
   */
  function churchFirstSightScene() {
    return `
    <svg viewBox="0 0 400 660" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="churchNightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#171632"/>
          <stop offset="40%" stop-color="#35254d"/>
          <stop offset="72%" stop-color="#5d3859"/>
          <stop offset="100%" stop-color="#1e1326"/>
        </linearGradient>
        <radialGradient id="churchDoorGlow" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stop-color="#fff6d4" stop-opacity="1"/>
          <stop offset="42%" stop-color="#ffd98a" stop-opacity="0.88"/>
          <stop offset="78%" stop-color="#d48c55" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#d48c55" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="spillBeam" x1="0.5" y1="0" x2="0.1" y2="1">
          <stop offset="0%" stop-color="#ffe7a6" stop-opacity="0.52"/>
          <stop offset="100%" stop-color="#ffe7a6" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <!-- Starry Evening Sky -->
      <rect width="400" height="660" fill="url(#churchNightSky)"/>
      <g fill="#fff5d6">
        <circle cx="42" cy="54" r="1.3" opacity="0.8"/>
        <circle cx="96" cy="82" r="1" opacity="0.65"/>
        <circle cx="152" cy="48" r="1.4" opacity="0.85"/>
        <circle cx="290" cy="66" r="1.2" opacity="0.75"/>
        <circle cx="348" cy="96" r="1.5" opacity="0.8"/>
        <circle cx="322" cy="144" r="1" opacity="0.6"/>
        <circle cx="64" cy="140" r="1.1" opacity="0.7"/>
      </g>

      <!-- Soft Golden Halo Behind the Church Side Door -->
      <circle cx="242" cy="272" r="138" fill="url(#churchDoorGlow)"/>

      <!-- Classic Church Side Facade -->
      <g>
        <!-- Steeple & Cross in Background -->
        <polygon points="274,148 310,92 346,148" fill="#2d1e3b" stroke="#6f5375" stroke-width="1"/>
        <line x1="310" y1="64" x2="310" y2="94" stroke="#f0d394" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="299" y1="76" x2="321" y2="76" stroke="#f0d394" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Main Church Side Wall -->
        <rect x="132" y="148" width="268" height="270" fill="#32213d" stroke="#5b4062" stroke-width="1.2"/>
        <!-- Glowing Stained-Glass Windows -->
        <path d="M158 242 L158 192 A 16 16 0 0 1 190 192 L190 242 Z" fill="#ffe5a3" opacity="0.82" stroke="#856547" stroke-width="2"/>
        <path d="M320 242 L320 192 A 16 16 0 0 1 352 192 L352 242 Z" fill="#ffe5a3" opacity="0.78" stroke="#856547" stroke-width="2"/>
        <line x1="174" y1="176" x2="174" y2="242" stroke="#856547" stroke-width="1.3"/>
        <line x1="336" y1="176" x2="336" y2="242" stroke="#856547" stroke-width="1.3"/>

        <!-- OPEN SIDE DOOR OF THE CHURCH (radiating warm light) -->
        <path d="M204 416 L204 236 A 40 40 0 0 1 284 236 L284 416 Z" fill="#fff2c9" stroke="#d5ad68" stroke-width="3.5"/>
        <!-- Subtle wooden church pews inside -->
        <g fill="#c99555" opacity="0.32">
          <rect x="208" y="346" width="72" height="7" rx="2"/>
          <rect x="208" y="370" width="72" height="7" rx="2"/>
        </g>

        <!-- Open wooden door leaf swung to the right -->
        <path d="M284 238 L312 248 L312 418 L284 416 Z" fill="#593524" stroke="#875a3e" stroke-width="1.4"/>

        <!-- HER SILHOUETTE INSIDE IN A FLOWING GORGEOUS DRESS -->
        <g transform="translate(244, 286)">
          <!-- Radiant soft aura behind her -->
          <ellipse cx="0" cy="48" rx="34" ry="52" fill="#fff9e2" opacity="0.6"/>
          <!-- Hair & Head -->
          <circle cx="0" cy="14" r="11" fill="#462535"/>
          <path d="M-11 14 C-14 26, -12 40, -6 46 C-4 34, -4 24, 0 22 C4 24, 4 34, 6 46 C12 40, 14 26, 11 14 Z" fill="#462535"/>
          <!-- Graceful Dress Silhouette (fitted bodice + flowing elegant skirt) -->
          <path d="M-7 26 L7 26 L10 52 C20 74, 26 98, 28 118 C12 124, -12 124, -28 118 C-26 98, -20 74, -10 52 Z" fill="#7d2240" stroke="#e8bd7b" stroke-width="1"/>
          <path d="M-6 52 Q 0 56 6 52" stroke="#f7dfa4" stroke-width="1.4" fill="none"/>
        </g>
      </g>

      <!-- Warm Light Spilling from the Side Door out into the Night Courtyard -->
      <polygon points="204,416 284,416 146,565 10,490" fill="url(#spillBeam)"/>

      <!-- Courtyard Ground -->
      <rect x="0" y="414" width="400" height="246" fill="#1e1528" opacity="0.88"/>
      <polygon points="204,416 284,416 160,550 24,492" fill="#ffe19e" opacity="0.16"/>

      <!-- HIS SILHOUETTE OUTSIDE BY THE SIDE DOOR ADMIRING HER -->
      <g transform="translate(106, 294)">
        <circle cx="0" cy="16" r="12.5" fill="#160f1f"/>
        <path d="M-18 52 C-16 34, -8 30, 0 30 C10 30, 18 35, 20 54 L16 122 L-16 122 Z" fill="#160f1f"/>
        <!-- Subtle warm rim light on the side facing the church door -->
        <path d="M12 12 C16 16, 16 22, 11 26 M14 34 C19 42, 20 56, 18 114" stroke="#f5d18c" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.72"/>
      </g>

      <!-- Enchanted Tiny Golden Heart Floating Between Them -->
      <g opacity="0.9">
        <path d="M174 286 C174 286, 166 280.5, 166 276 C166 273.5, 168 272, 170.2 272 C171.8 272, 173.1 273, 174 274.2 C174.9 273, 176.2 272, 177.8 272 C180 272, 182 273.5, 182 276 C182 280.5, 174 286, 174 286 Z" fill="#ffdf94"/>
        <circle cx="158" cy="296" r="2" fill="#ffe7ab" opacity="0.7"/>
        <circle cx="192" cy="270" r="1.8" fill="#ffe7ab" opacity="0.7"/>
      </g>
    </svg>`;
  }

  /**
   * 2c. CAPÍTULO III — Primeiro Encontro no Shake Mix (Dois Milkshakes & Luzinhas)
   */
  function firstDateMilkshakeScene() {
    return `
    <svg viewBox="0 0 400 660" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shakeBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#35182d"/>
          <stop offset="42%" stop-color="#692d4a"/>
          <stop offset="72%" stop-color="#9e4d5f"/>
          <stop offset="100%" stop-color="#2b141e"/>
        </linearGradient>
        <radialGradient id="bokehWarm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe7b0" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#ffe7b0" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="shakePink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f7b7c4"/>
          <stop offset="100%" stop-color="#cf6c85"/>
        </linearGradient>
        <linearGradient id="shakeChoco" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#a87054"/>
          <stop offset="100%" stop-color="#5d3624"/>
        </linearGradient>
      </defs>

      <rect width="400" height="660" fill="url(#shakeBg)"/>

      <!-- Cozy Warm Fairy String Lights -->
      <path d="M-10 132 Q 100 176 200 144 T 410 138" stroke="#c89e5a" stroke-width="1.3" fill="none" opacity="0.7"/>
      <g>
        <circle cx="46" cy="148" r="18" fill="url(#bokehWarm)"/><circle cx="46" cy="148" r="3.5" fill="#fff6d4"/>
        <circle cx="118" cy="160" r="20" fill="url(#bokehWarm)"/><circle cx="118" cy="160" r="3.8" fill="#fff6d4"/>
        <circle cx="200" cy="145" r="22" fill="url(#bokehWarm)"/><circle cx="200" cy="145" r="4" fill="#fff6d4"/>
        <circle cx="282" cy="156" r="20" fill="url(#bokehWarm)"/><circle cx="282" cy="156" r="3.8" fill="#fff6d4"/>
        <circle cx="352" cy="144" r="18" fill="url(#bokehWarm)"/><circle cx="352" cy="144" r="3.5" fill="#fff6d4"/>
      </g>

      <!-- Soft Neon Vintage Sign Glow: SHAKE MIX -->
      <rect x="116" y="182" width="168" height="36" rx="18" fill="rgba(42, 14, 29, 0.55)" stroke="#f6cf8a" stroke-width="1.4"/>
      <text x="200" y="205" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-style="italic" font-size="17" letter-spacing="2" fill="#ffe7b5">Shake Mix</text>

      <!-- Soft Bokeh Hearts -->
      <circle cx="72" cy="260" r="24" fill="#ffcf9e" opacity="0.14"/>
      <circle cx="328" cy="252" r="28" fill="#ffbfd1" opacity="0.14"/>

      <!-- Wooden Cafe Table -->
      <rect x="0" y="388" width="400" height="272" fill="#3a201b"/>
      <rect x="0" y="384" width="400" height="10" fill="#593329"/>

      <!-- TWO ROMANTIC MILKSHAKES WITH TWO STRAWS LEANING TOGETHER -->
      <!-- Left Milkshake (Strawberry Rose) -->
      <g transform="translate(148, 250)">
        <!-- Straw leaning right -->
        <line x1="12" y1="0" x2="26" y2="-36" stroke="#f7e8d0" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="12" y1="0" x2="26" y2="-36" stroke="#b83453" stroke-width="4.2" stroke-dasharray="5 5" stroke-linecap="round"/>
        <!-- Whipped Cream Swirl -->
        <path d="M-24 22 C-24 4, -10 -8, 0 -10 C12 -8, 24 4, 24 22 Z" fill="#fff8ee"/>
        <circle cx="0" cy="-12" r="6" fill="#b52341"/>
        <!-- Tall Glass -->
        <polygon points="-26,22 26,22 18,118 -18,118" fill="url(#shakePink)" stroke="#fff0e8" stroke-width="2" opacity="0.95"/>
        <rect x="-4" y="118" width="8" height="14" fill="#e9d8d0"/>
        <ellipse cx="0" cy="134" rx="22" ry="5" fill="#f3e5dc"/>
        <!-- Glass shine -->
        <line x1="-16" y1="32" x2="-11" y2="104" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
      </g>

      <!-- Right Milkshake (Chocolate Cream) -->
      <g transform="translate(252, 250)">
        <!-- Straw leaning left -->
        <line x1="-12" y1="0" x2="-26" y2="-36" stroke="#f7e8d0" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="-12" y1="0" x2="-26" y2="-36" stroke="#d4a04c" stroke-width="4.2" stroke-dasharray="5 5" stroke-linecap="round"/>
        <!-- Whipped Cream Swirl -->
        <path d="M-24 22 C-24 4, -10 -8, 0 -10 C12 -8, 24 4, 24 22 Z" fill="#fff8ee"/>
        <path d="M-12 6 Q 0 14 14 4" stroke="#6b3d28" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <!-- Tall Glass -->
        <polygon points="-26,22 26,22 18,118 -18,118" fill="url(#shakeChoco)" stroke="#fff0e8" stroke-width="2" opacity="0.95"/>
        <rect x="-4" y="118" width="8" height="14" fill="#e9d8d0"/>
        <ellipse cx="0" cy="134" rx="22" ry="5" fill="#f3e5dc"/>
        <line x1="-16" y1="32" x2="-11" y2="104" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.38"/>
      </g>

      <!-- Golden Heart Between the Two Milkshakes -->
      <path d="M200 294 C200 294, 189 286.5, 189 280.5 C189 277.2, 191.6 275, 194.6 275 C196.8 275, 198.8 276.4, 200 278.1 C201.2 276.4, 203.2 275, 205.4 275 C208.4 275, 211 277.2, 211 280.5 C211 286.5, 200 294, 200 294 Z" fill="#ffe1a0" opacity="0.92"/>
    </svg>`;
  }

  /**
   * 3. Arched Sunset Window Room ("Uma carta pra você")
   */
  function letterWindowScene() {
    return `
    <svg viewBox="0 0 400 660" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="roomWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4e2940"/>
          <stop offset="68%" stop-color="#3a1c30"/>
          <stop offset="100%" stop-color="#2b1322"/>
        </linearGradient>
        <linearGradient id="windowSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#876695"/>
          <stop offset="45%" stop-color="#cf9298"/>
          <stop offset="82%" stop-color="#f7c894"/>
          <stop offset="100%" stop-color="#ffe7b8"/>
        </linearGradient>
        <linearGradient id="woodFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#69422f"/>
          <stop offset="45%" stop-color="#533122"/>
          <stop offset="100%" stop-color="#351d13"/>
        </linearGradient>
        <linearGradient id="sunBeam" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stop-color="#ffe8b8" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#ffe8b8" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="curtainCream" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e9d8bc"/>
          <stop offset="50%" stop-color="#f9edd7"/>
          <stop offset="100%" stop-color="#d8c0a0"/>
        </linearGradient>
      </defs>

      <rect width="400" height="450" fill="url(#roomWall)"/>
      <rect y="438" width="400" height="222" fill="url(#woodFloor)"/>
      <g stroke="#2c160d" stroke-width="1" opacity="0.35">
        <line x1="0" y1="472" x2="400" y2="472"/>
        <line x1="0" y1="516" x2="400" y2="516"/>
        <line x1="0" y1="566" x2="400" y2="566"/>
      </g>
      <polygon points="102,438 298,438 370,660 30,660" fill="url(#sunBeam)"/>
      <path d="M96 438 L96 240 A 104 104 0 0 1 304 240 L304 438 Z" fill="url(#windowSky)" stroke="#d9bc92" stroke-width="6"/>
      <path d="M99 408 Q 160 398 215 406 T 301 402 L301 436 L99 436 Z" fill="#c99ca6" opacity="0.6"/>
      <g stroke="#e3c9a4" stroke-width="3" fill="none" opacity="0.9">
        <path d="M126 240 A 74 74 0 0 1 274 240"/>
        <line x1="96" y1="240" x2="304" y2="240"/>
        <line x1="200" y1="136" x2="200" y2="438"/>
        <line x1="200" y1="240" x2="146" y2="152"/>
        <line x1="200" y1="240" x2="254" y2="152"/>
        <line x1="200" y1="240" x2="112" y2="190"/>
        <line x1="200" y1="240" x2="288" y2="190"/>
        <line x1="96" y1="335" x2="304" y2="335"/>
      </g>
      <g opacity="0.92">
        <path d="M74 128 L156 128 C144 215, 118 282, 134 438 L66 438 C76 315, 68 210, 74 128 Z" fill="url(#curtainCream)"/>
        <path d="M326 128 L244 128 C256 215, 282 282, 266 438 L334 438 C324 315, 332 210, 326 128 Z" fill="url(#curtainCream)"/>
        <g stroke="#c4a682" stroke-width="1" opacity="0.45">
          <path d="M98 130 C92 240, 88 330, 92 436" fill="none"/>
          <path d="M120 130 C112 240, 108 330, 114 436" fill="none"/>
          <path d="M302 130 C308 240, 312 330, 308 436" fill="none"/>
          <path d="M280 130 C288 240, 292 330, 286 436" fill="none"/>
        </g>
        <g fill="#b59469" opacity="0.48" font-size="9">
          <text x="86" y="175">✦</text><text x="116" y="210">✦</text><text x="90" y="265">✦</text>
          <text x="108" y="330">✦</text><text x="84" y="390">✦</text>
          <text x="298" y="175">✦</text><text x="272" y="210">✦</text><text x="298" y="265">✦</text>
          <text x="282" y="330">✦</text><text x="304" y="390">✦</text>
        </g>
      </g>
      <line x1="56" y1="126" x2="344" y2="126" stroke="#c9a259" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="54" cy="126" r="6" fill="#e6c47e" stroke="#8a6830" stroke-width="1"/>
      <circle cx="346" cy="126" r="6" fill="#e6c47e" stroke="#8a6830" stroke-width="1"/>
      <rect x="64" y="434" width="272" height="10" rx="3" fill="#e7d6ba" stroke="#a68a65" stroke-width="1"/>
      <ellipse cx="132" cy="435" rx="5" ry="2.2" fill="#9c243d" transform="rotate(-12 132 435)"/>
      <ellipse cx="268" cy="435" rx="5.5" ry="2.4" fill="#9c243d" transform="rotate(14 268 435)"/>
      <ellipse cx="250" cy="437" rx="4" ry="1.8" fill="#b8324e"/>
    </svg>`;
  }

  function whiteDoveSvg() {
    return `
    <svg viewBox="0 0 180 165" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(46, 98)">
        <rect x="0" y="10" width="84" height="48" rx="2" fill="#f4ead3" stroke="#bda378" stroke-width="1.4"/>
        <path d="M0 10 L42 36 L84 10" stroke="#c8b087" stroke-width="1.4" fill="#eadbc0"/>
        <rect x="38" y="10" width="8" height="48" fill="#8f1e37"/>
        <path d="M42 10 C32 2, 26 8, 36 12 C48 8, 52 2, 42 10 Z" fill="#a82644"/>
        <circle cx="42" cy="31" r="6" fill="#9b1e39" stroke="#d87a8c" stroke-width="0.8"/>
      </g>
      <g>
        <path d="M84 62 C94 34, 118 14, 134 14 C128 30, 122 44, 114 60 Z" fill="#e6e2ea" stroke="#cfc8d6" stroke-width="1"/>
        <path d="M116 82 L152 84 L146 96 L114 93 Z" fill="#ede9f2"/>
        <path d="M62 60 C68 50, 84 48, 96 58 C108 68, 120 74, 124 84 C112 96, 86 98, 72 86 C64 78, 58 70, 62 60 Z" fill="#ffffff" stroke="#e2dce8" stroke-width="1.2"/>
        <circle cx="64" cy="56" r="11" fill="#ffffff"/>
        <polygon points="54,56 44,60 55,63" fill="#d48c55"/>
        <circle cx="60" cy="54" r="1.8" fill="#2b1e28"/>
        <circle cx="59.4" cy="53.4" r="0.6" fill="#ffffff"/>
        <path d="M80 72 C92 42, 118 22, 142 22 C138 32, 132 39, 125 43 C135 42, 138 48, 124 53 C132 54, 134 60, 119 63 C124 66, 122 71, 108 74 Z" fill="#ffffff" stroke="#dcd6e3" stroke-width="1.1"/>
        <path d="M86 92 L82 104 M82 104 L76 108 M82 104 L88 108" stroke="#c97a63" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M96 92 L94 104 M94 104 L89 108 M94 104 L100 108" stroke="#c97a63" stroke-width="1.6" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  /**
   * 4. Built-in Illustrated Romantic Photos for Mural & Story Slots
   */
  function romanticPhotoSvg(theme = 'sunset') {
    const palettes = {
      sunset: { bg1: '#2e1d36', bg2: '#b36172', bg3: '#f5b887', accent: '#ffe1a8' },
      cafe: { bg1: '#3d251e', bg2: '#8a5945', bg3: '#dcb08d', accent: '#fff0d4' },
      lights: { bg1: '#1d1629', bg2: '#5c2d4a', bg3: '#c46c6e', accent: '#ffd485' },
      neon: { bg1: '#19143d', bg2: '#50288f', bg3: '#b9448e', accent: '#9ae2ff' },
      fireworks: { bg1: '#151932', bg2: '#2d3561', bg3: '#6c4d73', accent: '#ffe38c' },
      beach: { bg1: '#29486b', bg2: '#c77c7a', bg3: '#f7c58e', accent: '#fff2cc' },
      gala: { bg1: '#241826', bg2: '#5a3a4a', bg3: '#9e7c6d', accent: '#f7de9c' }
    };
    const p = palettes[theme] || palettes.sunset;
    const id = `grad_${theme}_${Math.floor(Math.random() * 100000)}`;

    return `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="55%" stop-color="${p.bg2}"/>
          <stop offset="100%" stop-color="${p.bg3}"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#${id})"/>
      <circle cx="38" cy="42" r="14" fill="${p.accent}" opacity="0.18"/>
      <circle cx="162" cy="36" r="18" fill="${p.accent}" opacity="0.22"/>
      <circle cx="145" cy="72" r="7" fill="${p.accent}" opacity="0.35"/>
      <circle cx="52" cy="82" r="5" fill="${p.accent}" opacity="0.3"/>
      <circle cx="100" cy="64" r="32" fill="${p.accent}" opacity="0.22"/>
      <g fill="#1d111a" opacity="0.88">
        <circle cx="82" cy="108" r="22"/>
        <path d="M40 200 C42 152, 58 134, 84 134 C106 134, 118 152, 120 200 Z"/>
        <circle cx="118" cy="114" r="20"/>
        <path d="M84 200 C86 156, 100 138, 120 138 C144 138, 158 156, 162 200 Z"/>
        <path d="M132 106 C146 118, 146 142, 134 154 C140 138, 136 122, 126 114 Z"/>
      </g>
      <path d="M100 76 C100 76, 92 70.5, 92 65.8 C92 63.2, 94 61.5, 96.3 61.5 C98 61.5, 99.3 62.6, 100 63.8 C100.7 62.6, 102 61.5, 103.7 61.5 C106 61.5, 108 63.2, 108 65.8 C108 70.5, 100 76, 100 76 Z" fill="${p.accent}" opacity="0.9"/>
    </svg>`;
  }

  /**
   * 5. MAPA ENCANTADO DE ARAGUAÍNA, TOCANTINS
   * Com trajeto animado: A Igreja -> Bairro Cidade Nova -> Bairro São João (Shake Mix)
   */
  function araguainaMapSvg(places = [], animSeed = 1) {
    const church = places.find((p) => p.id === 'araguaina-igreja') || { x: 24, y: 34 };
    const origin = places.find((p) => p.id === 'araguaina-cidade-nova') || { x: 26, y: 72 };
    const dest = places.find((p) => p.id === 'araguaina-sao-joao') || { x: 75, y: 48 };

    // Convert percentage coords (0..100) to SVG viewBox (400 x 440)
    const cx = church.x * 4, cy = church.y * 4.4;
    const ox = origin.x * 4, oy = origin.y * 4.4;
    const dx = dest.x * 4, dy = dest.y * 4.4;

    const churchToOriginPath = `M ${cx} ${cy} Q ${(cx + ox) / 2 - 26} ${(cy + oy) / 2} ${ox} ${oy}`;
    const cidadeNovaToSaoJoaoPath = `M ${ox} ${oy} C ${ox + 70} ${oy + 12}, ${dx - 75} ${dy - 26}, ${dx} ${dy}`;
    const routePathId = `routeCidadeNovaSaoJoao_${animSeed}`;

    return `
    <svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="araguainaPaper" cx="50%" cy="46%" r="64%">
          <stop offset="0%" stop-color="#f7eed9"/>
          <stop offset="100%" stop-color="#dfcaa2"/>
        </radialGradient>
        <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Antique Parchment City Map Base -->
      <rect width="400" height="440" fill="url(#araguainaPaper)"/>

      <!-- Subtle Vintage City Blocks & Avenues of Araguaína -->
      <g stroke="#c7b084" stroke-width="1" fill="none" opacity="0.62">
        <!-- Main Avenues (BR-153 / Av. Cônego João Lima / Filadélfia feel) -->
        <path d="M 18 40 C 120 120, 210 220, 386 382" stroke="#bfa474" stroke-width="3.2"/>
        <path d="M 28 386 C 140 310, 235 245, 376 112" stroke="#bfa474" stroke-width="2.6"/>
        <path d="M 60 20 L 145 430" stroke-width="1.6"/>
        <path d="M 235 16 L 285 430" stroke-width="1.6"/>
        <path d="M 12 205 Q 190 190 392 220" stroke-width="1.8"/>
        <path d="M 20 312 Q 205 296 390 326" stroke-width="1.5"/>
        <!-- Neighborhood fine grid strokes -->
        <line x1="65" y1="265" x2="150" y2="265"/>
        <line x1="65" y1="290" x2="150" y2="290"/>
        <line x1="70" y1="338" x2="155" y2="338"/>
        <line x1="252" y1="172" x2="345" y2="172"/>
        <line x1="252" y1="200" x2="348" y2="200"/>
        <line x1="258" y1="232" x2="352" y2="232"/>
      </g>

      <!-- Stylized Lago Azul / Rio Lontra (Water touch in Araguaína) -->
      <path d="M 392 28 C 350 74, 336 105, 294 122 C 266 132, 238 118, 206 138 C 184 152, 178 170, 152 178" stroke="#9db9b8" stroke-width="10" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M 392 28 C 350 74, 336 105, 294 122 C 266 132, 238 118, 206 138 C 184 152, 178 170, 152 178" stroke="#c8dedc" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>

      <!-- Green Watercolor Park Patch (Parque Cimba / Áreas verdes) -->
      <ellipse cx="186" cy="252" rx="34" ry="20" fill="#b7c69d" opacity="0.46"/>
      <ellipse cx="322" cy="316" rx="28" ry="18" fill="#b7c69d" opacity="0.38"/>

      <!-- Subtle Vintage Neighborhood Labels -->
      <g font-family="Cormorant Garamond, Georgia, serif" font-style="italic" fill="#8b6f47" opacity="0.75">
        <text x="186" y="256" text-anchor="middle" font-size="9.5">Parque Cimba</text>
        <text x="294" y="108" text-anchor="middle" font-size="9">Via Lago</text>
        <text x="98" y="346" text-anchor="middle" font-size="10.5" font-weight="600" fill="#6f4d35">CIDADE NOVA</text>
        <text x="308" y="242" text-anchor="middle" font-size="10.5" font-weight="600" fill="#6f4d35">BAIRRO SÃO JOÃO</text>
      </g>

      <!-- Vintage Map Title Cartouche (top right) -->
      <g transform="translate(262, 16)">
        <rect x="0" y="0" width="122" height="36" rx="4" fill="rgba(249, 240, 220, 0.85)" stroke="#b38e52" stroke-width="1"/>
        <text x="61" y="16" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="11.5" font-weight="600" fill="#6a1d32">Araguaína</text>
        <text x="61" y="29" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="8.5" letter-spacing="2.2" fill="#7d6041">TOCANTINS</text>
      </g>

      <!-- Ornate Compass Rose (bottom right) -->
      <g transform="translate(348, 386)" opacity="0.76">
        <circle cx="0" cy="0" r="22" stroke="#8a6839" stroke-width="1" fill="none"/>
        <circle cx="0" cy="0" r="17" stroke="#8a6839" stroke-width="0.6" stroke-dasharray="2 2" fill="none"/>
        <polygon points="0,-22 3.8,-3.8 22,0 3.8,3.8 0,22 -3.8,3.8 -22,0 -3.8,-3.8" fill="#9a743e"/>
        <polygon points="0,-22 3.8,-3.8 0,0" fill="#6a1d32"/>
        <text x="0" y="-25" text-anchor="middle" font-size="7.5" font-family="Cormorant Garamond, serif" font-weight="700" fill="#6a1d32">N</text>
      </g>

      <!-- STEP 1: Soft Golden Dotted Memory Line (Igreja -> Cidade Nova) -->
      <path d="${churchToOriginPath}" stroke="#b8893c" stroke-width="2" stroke-dasharray="4 5" fill="none" opacity="0.78" class="route-memory-line"/>

      <!-- STEP 2: ENCHANTED ANIMATED ROUTE (Cidade Nova -> Bairro São João / Shake Mix) -->
      <!-- Soft golden halo behind route -->
      <path d="${cidadeNovaToSaoJoaoPath}" stroke="#f2c46d" stroke-width="6.5" stroke-linecap="round" fill="none" opacity="0.38" filter="url(#routeGlow)" class="route-draw-glow"/>
      <!-- Animated crimson-gold path drawing itself -->
      <path id="${routePathId}" d="${cidadeNovaToSaoJoaoPath}" stroke="#9b1f3b" stroke-width="2.8" stroke-dasharray="7 5" stroke-linecap="round" fill="none" class="route-draw-main"/>

      <!-- Animated Glowing Heart Traveler moving from Cidade Nova -> Bairro São João (Shake Mix) -->
      <g filter="url(#routeGlow)">
        <circle r="11" fill="#ffe19c" opacity="0.55">
          <animateMotion dur="4.2s" repeatCount="indefinite" rotate="auto">
            <mpath href="#${routePathId}"/>
          </animateMotion>
        </circle>
        <g>
          <path d="M 0 5 C 0 5, -7 0, -7 -4 C -7 -6.4, -5.2 -8, -3 -8 C -1.5 -8, -0.5 -7.2, 0 -6.2 C 0.5 -7.2, 1.5 -8, 3 -8 C 5.2 -8, 7 -6.4, 7 -4 C 7 0, 0 5, 0 5 Z" fill="#a81d3e" stroke="#fff2cf" stroke-width="1.1"/>
          <animateMotion dur="4.2s" repeatCount="indefinite">
            <mpath href="#${routePathId}"/>
          </animateMotion>
        </g>
      </g>
    </svg>`;
  }

  /**
   * 6. Twilight River Bridge & Streetlamp Scene ("As promessas")
   */
  function padlockBridgeScene() {
    const miniLockColors = ['#9c2c46', '#c99b49', '#4c678a', '#b55666', '#8d6596', '#d6b267'];
    let miniLocks = '';
    for (let i = 0; i < 16; i++) {
      const x = 18 + i * 24;
      if (x > 142 && x < 258) continue;
      const col = miniLockColors[i % miniLockColors.length];
      const yTop = 445 + (i % 3) * 10;
      const yBot = 584 + (i % 2) * 8;
      miniLocks += `
        <g opacity="0.62">
          <path d="M${x + 2} ${yTop} A 4 4 0 0 1 ${x + 10} ${yTop}" stroke="#b8a898" stroke-width="1.4" fill="none"/>
          <rect x="${x}" y="${yTop}" width="12" height="12" rx="3" fill="${col}"/>
        </g>
        <g opacity="0.52">
          <path d="M${x + 2} ${yBot} A 4 4 0 0 1 ${x + 10} ${yBot}" stroke="#9a8b7d" stroke-width="1.3" fill="none"/>
          <rect x="${x}" y="${yBot}" width="12" height="11" rx="3" fill="${miniLockColors[(i + 2) % miniLockColors.length]}"/>
        </g>`;
    }

    return `
    <svg viewBox="0 0 400 660" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="nightBridgeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#141a35"/>
          <stop offset="28%" stop-color="#2e2a54"/>
          <stop offset="44%" stop-color="#8b5e7c"/>
          <stop offset="53%" stop-color="#e3a688"/>
          <stop offset="60%" stop-color="#694d78"/>
          <stop offset="76%" stop-color="#35254d"/>
          <stop offset="100%" stop-color="#171226"/>
        </linearGradient>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff4c4" stop-opacity="0.95"/>
          <stop offset="42%" stop-color="#ffdc94" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#ffdc94" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fff6d6" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#fff6d6" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <rect width="400" height="660" fill="url(#nightBridgeSky)"/>
      <g fill="#fff6db">
        <circle cx="48" cy="48" r="1.2" opacity="0.8"/>
        <circle cx="104" cy="72" r="1" opacity="0.6"/>
        <circle cx="164" cy="42" r="1.4" opacity="0.85"/>
        <circle cx="242" cy="56" r="1" opacity="0.65"/>
        <circle cx="332" cy="46" r="1.3" opacity="0.8"/>
        <circle cx="362" cy="96" r="1.1" opacity="0.7"/>
        <circle cx="88" cy="144" r="1" opacity="0.5"/>
      </g>
      <circle cx="304" cy="154" r="24" fill="url(#moonGlow)"/>
      <path d="M308 140 A 13 13 0 1 0 318 162 A 10 10 0 1 1 308 140 Z" fill="#fff3cc"/>
      <path d="M0 320 L38 320 L48 286 L58 320 L74 320 L74 294 L106 294 L106 270 L114 270 L114 278 L122 278 L122 270 L130 270 L130 320 L166 320 L174 282 L182 320 L226 320 L226 286 L236 276 L246 286 L246 258 L254 244 L262 258 L262 320 L292 320 L296 298 C306 282, 326 282, 336 298 L340 320 L400 320 L400 342 L0 342 Z" fill="#2c2444"/>
      <circle cx="254" cy="274" r="4" fill="#ffe4a4" opacity="0.85"/>
      <g fill="#ffdf9e" opacity="0.72">
        <circle cx="62" cy="332" r="2.2"/><circle cx="118" cy="330" r="2.4"/><circle cx="188" cy="332" r="2"/>
        <circle cx="252" cy="330" r="2.5"/><circle cx="316" cy="332" r="2.2"/><circle cx="366" cy="330" r="2"/>
      </g>
      <path d="M0 344 L176 344 L176 370 L162 370 A 22 20 0 0 0 118 370 L102 370 A 22 20 0 0 0 58 370 L42 370 A 22 20 0 0 0 0 370 Z" fill="#3a2c54"/>
      <g stroke="#f5cfa4" stroke-linecap="round" opacity="0.34">
        <line x1="210" y1="358" x2="290" y2="358" stroke-width="2"/>
        <line x1="175" y1="376" x2="320" y2="376" stroke-width="1.6"/>
        <line x1="230" y1="398" x2="345" y2="398" stroke-width="1.4"/>
        <line x1="90" y1="414" x2="180" y2="414" stroke-width="1.2"/>
      </g>
      <g fill="#f6eff8" opacity="0.92">
        <path d="M242 364 C248 364, 256 361, 259 354 C261 349, 257 346, 255 349 C254 351, 256 355, 252 357 C246 356, 238 358, 236 364 Z"/>
        <path d="M294 364 C288 364, 280 361, 277 354 C275 349, 279 346, 281 349 C282 351, 280 355, 284 357 C290 356, 298 358, 300 364 Z"/>
      </g>
      <rect x="0" y="424" width="400" height="236" fill="#181326" opacity="0.58"/>
      <rect x="0" y="420" width="400" height="12" fill="#231c33" stroke="#473b5e" stroke-width="1"/>
      <rect x="0" y="446" width="400" height="5" fill="#1c162b"/>
      <rect x="0" y="596" width="400" height="8" fill="#1a1428"/>
      <g stroke="#29223a" stroke-width="4.5">
        <line x1="28" y1="432" x2="28" y2="660"/><line x1="68" y1="432" x2="68" y2="660"/>
        <line x1="108" y1="432" x2="108" y2="660"/><line x1="148" y1="432" x2="148" y2="660"/>
        <line x1="200" y1="432" x2="200" y2="660"/><line x1="252" y1="432" x2="252" y2="660"/>
        <line x1="292" y1="432" x2="292" y2="660"/><line x1="332" y1="432" x2="332" y2="660"/>
        <line x1="372" y1="432" x2="372" y2="660"/>
      </g>
      ${miniLocks}
      <g>
        <circle cx="52" cy="252" r="76" fill="url(#lampGlow)"/>
        <rect x="46" y="294" width="12" height="366" fill="#191322"/>
        <polygon points="34,234 70,234 62,282 42,282" fill="#fff0be" stroke="#241c2f" stroke-width="2.5"/>
        <path d="M28 234 Q 52 214 76 234 Z" fill="#20182b"/>
        <circle cx="52" cy="216" r="4" fill="#20182b"/>
        <rect x="38" y="282" width="28" height="12" rx="2" fill="#20182b"/>
        <path d="M52 620 C36 560, 68 500, 48 440 C38 390, 62 340, 50 302" stroke="#284231" stroke-width="2.2" fill="none"/>
        <circle cx="44" cy="368" r="5" fill="#9c2139"/>
        <circle cx="59" cy="422" r="5.5" fill="#b52a45"/>
        <circle cx="43" cy="488" r="5" fill="#9c2139"/>
        <circle cx="58" cy="552" r="5.5" fill="#b52a45"/>
      </g>
    </svg>`;
  }

  function goldenHeartPadlockSvg(initials = 'F ♥ M', dateText = '23.12.2022') {
    return `
    <svg viewBox="0 0 140 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shackleMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#8b8894"/>
          <stop offset="40%" stop-color="#ece8f2"/>
          <stop offset="70%" stop-color="#a29dab"/>
          <stop offset="100%" stop-color="#6e6b78"/>
        </linearGradient>
        <linearGradient id="goldHeartGrad" x1="0.15" y1="0.1" x2="0.85" y2="0.95">
          <stop offset="0%" stop-color="#fce39e"/>
          <stop offset="35%" stop-color="#d8ac55"/>
          <stop offset="72%" stop-color="#b48330"/>
          <stop offset="100%" stop-color="#7c5417"/>
        </linearGradient>
        <linearGradient id="goldRimGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0c0"/>
          <stop offset="100%" stop-color="#8f6420"/>
        </linearGradient>
      </defs>
      <g class="padlock-shackle">
        <path d="M46 72 L46 42 A 24 24 0 0 1 94 42 L94 72" stroke="url(#shackleMetal)" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M46 72 L46 42 A 24 24 0 0 1 94 42 L94 72" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round" fill="none"/>
      </g>
      <path d="M70 148 C70 148, 16 116, 16 82 C16 62, 31 48, 49 48 C60 48, 66 54, 70 61 C74 54, 80 48, 91 48 C109 48, 124 62, 124 82 C124 116, 70 148, 70 148 Z" fill="url(#goldHeartGrad)" stroke="url(#goldRimGrad)" stroke-width="3"/>
      <path d="M70 139 C70 139, 25 111, 25 83 C25 68, 36 57, 50 57 C59 57, 65 62, 70 68 C75 62, 81 57, 90 57 C104 57, 115 68, 115 83 C115 111, 70 139, 70 139 Z" fill="none" stroke="rgba(255, 240, 190, 0.45)" stroke-width="1.2"/>
      <ellipse cx="42" cy="70" rx="10" ry="6" transform="rotate(-32 42 70)" fill="#fff8de" opacity="0.35"/>
      <text x="70" y="92" text-anchor="middle" font-family="Playfair Display, Cormorant Garamond, serif" font-style="italic" font-size="21" font-weight="600" fill="#593a0d">${initials}</text>
      <text x="70" y="109" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="9.5" letter-spacing="1.6" font-weight="600" fill="#6b4814">${dateText}</text>
      <circle cx="70" cy="121" r="4.5" fill="#2e1b06"/>
      <polygon points="67.5,123 72.5,123 73.5,134 66.5,134" fill="#2e1b06"/>
    </svg>`;
  }

  function goldenKeySvg() {
    return `
    <svg viewBox="0 0 60 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="keyGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff0b8"/>
          <stop offset="50%" stop-color="#d4a548"/>
          <stop offset="100%" stop-color="#875d1b"/>
        </linearGradient>
      </defs>
      <path d="M30 38 C30 38, 10 26, 10 15 C10 8, 16 4, 22 4 C26 4, 29 6.5, 30 9 C31 6.5, 34 4, 38 4 C44 4, 50 8, 50 15 C50 26, 30 38, 30 38 Z" stroke="url(#keyGold)" stroke-width="5" fill="none"/>
      <circle cx="30" cy="40" r="4.5" fill="url(#keyGold)"/>
      <rect x="27.5" y="42" width="5" height="44" rx="2" fill="url(#keyGold)"/>
      <rect x="32" y="68" width="11" height="4.5" rx="1.5" fill="url(#keyGold)"/>
      <rect x="32" y="77" width="8" height="4.5" rx="1.5" fill="url(#keyGold)"/>
    </svg>`;
  }

  return {
    cupidEngraving,
    clockTowerScene,
    churchFirstSightScene,
    firstDateMilkshakeScene,
    letterWindowScene,
    whiteDoveSvg,
    romanticPhotoSvg,
    araguainaMapSvg,
    padlockBridgeScene,
    goldenHeartPadlockSvg,
    goldenKeySvg
  };
})();
