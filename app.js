/* ==========================================================================
   NODO DEMO (@nododemo) — Plantilla Interactiva para Restaurante
   Catálogo de Demostración | Menú, Rueda Rotatoria y Reservaciones
   ========================================================================== */

(() => {
  'use strict';

  // 1. LOS 6 PLATOS PRINCIPALES EN LA RUEDA DEL TELÉFONO (INDEX.HTML)
  //    Y EN RECOMENDACIONES DEL CHEF (MENU.HTML) — Catálogo Demo
  const ROTARY_WHEEL_DISHES = [
    {
      digit: '1',
      num: '01',
      shortName: 'Crepa del Puerto',
      title: '01 — Crepa del Puerto',
      description: 'Camarones salteados al vino blanco en salsa cremosa de parmesano y hierbas mediterráneas (disponible también en versión picante suave).',
      price: '$18.50',
      category: 'ESPECIALIDAD SALADA',
      type: 'crepas',
      temp: 'SALSA CREMOSA & HIERBAS FINAS',
      foldName: 'Crepa del Puerto Clásica / Picante',
      pairing: 'Maridaje sugerido: Copa de Vino Blanco de la Casa',
      bars: [0.20, 0.96, 0.82],
      foldRotation: 0,
      foldPath: 'M32 32 L56 18 A28 28 0 0 1 56 46 Z',
      accentColor: '#C88A3B',
      image: 'https://images.unsplash.com/photo-1610636056460-fd6aefd8cdf1?auto=format&fit=crop&w=1400&q=82',
      thumb: 'https://images.unsplash.com/photo-1610636056460-fd6aefd8cdf1?auto=format&fit=crop&w=400&q=80'
    },
    {
      digit: '2',
      num: '02',
      shortName: 'Crepa Braseada BBQ',
      title: '02 — Crepa Braseada BBQ',
      description: 'Cerdo deshebrado cocido a fuego lento en reducción cítrica y especias, servido sobre ensalada fresca de col, queso mozzarella y glaseado ahumado.',
      price: '$15.50',
      category: 'ESPECIALIDAD SALADA',
      type: 'crepas',
      temp: 'COCCIÓN LENTA • GLASEADO AHUMADO',
      foldName: 'Ensalada de Col, Mozzarella & BBQ',
      pairing: 'También disponible en versión Res Gratinada: $16.00',
      bars: [0.38, 0.95, 0.86],
      foldRotation: 45,
      foldPath: 'M16 16 H48 V48 H16 Z',
      accentColor: '#A65A3A',
      image: 'https://images.unsplash.com/photo-1696153660482-2a18ddcc4af4?auto=format&fit=crop&w=1400&q=82',
      thumb: 'https://images.unsplash.com/photo-1696153660482-2a18ddcc4af4?auto=format&fit=crop&w=400&q=80'
    },
    {
      digit: '3',
      num: '03',
      shortName: 'Crepa Dorada Cítrica',
      title: '03 — Crepa Dorada de Cítricos',
      description: 'Crema batida de queso mascarpone, reducción tibia de naranja caramelizada con toque de licor y helado artesanal de vainilla.',
      price: '$12.50',
      category: 'POSTRES & DULCES',
      type: 'crepas',
      temp: 'REDUCCIÓN DE NARANJA & HELADO',
      foldName: 'Incluye Helado Vainilla o Cacao',
      pairing: 'También versión Frutos Rojos & Crumble: $12.50',
      bars: [0.94, 0.22, 0.80],
      foldRotation: 90,
      foldPath: 'M32 10 L54 48 H10 Z',
      accentColor: '#C88A3B',
      image: 'https://images.unsplash.com/photo-1637036124732-cb0fab13bb15?auto=format&fit=crop&w=1400&q=82',
      thumb: 'https://images.unsplash.com/photo-1637036124732-cb0fab13bb15?auto=format&fit=crop&w=400&q=80'
    },
    {
      digit: '4',
      num: '04',
      shortName: 'Tagliatelle Parmesano',
      title: '04 — Tagliatelle al Parmesano',
      description: 'Pasta artesanal a elegir (Tagliatelle, Spaghetti o Rigatoni) envuelta en salsa cremosa de queso parmesano añejado y pimienta recién molida.',
      price: '$17.00',
      category: 'PASTAS ARTESANALES',
      type: 'pastas',
      temp: 'TAGLIATELLE • SPAGHETTI • RIGATONI',
      foldName: 'Salsa Cremosa de Parmesano',
      pairing: 'Clásica: $13.00 | Con Pollo: $15.00 | Con Camarón: $17.00',
      bars: [0.18, 0.94, 0.74],
      foldRotation: 135,
      foldPath: 'M32 32 L52 12 A28 28 0 0 1 58 38 Z',
      accentColor: '#5E7153',
      image: 'https://images.unsplash.com/photo-1751182471056-ecd29a41f339?auto=format&fit=crop&w=1400&q=82',
      thumb: 'https://images.unsplash.com/photo-1751182471056-ecd29a41f339?auto=format&fit=crop&w=400&q=80'
    },
    {
      digit: '5',
      num: '05',
      shortName: 'Burger Ahumada',
      title: '05 — Burger Ahumada de la Casa',
      description: 'Carne a la parrilla en pan brioche tostado, tocino crujiente, queso fundido, hongos salteados, cebolla caramelizada y aderezo ahumado de la casa.',
      price: '$15.00',
      category: 'BURGERS DE AUTOR',
      type: 'hamburguesas',
      temp: 'PAN BRIOCHE • TOCINO & HONGOS',
      foldName: 'Aderezo Ahumado & Salsa BBQ',
      pairing: 'Incluye 1 acompañante: Papas rústicas, Papas fritas o Ensalada',
      bars: [0.26, 0.96, 0.90],
      foldRotation: 180,
      foldPath: 'M14 20 L32 34 L50 20 V46 H14 Z',
      accentColor: '#7A2E3A',
      image: 'https://images.unsplash.com/photo-1661667064032-901dbc46f1d2?auto=format&fit=crop&w=1400&q=82',
      thumb: 'https://images.unsplash.com/photo-1661667064032-901dbc46f1d2?auto=format&fit=crop&w=400&q=80'
    },
    {
      digit: '6',
      num: '06',
      shortName: 'Waffle & Pollo Dorado',
      title: '06 — Waffle & Pollo Crujiente',
      description: 'Tiras de pollo crujiente sobre waffle recién horneado, acompañado de papas doradas, ensalada cremosa de col y miel cítrica de naranja.',
      price: '$14.50',
      category: 'ESPECIALES DE LA CASA',
      type: 'platos-fuertes',
      temp: 'RECETA DE LA CASA • CRUJIENTE',
      foldName: 'Waffle Artesanal & Miel Cítrica',
      pairing: 'También disponible Waffle Salado Gratinado: $16.00',
      bars: [0.55, 0.92, 0.95],
      foldRotation: 225,
      foldPath: 'M32 8 A24 24 0 0 1 32 56 Z',
      accentColor: '#7A2E3A',
      image: 'https://images.unsplash.com/photo-1664192579012-1e98c2ddd779?auto=format&fit=crop&w=1400&q=82',
      thumb: 'https://images.unsplash.com/photo-1664192579012-1e98c2ddd779?auto=format&fit=crop&w=400&q=80'
    }
  ];

  // 2. PLATOS PRINCIPALES CON IMAGEN EN MENU.HTML (Catálogo Demo)
  const FULL_MAIN_MENU = [
    // --- CREPAS PRINCIPALES ---
    {
      num: '01',
      title: 'Crepa del Puerto',
      description: 'Camarones salteados al vino blanco en salsa cremosa de parmesano y hierbas mediterráneas, o en salsa cremosa picante suave.',
      price: '$18.50',
      category: 'ESPECIALIDAD SALADA',
      type: 'crepas',
      temp: 'CAMARONES SALTEADOS',
      foldName: 'Salsa Parmesano o Picante Suave',
      pairing: 'Especialidad insignia del mar',
      bars: [0.20, 0.96, 0.82],
      foldRotation: 0,
      foldPath: 'M32 32 L56 18 A28 28 0 0 1 56 46 Z',
      accentColor: '#C88A3B',
      image: 'https://images.unsplash.com/photo-1610636056460-fd6aefd8cdf1?auto=format&fit=crop&w=900&q=80'
    },
    {
      num: '02',
      title: 'Crepa Braseada BBQ',
      description: 'Cerdo deshebrado en reducción cítrica y especias, servido sobre ensalada fresca de col, mozzarella fundida y salsa BBQ artesanal.',
      price: '$15.50',
      category: 'ESPECIALIDAD SALADA',
      type: 'crepas',
      temp: 'COCCIÓN LENTA & BBQ',
      foldName: 'Reducción Cítrica & Especias',
      pairing: 'Más opciones saladas en la Carta Completa',
      bars: [0.38, 0.95, 0.86],
      foldRotation: 30,
      foldPath: 'M16 16 H48 V48 H16 Z',
      accentColor: '#A65A3A',
      image: 'https://images.unsplash.com/photo-1696153660482-2a18ddcc4af4?auto=format&fit=crop&w=900&q=80'
    },
    {
      num: '03',
      title: 'Crepa Dorada de Cítricos & Berries',
      description: 'Rellena de queso mascarpone con reducción tibia de naranja caramelizada o compota de frutos rojos y crumble. Incluye helado.',
      price: '$12.50',
      category: 'POSTRES & DULCES',
      type: 'crepas',
      temp: 'INCLUYE HELADO VAINILLA / CACAO',
      foldName: 'Naranja Caramelizada o Frutos Rojos',
      pairing: 'Variedad de sabores dulces en la Carta',
      bars: [0.94, 0.22, 0.82],
      foldRotation: 90,
      foldPath: 'M32 32 L56 18 A28 28 0 0 1 56 46 Z',
      accentColor: '#C88A3B',
      image: 'https://images.unsplash.com/photo-1637036124732-cb0fab13bb15?auto=format&fit=crop&w=900&q=80'
    },

    // --- BURGERS & ESPECIALES DE LA CASA ---
    {
      num: '04',
      title: 'Burger Doble Brasa',
      description: 'Cerdo braseado a fuego lento, carne de res a la parrilla, tocino crujiente, queso cheddar fundido, cebolla caramelizada y BBQ.',
      price: '$16.50',
      category: 'BURGERS DE AUTOR',
      type: 'hamburguesas',
      temp: 'DOBLE PROTEÍNA • CON ACOMPAÑANTE',
      foldName: 'Papas rústicas, fritas o ensalada',
      pairing: 'También Burger Ahumada de la Casa: $15.00',
      bars: [0.32, 0.98, 0.92],
      foldRotation: 90,
      foldPath: 'M32 10 L54 48 H10 Z',
      accentColor: '#A65A3A',
      image: 'https://images.unsplash.com/photo-1661667064032-901dbc46f1d2?auto=format&fit=crop&w=900&q=80'
    },
    {
      num: '05',
      title: 'Burger Ahumada de la Casa',
      description: 'Carne de res a la parrilla, tocino, queso fundido, champiñones salteados, lechuga fresca, cebolla caramelizada y aderezo ahumado.',
      price: '$15.00',
      category: 'BURGERS DE AUTOR',
      type: 'hamburguesas',
      temp: 'PAN BRIOCHE • TOCINO & HONGOS',
      foldName: 'Elige 1 acompañante incluido',
      pairing: 'Papas fritas, Papas rústicas o Ensalada',
      bars: [0.24, 0.96, 0.90],
      foldRotation: 180,
      foldPath: 'M32 10 L54 48 H10 Z',
      accentColor: '#7A2E3A',
      image: 'https://images.unsplash.com/photo-1695924428716-0b09d79add5c?auto=format&fit=crop&w=900&q=80'
    },
    {
      num: '06',
      title: 'Waffle & Pollo Crujiente',
      description: 'Tiras de pollo dorado sobre waffle artesanal con papas fritas, ensalada de col y miel cítrica ($14.50) o Waffle Salado Gratinado ($16.00).',
      price: '$14.50',
      category: 'ESPECIALES DE LA CASA',
      type: 'hamburguesas',
      temp: 'RECETA DE LA CASA',
      foldName: 'Waffle & Pollo o Waffle Gratinado',
      pairing: 'Waffle Gratinado: $16.00 | Tiras Crujientes: $13.00',
      bars: [0.48, 0.92, 0.95],
      foldRotation: 225,
      foldPath: 'M16 16 H48 V48 H16 Z',
      accentColor: '#C88A3B',
      image: 'https://images.unsplash.com/photo-1664192579012-1e98c2ddd779?auto=format&fit=crop&w=900&q=80'
    },

    // --- PASTAS & DESAYUNOS PRINCIPALES ---
    {
      num: '07',
      title: 'Tagliatelle al Parmesano',
      description: 'Elige Tagliatelle, Spaghetti o Rigatoni bañado en nuestra salsa cremosa de parmesano. Clásica $13, Pollo $15, Camarón $17.',
      price: '$15.00',
      category: 'PASTAS ARTESANALES',
      type: 'pastas',
      temp: 'TAGLIATELLE • SPAGHETTI • RIGATONI',
      foldName: 'Salsa Parmesano de la Casa',
      pairing: 'También Al Pesto de Albahaca y Nueces: $13.00 / $15.00',
      bars: [0.16, 0.96, 0.76],
      foldRotation: 45,
      foldPath: 'M32 8 A24 24 0 0 1 32 56 Z',
      accentColor: '#5E7153',
      image: 'https://images.unsplash.com/photo-1751182471056-ecd29a41f339?auto=format&fit=crop&w=900&q=80'
    },
    {
      num: '08',
      title: 'Brunch Benedictino del Jardín',
      description: 'Huevos pochados con salsa holandesa tibia sobre base artesanal de hierbas gratinada con queso, tocino, arúgula y tomates cherry.',
      price: '$14.50',
      category: 'BRUNCH TODO EL DÍA',
      type: 'desayunos',
      temp: 'DISPONIBLE TODO EL DÍA',
      foldName: 'Salsa Holandesa & Hierbas',
      pairing: 'Disponible en pan brioche, crepa o waffle: $14.50',
      bars: [0.18, 0.95, 0.84],
      foldRotation: 135,
      foldPath: 'M14 20 L32 34 L50 20 V46 H14 Z',
      accentColor: '#C88A3B',
      image: 'https://images.unsplash.com/photo-1722068117281-b401dd25d4d7?auto=format&fit=crop&w=900&q=80'
    },
    {
      num: '09',
      title: 'Brioche Dorado & Frutos del Bosque',
      description: 'Pan brioche artesanal sellado a la mantequilla con compota tibia de frutos rojos ($11.50) o Desayuno de la Casa de huevo, jamón y queso ($13.50).',
      price: '$11.50',
      category: 'BRUNCH TODO EL DÍA',
      type: 'desayunos',
      temp: 'PAN BRIOCHE & COMPOTA DE FRUTOS',
      foldName: 'Desayunos de la Casa',
      pairing: 'Sandwich Mañanero de la Casa: $14.00',
      bars: [0.85, 0.30, 0.80],
      foldRotation: 180,
      foldPath: 'M32 32 L56 18 A28 28 0 0 1 56 46 Z',
      accentColor: '#7A2E3A',
      image: 'https://images.unsplash.com/photo-1768224949380-59e6ea75038c?auto=format&fit=crop&w=900&q=80'
    }
  ];

  // Angular separation along the giant half-circle rotary telephone arc
  const STEP_ANGLE_DEG = 40;

  let currentActiveFloat = 0;
  let currentDiscreteIndex = -1;
  let isDraggingDial = false;

  let stageMetrics = {
    stageW: 1280,
    stageH: 800,
    wheelCx: -40,
    wheelCy: 420,
    orbitRadiusPx: 365,
    holeSizePx: 154
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. RESILIENT INLINE SVG CULINARY ILLUSTRATION FALLBACK (IF OFFLINE)
     ------------------------------------------------------------------------ */
  function createFallbackCrepeSvgDataUri(dish) {
    const accent = dish.accentColor || '#C88A3B';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
      <defs>
        <radialGradient id="bg" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#2E2728"/>
          <stop offset="100%" stop-color="#181415"/>
        </radialGradient>
        <radialGradient id="crepe" cx="45%" cy="42%" r="55%">
          <stop offset="0%" stop-color="#F5D393"/>
          <stop offset="65%" stop-color="#C88A3B"/>
          <stop offset="100%" stop-color="#8C561B"/>
        </radialGradient>
      </defs>
      <rect width="600" height="400" fill="url(#bg)"/>
      <circle cx="300" cy="200" r="158" fill="#F9F6F0" stroke="#E5DEC9" stroke-width="6"/>
      <circle cx="300" cy="200" r="118" fill="url(#crepe)" opacity="0.92"/>
      <path d="M 300 200 L 415 130 A 132 132 0 0 1 415 270 Z" fill="#F9F6F0" fill-opacity="0.22" stroke="#F9F6F0" stroke-width="2"/>
      <circle cx="335" cy="185" r="18" fill="${accent}"/>
      <circle cx="362" cy="212" r="12" fill="#7A2E3A"/>
      <circle cx="315" cy="222" r="10" fill="#5E7153"/>
      <text x="300" y="382" fill="#F9F6F0" font-family="Georgia, serif" font-size="16" text-anchor="middle" letter-spacing="2">${dish.title}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  /* ------------------------------------------------------------------------
     1. SUBTLE TACTILE WEB AUDIO ROTARY CLICK (On Direct User Drag/Click)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  function playRotaryTick(freq = 680, gainVal = 0.022) {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.026);

      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.026);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.028);
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     2. BUILD GIANT HALF-CIRCLE TELEPHONE, 6 CIRCLES & FULL-SECTION BG SLIDES
     ------------------------------------------------------------------------ */
  function buildDishCircleMarkup(dish, index) {
    const priorityAttr = index > 0 ? 'fetchpriority="low"' : '';

    return `
      <div class="circle-compact-view">
        <img
          class="circle-compact-img"
          src="${dish.thumb}"
          alt="${dish.shortName}"
          loading="lazy"
          ${priorityAttr}
          width="180"
          height="180"
        />
        <div class="circle-compact-overlay" aria-hidden="true"></div>
        <span class="circle-compact-number">${dish.digit}</span>

        <div class="circle-compact-info">
          <span class="circle-compact-title">${dish.shortName}</span>
          <span class="circle-compact-price">${dish.price}</span>
        </div>
      </div>
    `;
  }

  function buildRotaryTelephoneDial() {
    const maskCutouts = document.getElementById('mask-cutout-circles');
    const wheelHoleBezels = document.getElementById('wheel-hole-bezels');
    const circlesOrbitLayer = document.getElementById('rotary-circles-orbit-layer');
    const bgSlidesContainer = document.getElementById('dial-bg-slides');
    const mobileDialSelector = document.getElementById('mobile-dial-selector');

    const heroImg = document.getElementById('hero-crepe-img');
    if (heroImg) {
      heroImg.addEventListener('error', () => {
        heroImg.src = createFallbackCrepeSvgDataUri(ROTARY_WHEEL_DISHES[0]);
      }, { once: true });
    }

    if (!maskCutouts || !wheelHoleBezels || !circlesOrbitLayer) return;

    const maskFrag = document.createDocumentFragment();
    const bezelsFrag = document.createDocumentFragment();
    const circlesFrag = document.createDocumentFragment();
    const bgSlidesFrag = document.createDocumentFragment();
    const mobilePillsFrag = document.createDocumentFragment();

    const svgHoleRadiusOrbit = 186;
    const svgHoleCutoutR = 38;

    ROTARY_WHEEL_DISHES.forEach((dish, index) => {
      const angleDeg = -index * STEP_ANGLE_DEG;
      const angleRad = (angleDeg * Math.PI) / 180;

      const svgCx = 250 + svgHoleRadiusOrbit * Math.cos(angleRad);
      const svgCy = 250 + svgHoleRadiusOrbit * Math.sin(angleRad);

      const maskCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      maskCircle.setAttribute('cx', svgCx.toFixed(2));
      maskCircle.setAttribute('cy', svgCy.toFixed(2));
      maskCircle.setAttribute('r', String(svgHoleCutoutR));
      maskFrag.appendChild(maskCircle);

      const bezelCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      bezelCircle.setAttribute('cx', svgCx.toFixed(2));
      bezelCircle.setAttribute('cy', svgCy.toFixed(2));
      bezelCircle.setAttribute('r', String(svgHoleCutoutR + 1.8));
      bezelCircle.setAttribute('fill', 'none');
      bezelCircle.setAttribute('stroke', '#C88A3B');
      bezelCircle.setAttribute('stroke-opacity', '0.9');
      bezelCircle.setAttribute('stroke-width', '3');
      bezelsFrag.appendChild(bezelCircle);

      const circleArticle = document.createElement('article');
      circleArticle.className = 'rotary-dish-circle';
      circleArticle.setAttribute('data-circle-index', String(index));
      circleArticle.setAttribute('role', 'listitem');
      circleArticle.setAttribute('aria-label', dish.title);
      circleArticle.innerHTML = buildDishCircleMarkup(dish, index);

      circleArticle.querySelectorAll('img').forEach((imgEl) => {
        imgEl.addEventListener('error', () => {
          imgEl.src = createFallbackCrepeSvgDataUri(dish);
        }, { once: true });
      });

      circlesFrag.appendChild(circleArticle);

      if (bgSlidesContainer) {
        const bgImg = document.createElement('img');
        bgImg.className = `dial-bg-photo ${index === 0 ? 'is-active' : ''}`;
        bgImg.src = dish.image;
        bgImg.alt = `${dish.title} — ${dish.description}`;
        bgImg.width = 1400;
        bgImg.height = 900;
        bgImg.loading = 'lazy';
        if (index > 0) {
          bgImg.setAttribute('fetchpriority', 'low');
        }
        bgImg.setAttribute('data-bg-index', String(index));
        bgImg.addEventListener('error', () => {
          bgImg.src = createFallbackCrepeSvgDataUri(dish);
        }, { once: true });
        bgSlidesFrag.appendChild(bgImg);
      }

      if (mobileDialSelector) {
        const pillBtn = document.createElement('button');
        pillBtn.type = 'button';
        pillBtn.className = `mobile-dial-pill ${index === 0 ? 'is-active' : ''}`;
        pillBtn.setAttribute('role', 'tab');
        pillBtn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        pillBtn.setAttribute('aria-label', dish.title);
        pillBtn.innerHTML = `<img src="${dish.thumb}" alt="${dish.shortName}" loading="lazy" width="52" height="52" /><span>${dish.digit}</span>`;
        const pillImg = pillBtn.querySelector('img');
        if (pillImg) {
          pillImg.addEventListener('error', () => {
            pillImg.src = createFallbackCrepeSvgDataUri(dish);
          }, { once: true });
        }
        pillBtn.addEventListener('click', () => {
          playRotaryTick(840, 0.03);
          scrollToDishIndex(index);
        });
        mobilePillsFrag.appendChild(pillBtn);
      }
    });

    maskCutouts.replaceChildren(maskFrag);
    wheelHoleBezels.replaceChildren(bezelsFrag);
    circlesOrbitLayer.replaceChildren(circlesFrag);
    if (bgSlidesContainer) {
      bgSlidesContainer.replaceChildren(bgSlidesFrag);
    }
    if (mobileDialSelector) {
      mobileDialSelector.replaceChildren(mobilePillsFrag);
    }
  }

  /* ------------------------------------------------------------------------
     3. UPDATE FULL-SECTION BACKGROUND INFORMATION WHEN ACTIVE DISH CHANGES
     ------------------------------------------------------------------------ */
  function updateSectionBackgroundDishInfo(index) {
    const dish = ROTARY_WHEEL_DISHES[index];
    if (!dish) return;

    document.querySelectorAll('.dial-bg-photo').forEach((img, i) => {
      img.classList.toggle('is-active', i === index);
    });

    document.querySelectorAll('.mobile-dial-pill').forEach((pill, i) => {
      const isCurrent = i === index;
      pill.classList.toggle('is-active', isCurrent);
      pill.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });

    const numEl = document.getElementById('bg-info-num');
    const catEl = document.getElementById('bg-info-category');
    const tempEl = document.getElementById('bg-info-temp');
    const titleEl = document.getElementById('bg-info-title');
    const priceEl = document.getElementById('bg-info-price');
    const descEl = document.getElementById('bg-info-desc');
    const foldEl = document.getElementById('bg-info-fold');
    const pairingEl = document.getElementById('bg-info-pairing');
    const foldSvg = document.getElementById('bg-fold-svg');
    const foldPath = document.getElementById('bg-fold-path');

    if (numEl) numEl.textContent = `PLATO ${dish.num} / 06`;
    if (catEl) catEl.textContent = dish.category;
    if (tempEl) tempEl.textContent = dish.temp;
    if (titleEl) titleEl.textContent = dish.title;
    if (priceEl) priceEl.textContent = dish.price;
    if (descEl) descEl.textContent = dish.description;
    if (foldEl) foldEl.textContent = dish.foldName;
    if (pairingEl) pairingEl.textContent = dish.pairing;

    if (foldSvg) {
      foldSvg.style.transform = `rotate(${dish.foldRotation}deg)`;
    }
    if (foldPath) {
      foldPath.setAttribute('d', dish.foldPath);
    }

    dish.bars.forEach((ratio, i) => {
      const barIdx = i + 1;
      const fillEl = document.getElementById(`bg-bar-fill-${barIdx}`);
      const valEl = document.getElementById(`bg-bar-val-${barIdx}`);
      if (fillEl) fillEl.style.transform = `scaleX(${ratio})`;
      if (valEl) valEl.textContent = `${Math.round(ratio * 100)}%`;
    });
  }

  /* ------------------------------------------------------------------------
     4. MEASURE STAGE & ANIMATE CIRCLE EMERGING + FAST DISSOLVE INTO BACKGROUND
     ------------------------------------------------------------------------ */
  function measureRotaryStageMetrics() {
    const stage = document.getElementById('rotary-wheel-stage');
    const assembly = document.getElementById('rotary-phone-assembly');
    if (!stage || !assembly) return;

    const stageRect = stage.getBoundingClientRect();
    const assemblyRect = assembly.getBoundingClientRect();

    const stageW = stageRect.width || window.innerWidth;
    const stageH = stageRect.height || window.innerHeight;
    const wheelW = assemblyRect.width;

    const wheelCx = assemblyRect.left - stageRect.left + wheelW * 0.5;
    const wheelCy = assemblyRect.top - stageRect.top + assemblyRect.height * 0.5;
    const orbitRadiusPx = wheelW * 0.372;
    const holeSizePx = Math.max(124, Math.min(162, wheelW * 0.142));

    stageMetrics = {
      stageW,
      stageH,
      wheelCx,
      wheelCy,
      orbitRadiusPx,
      holeSizePx
    };
  }

  function updateRotaryWheelState(activeFloat, customWheelDeg = null) {
    currentActiveFloat = activeFloat;

    const fingerWheel = document.getElementById('rotary-finger-wheel');
    if (!fingerWheel) return;

    const wheelDeg = customWheelDeg !== null ? customWheelDeg : activeFloat * STEP_ANGLE_DEG;
    fingerWheel.style.transform = `rotate(${wheelDeg.toFixed(2)}deg)`;

    const { stageW, wheelCx, wheelCy, orbitRadiusPx, holeSizePx } = stageMetrics;
    const circles = document.querySelectorAll('.rotary-dish-circle');
    const nearestIndex = Math.max(0, Math.min(ROTARY_WHEEL_DISHES.length - 1, Math.round(activeFloat)));
    const distToNearest = Math.abs(activeFloat - nearestIndex);

    circles.forEach((circleEl, index) => {
      const currentAngleDeg = -index * STEP_ANGLE_DEG + wheelDeg;
      const currentAngleRad = (currentAngleDeg * Math.PI) / 180;
      const holeX = wheelCx + orbitRadiusPx * Math.cos(currentAngleRad);
      const holeY = wheelCy + orbitRadiusPx * Math.sin(currentAngleRad);

      const dist = Math.abs(index - activeFloat);
      const emergeWindow = 0.48;
      const emerge =
        dist < emergeWindow
          ? 0.5 * (1 + Math.cos((dist / emergeWindow) * Math.PI))
          : 0;

      const travelDistancePx = Math.min(115, stageW * 0.1);
      const x = holeX + travelDistancePx * emerge;
      const y = holeY;
      const size = holeSizePx * (1 + emerge * 0.42);

      circleEl.style.left = `${x.toFixed(1)}px`;
      circleEl.style.top = `${y.toFixed(1)}px`;
      circleEl.style.width = `${size.toFixed(1)}px`;
      circleEl.style.height = `${size.toFixed(1)}px`;

      const absAngle = Math.abs(currentAngleDeg);
      const rimVisibility = absAngle > 105 ? 0 : absAngle > 80 ? (105 - absAngle) / 25 : 1;
      const dissolveFactor = Math.pow(Math.max(0, 1 - emerge * 2.45), 1.65);
      const finalOpacity = rimVisibility * dissolveFactor;

      circleEl.style.opacity = finalOpacity.toFixed(3);
      circleEl.style.pointerEvents = finalOpacity > 0.25 ? 'auto' : 'none';
    });

    const bgInfoContent = document.getElementById('dial-bg-info-content');
    if (bgInfoContent) {
      if (window.innerWidth <= 900) {
        bgInfoContent.style.opacity = '1';
        bgInfoContent.style.transform = 'none';
      } else {
        const lockStrength = Math.max(0.88, 1 - distToNearest * 0.25);
        const offsetX = distToNearest * 10;
        bgInfoContent.style.opacity = lockStrength.toFixed(3);
        bgInfoContent.style.transform = `translate3d(${offsetX.toFixed(1)}px, -50%, 0)`;
      }
    }

    if (nearestIndex !== currentDiscreteIndex) {
      currentDiscreteIndex = nearestIndex;
      updateSectionBackgroundDishInfo(nearestIndex);
    }
  }

  /* ------------------------------------------------------------------------
     5. DRAG-TO-ROTATE & CLICK-TO-SELECT ON THE GIANT HALF-WHEEL
     ------------------------------------------------------------------------ */
  function scrollToDishIndex(targetIndex) {
    const dialSection = document.getElementById('dial-section');
    if (!dialSection) {
      updateRotaryWheelState(targetIndex);
      return;
    }

    const sectionTop = dialSection.offsetTop;
    const scrollableDistance = dialSection.offsetHeight - window.innerHeight;
    const pad = 0.04;
    const normalized = pad + (targetIndex / (ROTARY_WHEEL_DISHES.length - 1)) * (1 - 2 * pad);
    const targetScrollY = sectionTop + normalized * scrollableDistance;

    if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined' && !prefersReducedMotion) {
      gsap.to(window, {
        scrollTo: { y: targetScrollY, autoKill: true },
        duration: 0.78,
        ease: 'power3.out'
      });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }

  function initRotaryPhoneDragAndClick() {
    const stage = document.getElementById('rotary-wheel-stage');
    const assembly = document.getElementById('rotary-phone-assembly');
    if (!stage || !assembly) return;

    let startPointerAngle = 0;
    let baseWheelDeg = 0;
    let clickedCircleIndex = null;
    let lastTickStep = 0;

    const getAngleFromCenter = (clientX, clientY) => {
      const rect = assembly.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
    };

    stage.addEventListener('pointerdown', (e) => {
      const circleEl = e.target.closest('.rotary-dish-circle');
      const isWheelHit = e.target.closest('#rotary-phone-assembly');

      if (!circleEl && !isWheelHit) return;

      clickedCircleIndex = circleEl ? Number(circleEl.getAttribute('data-circle-index')) : null;
      isDraggingDial = true;
      startPointerAngle = getAngleFromCenter(e.clientX, e.clientY);
      baseWheelDeg = currentActiveFloat * STEP_ANGLE_DEG;
      lastTickStep = Math.round(baseWheelDeg / 12);
    });

    window.addEventListener('pointermove', (e) => {
      if (!isDraggingDial) return;
      const currentAngle = getAngleFromCenter(e.clientX, e.clientY);
      let delta = currentAngle - startPointerAngle;
      if (delta < -180) delta += 360;
      if (delta > 180) delta -= 360;

      const maxDeg = (ROTARY_WHEEL_DISHES.length - 1) * STEP_ANGLE_DEG;
      const nextWheelDeg = Math.max(0, Math.min(maxDeg, baseWheelDeg + delta));
      const approxFloat = nextWheelDeg / STEP_ANGLE_DEG;

      const tickStep = Math.round(nextWheelDeg / 12);
      if (tickStep !== lastTickStep) {
        lastTickStep = tickStep;
        playRotaryTick(640, 0.02);
      }

      updateRotaryWheelState(approxFloat, nextWheelDeg);
    }, { passive: true });

    const onPointerUp = (e) => {
      if (!isDraggingDial) return;
      isDraggingDial = false;

      const currentAngle = getAngleFromCenter(e.clientX, e.clientY);
      let delta = Math.abs(currentAngle - startPointerAngle);
      if (delta > 180) delta = 360 - delta;

      if (delta < 8 && clickedCircleIndex !== null && !Number.isNaN(clickedCircleIndex)) {
        playRotaryTick(840, 0.03);
        scrollToDishIndex(clickedCircleIndex);
        clickedCircleIndex = null;
        return;
      }

      const nearest = Math.max(0, Math.min(ROTARY_WHEEL_DISHES.length - 1, Math.round(currentActiveFloat)));
      clickedCircleIndex = null;
      playRotaryTick(840, 0.03);
      scrollToDishIndex(nearest);
    };

    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }

  /* ------------------------------------------------------------------------
     6. POPULATE REAL MAIN DISHES CATALOG & CHEF RECOMMENDATIONS ON MENU.HTML
     ------------------------------------------------------------------------ */
  function buildMenuPageCatalog() {
    const grid = document.getElementById('menu-full-catalog-grid');
    if (!grid) return;

    const renderGrid = (filterType = 'todas') => {
      const frag = document.createDocumentFragment();
      FULL_MAIN_MENU.filter((d) => filterType === 'todas' || d.type === filterType).forEach((dish) => {
        const dPct = Math.round(dish.bars[0] * 100);
        const uPct = Math.round(dish.bars[1] * 100);
        const cPct = Math.round(dish.bars[2] * 100);

        const card = document.createElement('article');
        card.className = 'menu-catalog-card flex flex-col';
        card.innerHTML = `
          <div class="relative h-56 bg-carbon overflow-hidden">
            <img
              src="${dish.image}"
              alt="${dish.title}"
              loading="lazy"
              width="600"
              height="380"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/25 to-transparent pointer-events-none"></div>
            <div class="absolute top-3 inset-x-4 flex items-center justify-between z-10">
              <span class="font-mono text-[9px] uppercase tracking-[0.16em] bg-carbon/85 text-caramelo px-2.5 py-0.5 rounded-full border border-caramelo/50">
                PLATO ${dish.num}
              </span>
              <span class="font-mono text-[9px] uppercase tracking-[0.15em] bg-crema/95 text-carbon px-2.5 py-0.5 rounded-full border border-borde font-semibold">
                ${dish.category}
              </span>
            </div>
            <div class="absolute bottom-3 inset-x-4 flex items-end justify-between gap-2 z-10">
              <div>
                <span class="font-mono text-[9px] uppercase tracking-[0.15em] text-crema/80 block">${dish.temp}</span>
                <h3 class="font-serif text-2xl font-semibold text-crema leading-tight">${dish.title}</h3>
              </div>
              <span class="font-mono text-sm font-bold text-carbon bg-caramelo px-3.5 py-1 rounded-full shadow whitespace-nowrap">
                ${dish.price}
              </span>
            </div>
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between">
            <p class="font-sans text-xs md:text-sm text-carbon/80 leading-relaxed">${dish.description}</p>

            <div class="mt-4 pt-3 border-t border-borde flex items-center gap-3">
              <div class="relative h-10 w-10 shrink-0 flex items-center justify-center rounded-full border border-borde bg-crema">
                <svg class="h-7 w-7" viewBox="0 0 64 64" fill="none" style="transform: rotate(${dish.foldRotation}deg);" aria-hidden="true">
                  <circle cx="32" cy="32" r="28" stroke="#E5DEC9" stroke-width="1.2" />
                  <circle cx="32" cy="32" r="20" stroke="#C88A3B" stroke-width="1.2" stroke-dasharray="2 3" />
                  <path d="${dish.foldPath}" fill="#C88A3B" fill-opacity="0.24" stroke="#C88A3B" stroke-width="1.5" />
                  <circle cx="32" cy="32" r="2.5" fill="#231F20" />
                </svg>
              </div>
              <div>
                <p class="font-serif italic text-lg text-carbon leading-none">${dish.foldName}</p>
                <p class="font-sans text-xs text-carbon/65 mt-1">${dish.pairing}</p>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-borde/70">
              <div>
                <div class="flex justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-carbon/65 mb-1">
                  <span>Dulzor</span><span>${dPct}%</span>
                </div>
                <div class="h-1.5 w-full bg-borde rounded-full overflow-hidden">
                  <div class="h-full bg-caramelo origin-left" style="transform: scaleX(${dish.bars[0]});"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-carbon/65 mb-1">
                  <span>Umami</span><span>${uPct}%</span>
                </div>
                <div class="h-1.5 w-full bg-borde rounded-full overflow-hidden">
                  <div class="h-full bg-terracota origin-left" style="transform: scaleX(${dish.bars[1]});"></div>
                </div>
              </div>
              <div>
                <div class="flex justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-carbon/65 mb-1">
                  <span>Crujiente</span><span>${cPct}%</span>
                </div>
                <div class="h-1.5 w-full bg-borde rounded-full overflow-hidden">
                  <div class="h-full bg-frutos origin-left" style="transform: scaleX(${dish.bars[2]});"></div>
                </div>
              </div>
            </div>
          </div>
        `;
        const img = card.querySelector('img');
        if (img) {
          img.addEventListener('error', () => {
            img.src = createFallbackCrepeSvgDataUri(dish);
          }, { once: true });
        }
        frag.appendChild(card);
      });
      grid.replaceChildren(frag);
    };

    renderGrid('todas');

    document.querySelectorAll('[data-menu-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-menu-filter') || 'todas';
        document.querySelectorAll('[data-menu-filter]').forEach((b) => {
          b.classList.toggle('bg-carbon', b === btn);
          b.classList.toggle('text-crema', b === btn);
        });
        renderGrid(filter);
      });
    });

    const spotlightImg = document.getElementById('rec-spotlight-img');
    const spotlightTag = document.getElementById('rec-spotlight-tag');
    const spotlightCat = document.getElementById('rec-spotlight-category');
    const spotlightTemp = document.getElementById('rec-spotlight-temp');
    const spotlightTitle = document.getElementById('rec-spotlight-title');
    const spotlightPrice = document.getElementById('rec-spotlight-price');
    const spotlightDesc = document.getElementById('rec-spotlight-desc');
    const spotlightPairing = document.getElementById('rec-spotlight-pairing');

    if (spotlightImg) {
      spotlightImg.addEventListener('error', () => {
        spotlightImg.src = createFallbackCrepeSvgDataUri(ROTARY_WHEEL_DISHES[0]);
      }, { once: true });
    }

    document.querySelectorAll('.rec-pick-card').forEach((cardBtn) => {
      const thumbImg = cardBtn.querySelector('img');
      const recIdx = Number(cardBtn.getAttribute('data-rec-index') || '0');
      if (thumbImg && ROTARY_WHEEL_DISHES[recIdx]) {
        thumbImg.addEventListener('error', () => {
          thumbImg.src = createFallbackCrepeSvgDataUri(ROTARY_WHEEL_DISHES[recIdx]);
        }, { once: true });
      }

      cardBtn.addEventListener('click', () => {
        const idx = Number(cardBtn.getAttribute('data-rec-index'));
        const badgeText = cardBtn.getAttribute('data-rec-badge') || '★ RECOMENDACIÓN DEL CHEF';
        const dish = ROTARY_WHEEL_DISHES[idx];
        if (!dish) return;

        document.querySelectorAll('.rec-pick-card').forEach((btn) => {
          const isCurrent = btn === cardBtn;
          btn.classList.toggle('border-2', isCurrent);
          btn.classList.toggle('border-caramelo', isCurrent);
          btn.classList.toggle('border', !isCurrent);
          btn.classList.toggle('border-borde', !isCurrent);
        });

        if (spotlightImg) {
          spotlightImg.src = dish.image;
          spotlightImg.alt = dish.title;
        }
        if (spotlightTag) spotlightTag.textContent = badgeText;
        if (spotlightCat) spotlightCat.textContent = dish.category;
        if (spotlightTemp) spotlightTemp.textContent = dish.temp;
        if (spotlightTitle) spotlightTitle.textContent = dish.title;
        if (spotlightPrice) spotlightPrice.textContent = dish.price;
        if (spotlightDesc) spotlightDesc.textContent = dish.description;
        if (spotlightPairing) {
          spotlightPairing.textContent = `${dish.foldName} • ${dish.pairing}`;
        }

        dish.bars.forEach((ratio, i) => {
          const barIndex = i + 1;
          const fillEl = document.getElementById(`rec-bar-fill-${barIndex}`);
          const valEl = document.getElementById(`rec-bar-val-${barIndex}`);
          if (fillEl) fillEl.style.transform = `scaleX(${ratio})`;
          if (valEl) valEl.textContent = `${Math.round(ratio * 100)}%`;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. INITIALIZE GSAP + SCROLLTRIGGER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  function initScrollChoreography() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    if (typeof ScrollToPlugin !== 'undefined') {
      gsap.registerPlugin(ScrollToPlugin);
    }

    const heroSection = document.getElementById('hero-section');
    if (heroSection && !prefersReducedMotion) {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero-section',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45
        }
      });

      heroTl.to(
        '#hero-title-line-1',
        {
          xPercent: -28,
          opacity: 0.1,
          ease: 'none'
        },
        0
      );

      heroTl.to(
        '#hero-title-line-2',
        {
          xPercent: 28,
          opacity: 0.1,
          ease: 'none'
        },
        0
      );

      heroTl.to(
        ['#hero-eyebrow', '#hero-subtitle'],
        {
          opacity: 0,
          y: -14,
          ease: 'power1.out',
          duration: 0.35
        },
        0
      );

      heroTl.to(
        '#hero-plate-stage',
        {
          x: () => (window.innerWidth >= 1024 ? -window.innerWidth * 0.22 : -window.innerWidth * 0.14),
          scale: 1.12,
          rotation: 28,
          ease: 'power1.inOut'
        },
        0
      );

      heroTl.to(
        '#hero-bistro-card',
        {
          x: 0,
          opacity: 1,
          ease: 'power2.out',
          duration: 0.55
        },
        0.22
      );

      heroTl.to(
        '.stagger-pillar',
        {
          x: 0,
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: 'power2.out',
          duration: 0.45
        },
        0.32
      );
    }

    const dialSection = document.getElementById('dial-section');
    if (dialSection) {
      ScrollTrigger.create({
        trigger: '#dial-section',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        onUpdate: (self) => {
          if (isDraggingDial) return;
          const raw = self.progress;
          const pad = 0.04;
          const clamped = Math.max(0, Math.min(1, (raw - pad) / (1 - 2 * pad)));
          const activeFloat = clamped * (ROTARY_WHEEL_DISHES.length - 1);
          updateRotaryWheelState(activeFloat);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. NAVBAR SMOOTH SCROLL & CONTACT RESERVATION FORM
     ------------------------------------------------------------------------ */
  function initHeaderAndContactForm() {
    const header = document.getElementById('site-header');
    const topProgress = document.getElementById('top-scroll-progress');

    document.querySelectorAll('[data-scroll-target]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetSelector = link.getAttribute('data-scroll-target');
        const targetEl = targetSelector ? document.querySelector(targetSelector) : null;
        if (!targetEl) return;

        e.preventDefault();
        const y = targetEl.offsetTop;
        if (typeof gsap !== 'undefined' && typeof ScrollToPlugin !== 'undefined' && !prefersReducedMotion) {
          gsap.to(window, {
            scrollTo: { y, autoKill: true },
            duration: 0.85,
            ease: 'power3.inOut'
          });
        } else {
          targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline', 'scroll()');
    const supportsAnimationRange =
      typeof CSS !== 'undefined' &&
      CSS.supports &&
      CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

    const onWindowScroll = () => {
      const scrollY = window.scrollY;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, scrollY / scrollable));

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 16);
      }

      if (!supportsScrollTimeline && topProgress) {
        topProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (!supportsAnimationRange && header) {
        const headerProgress = Math.min(1, scrollY / 140);
        const h = 82 - (82 - 68) * headerProgress;
        header.style.height = `${h.toFixed(1)}px`;
      }
    };

    window.addEventListener('scroll', onWindowScroll, { passive: true });
    onWindowScroll();

    const contactForm = document.getElementById('bistro-reservation-form');
    const formFeedback = document.getElementById('reservation-feedback');
    if (contactForm && formFeedback) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formFeedback.classList.remove('hidden');
        contactForm.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. BOOTSTRAP
     ------------------------------------------------------------------------ */
  function init() {
    buildRotaryTelephoneDial();
    measureRotaryStageMetrics();
    updateRotaryWheelState(0);
    initRotaryPhoneDragAndClick();
    buildMenuPageCatalog();
    initScrollChoreography();
    initHeaderAndContactForm();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        measureRotaryStageMetrics();
        updateRotaryWheelState(currentActiveFloat);
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }, 100);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
