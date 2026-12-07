const wrapper = document.querySelector('.editable-wrapper')

/*
  FOTO EDITABLE TIPO FIGMA (interact.js)
  - Redimensionado libre: la foto se deforma a propósito (es la gracia)
  - Tamaño mínimo para que no desaparezca ni se dé la vuelta
  - Pausa la animación flotante mientras se arrastra o redimensiona
    (las clases .dragging / .resizing ya existían en el CSS pero no se añadían)
  - No se puede sacar de la columna izquierda: queda dentro de su contenedor
    (.contact-left-texts), ni arrastrándola ni agrandándola
*/

function moveTo(target, x, y) {
  target.style.transform = `translate(${x}px, ${y}px)`
  target.setAttribute('data-x', x)
  target.setAttribute('data-y', y)
}

interact('.editable-wrapper')
  .resizable({
    edges: {
      top: '.tl, .tr',
      left: '.tl, .bl',
      bottom: '.bl, .br',
      right: '.tr, .br'
    },
    modifiers: [
      interact.modifiers.restrictEdges({ outer: 'parent' }),
      interact.modifiers.restrictSize({ min: { width: 60, height: 60 } })
    ],
    listeners: {
      start(event) {
        event.target.classList.add('resizing')
      },
      move(event) {
        const target = event.target
        let x = parseFloat(target.getAttribute('data-x')) || 0
        let y = parseFloat(target.getAttribute('data-y')) || 0

        // La foto está alineada a la derecha (margin-left: auto), así que al
        // cambiar el ancho el navegador la desplaza. Se mide antes y después
        // y se compensa, para que se mueva solo el borde del que se tira.
        const before = target.getBoundingClientRect()
        target.style.width = event.rect.width + 'px'
        target.style.height = event.rect.height + 'px'
        target.querySelector('.editable-photo').style.height = '100%'
        const after = target.getBoundingClientRect()

        x += before.left + event.deltaRect.left - after.left
        y += before.top + event.deltaRect.top - after.top
        moveTo(target, x, y)
      },
      end(event) {
        event.target.classList.remove('resizing')
      }
    }
  })
  .draggable({
    modifiers: [
      interact.modifiers.restrictRect({ restriction: 'parent' })
    ],
    listeners: {
      start(event) {
        event.target.classList.add('dragging')
      },
      move(event) {
        const target = event.target
        const x = (parseFloat(target.getAttribute('data-x')) || 0) + event.dx
        const y = (parseFloat(target.getAttribute('data-y')) || 0) + event.dy
        moveTo(target, x, y)
      },
      end(event) {
        event.target.classList.remove('dragging')
      }
    }
  })




// ============================================
// MANEJO DE FORMULARIOS (Desktop y Móvil)
// ============================================

// Textos según el idioma de la página (las páginas en inglés están en /en/)
const IS_EN = document.documentElement.lang === 'en';
const BASE = IS_EN ? '../' : '';
const TXT = IS_EN
  ? { thanks: 'Thank you so much for your message!', sub: "We're officially in touch ;)", ok: 'Success',
      error: 'Something went wrong, please try again.', network: 'Network error, please try again.' }
  : { thanks: '¡Muchas gracias por tu mensaje!', sub: 'Ya estamos en contacto ;)', ok: 'Éxito',
      error: 'Ocurrió un error, intenta nuevamente.', network: 'Ocurrió un error de red, intenta nuevamente.' };

// Función para mostrar el mensaje de éxito en la columna derecha (desktop)
function showSuccessMessage() {
  const rightCol = document.querySelector('.column.right');
  if (rightCol) {
    rightCol.innerHTML = `
      <div class="contact-success">
        <img src="${BASE}media/sticker.webp" class="success-sticker" alt="${TXT.ok}">
        <p class="success-text">${TXT.thanks}</p>
        <p class="success-subtext">${TXT.sub}</p>
      </div>
    `;
  }
}

// Función para mostrar el mensaje de éxito en el contenedor móvil
function showMobileSuccessMessage() {
  const mobileFormWrapper = document.querySelector('.mobile-form-wrapper');
  if (mobileFormWrapper) {
    mobileFormWrapper.innerHTML = `
      <div class="contact-success">
        <img src="${BASE}media/sticker.webp" class="success-sticker" alt="${TXT.ok}">
        <p class="success-text">${TXT.thanks}</p>
        <p class="success-subtext">${TXT.sub}</p>
      </div>
    `;
  }
}

// Función genérica para enviar el formulario
async function submitForm(form, isMobile = false) {
  const data = new FormData(form);
  const action = form.action;

  try {
    const response = await fetch(action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      if (isMobile) {
        showMobileSuccessMessage();
      } else {
        showSuccessMessage();
      }
    } else {
      alert(TXT.error);
    }
  } catch (error) {
    alert(TXT.network);
  }
}

// Manejar el formulario de desktop
const desktopForm = document.getElementById('contactForm');
if (desktopForm) {
  desktopForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitForm(desktopForm, false);
  });
}

// Manejar el formulario móvil
const mobileForm = document.getElementById('contactFormMobile');
if (mobileForm) {
  mobileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await submitForm(mobileForm, true);
  });
}