// ── CUSTOM CURSOR ──────────────────────────────────────────
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  if (cursor) {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  }
});

function lerpCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  if (ring) {
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
  }
  requestAnimationFrame(lerpCursor);
}
lerpCursor();

document.querySelectorAll('a, button, .project-card, .cta-btn, .propiedad-card, .quick-option, .info-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) {
      cursor.style.width  = '6px';
      cursor.style.height = '6px';
    }
    if (ring) {
      ring.style.width    = '60px';
      ring.style.height   = '60px';
    }
  });
  el.addEventListener('mouseleave', () => {
    if (cursor) {
      cursor.style.width  = '12px';
      cursor.style.height = '12px';
    }
    if (ring) {
      ring.style.width    = '40px';
      ring.style.height   = '40px';
    }
  });
});


// ── SCROLL REVEAL ───────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// ── NAV BLEND MODE ON SCROLL ────────────────────────────────
const nav = document.querySelector('nav');

if (nav) {
  window.addEventListener('scroll', () => {
    nav.style.mixBlendMode = window.scrollY > 80 ? 'normal' : 'difference';
  });
}


// ── CARROUSEL (INDEX.HTML) ─────────────────────────────────
const carrouselTrack = document.getElementById('carrouselTrack');
const carrouselBtns = document.querySelectorAll('.carrousel-btn');
let currentSlide = 0;
const totalSlides = 3;

if (carrouselTrack && carrouselBtns.length > 0) {
  // Auto-advance carrousel
  setInterval(() => {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarrousel();
  }, 5000);

  // Button click handlers
  carrouselBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      currentSlide = index;
      updateCarrousel();
    });
  });

  function updateCarrousel() {
    carrouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    carrouselBtns.forEach((btn, index) => {
      btn.classList.toggle('active', index === currentSlide);
    });
  }
}


// ── CATALOGO FILTERS (CATALOGO.HTML) ────────────────────────
const propiedadesGrid = document.getElementById('propiedadesGrid');
const contadorResultados = document.getElementById('contadorResultados');
const buscadorInput = document.getElementById('buscadorInput');
const filtroTipo = document.getElementById('filtroTipo');
const filtroOperacion = document.getElementById('filtroOperacion');
const filtroPrecioMin = document.getElementById('filtroPrecioMin');
const filtroPrecioMax = document.getElementById('filtroPrecioMax');
const filtroMetros = document.getElementById('filtroMetros');
const limpiarFiltros = document.getElementById('limpiarFiltros');

if (propiedadesGrid) {
  const propiedadCards = document.querySelectorAll('.propiedad-card');

  function filtrarPropiedades() {
    const textoBusqueda = buscadorInput ? buscadorInput.value.toLowerCase() : '';
    const tipoSeleccionado = filtroTipo ? filtroTipo.value : 'todos';
    const operacionSeleccionada = filtroOperacion ? filtroOperacion.value : 'todos';
    const precioMin = filtroPrecioMin ? parseInt(filtroPrecioMin.value) : 0;
    const precioMax = filtroPrecioMax ? parseInt(filtroPrecioMax.value) : 9999999;
    const metrosMin = filtroMetros ? parseInt(filtroMetros.value) : 0;

    let visibles = 0;

    propiedadCards.forEach(card => {
      const tipo = card.dataset.tipo;
      const operacion = card.dataset.operacion;
      const precio = parseInt(card.dataset.precio);
      const metros = parseInt(card.dataset.metros);
      const nombre = card.querySelector('.propiedad-nombre')?.textContent.toLowerCase() || '';
      const ubicacion = card.querySelector('.propiedad-ubicacion')?.textContent.toLowerCase() || '';

      const coincideBusqueda = textoBusqueda === '' || 
        nombre.includes(textoBusqueda) || 
        ubicacion.includes(textoBusqueda);
      const coincideTipo = tipoSeleccionado === 'todos' || tipo === tipoSeleccionado;
      const coincideOperacion = operacionSeleccionada === 'todos' || operacion === operacionSeleccionada;
      const coincidePrecio = precio >= precioMin && precio <= precioMax;
      const coincideMetros = metros >= metrosMin;

      if (coincideBusqueda && coincideTipo && coincideOperacion && coincidePrecio && coincideMetros) {
        card.classList.remove('hidden');
        visibles++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (contadorResultados) {
      contadorResultados.textContent = `${visibles} propiedades encontradas`;
    }
  }

  // Event listeners
  if (buscadorInput) {
    buscadorInput.addEventListener('input', filtrarPropiedades);
  }
  if (filtroTipo) {
    filtroTipo.addEventListener('change', filtrarPropiedades);
  }
  if (filtroOperacion) {
    filtroOperacion.addEventListener('change', filtrarPropiedades);
  }
  if (filtroPrecioMin) {
    filtroPrecioMin.addEventListener('change', filtrarPropiedades);
  }
  if (filtroPrecioMax) {
    filtroPrecioMax.addEventListener('change', filtrarPropiedades);
  }
  if (filtroMetros) {
    filtroMetros.addEventListener('change', filtrarPropiedades);
  }
  if (limpiarFiltros) {
    limpiarFiltros.addEventListener('click', () => {
      if (buscadorInput) buscadorInput.value = '';
      if (filtroTipo) filtroTipo.value = 'todos';
      if (filtroOperacion) filtroOperacion.value = 'todos';
      if (filtroPrecioMin) filtroPrecioMin.value = '0';
      if (filtroPrecioMax) filtroPrecioMax.value = '9999999';
      if (filtroMetros) filtroMetros.value = '0';
      filtrarPropiedades();
    });
  }
}


// ── CHATBOT (CHATBOT.HTML) ──────────────────────────────────
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendMessage = document.getElementById('sendMessage');
const clearChat = document.getElementById('clearChat');
const quickOptions = document.querySelectorAll('.quick-option');

const botResponses = {
  lotes: "Excelente eleccion! Los lotes residenciales son ideales para construir tu hogar soñado. Tenemos opciones desde $45,000 en distintas zonas de Buenos Aires. Te gustaria ver nuestro catalogo de lotes?",
  casas: "Nuestras casas prefabricadas son modernas, sustentables y de rapida construccion. Contamos con modelos desde $48,000 hasta $78,000. Cual es tu presupuesto estimado?",
  terrenos: "Los terrenos comerciales son ideales para inversion. Tenemos opciones en zonas de alto crecimiento desde $95,000. Te interesa algum sector especifico?",
  financiacion: "Ofrecemos varias opciones de financiacion:\n\n- Contado: Hasta 15% de descuento\n- Financiacion propia: Hasta 60 cuotas fijas sin interes\n- Credito bancario: Te conectamos con las mejores entidades\n\nCual opcion te interesa mas?"
};

if (chatMessages && chatInput && sendMessage) {
  // Send message function
  function sendUserMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-message';
    userMsg.innerHTML = `
      <div class="message-avatar">U</div>
      <div class="message-content">
        <p>${message}</p>
      </div>
      <div class="message-time">Ahora</div>
    `;
    chatMessages.appendChild(userMsg);
    chatInput.value = '';

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate bot response after delay
    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'message bot-message';
      botMsg.innerHTML = `
        <div class="message-avatar">BH</div>
        <div class="message-content">
          <p>Gracias por tu consulta.</p>
          <p>Un agente de BookingHome te respondera en breve. Mientras tanto, puedes explorar nuestro catalogo o seguir hablando conmigo.</p>
        </div>
        <div class="message-time">Ahora</div>
      `;
      chatMessages.appendChild(botMsg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
  }

  // Send button click
  sendMessage.addEventListener('click', sendUserMessage);

  // Enter key to send
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendUserMessage();
    }
  });

  // Quick options
  quickOptions.forEach(option => {
    option.addEventListener('click', () => {
      const question = option.dataset.question;
      
      // Add user selection as message
      const userMsg = document.createElement('div');
      userMsg.className = 'message user-message';
      userMsg.innerHTML = `
        <div class="message-avatar">U</div>
        <div class="message-content">
          <p>${option.textContent}</p>
        </div>
        <div class="message-time">Ahora</div>
      `;
      chatMessages.appendChild(userMsg);

      // Hide quick options
      quickOptions.forEach(opt => opt.style.display = 'none');

      // Add bot response
      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'message bot-message';
        botMsg.innerHTML = `
          <div class="message-avatar">BH</div>
          <div class="message-content">
            <p>${botResponses[question].replace(/\n/g, '</p><p>')}</p>
          </div>
          <div class="message-time">Ahora</div>
        `;
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 800);

      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  });

  // Clear chat
  if (clearChat) {
    clearChat.addEventListener('click', () => {
      // Keep only initial message and quick options
      const initialMsg = chatMessages.querySelector('.bot-message');
      const quickOpts = chatMessages.querySelector('.quick-options');
      
      chatMessages.innerHTML = '';
      
      if (initialMsg) chatMessages.appendChild(initialMsg);
      if (quickOpts) {
        quickOpts.style.display = 'flex';
        chatMessages.appendChild(quickOpts);
      }
    });
  }
}


// ── FAQ ACCORDION ───────────────────────────────────────────
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  item.addEventListener('click', () => {
    // Toggle current item
    item.classList.toggle('active');
  });
});


// ── MOBILE MENU TOGGLE ──────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const navBar = document.querySelector('nav');

if (menuToggle && navBar) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navBar.classList.toggle('nav-active');
    document.body.classList.toggle('no-scroll');
  });

  // Close menu when clicking a link
  const mobileLinks = navBar.querySelectorAll('.nav-links a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      navBar.classList.remove('nav-active');
      document.body.classList.remove('no-scroll');
    });
  });

  // Close menu if clicking outside the navbar
  document.addEventListener('click', (e) => {
    if (navBar.classList.contains('nav-active') && !navBar.contains(e.target)) {
      navBar.classList.remove('nav-active');
      document.body.classList.remove('no-scroll');
    }
  });
}

