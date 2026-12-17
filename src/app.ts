
(function () {
  'use strict';

  /* --- Menú móvil (hamburguesa) --- */
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle');
  const menu = document.getElementById('mobile-nav');
  if (toggle && menu) {
    const cerrar = function (): void {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      const abrir = menu.hidden;
      menu.hidden = !abrir;
      toggle.setAttribute('aria-expanded', String(abrir));
    });
    menu.addEventListener('click', function (e: Event) {
      if ((e.target as HTMLElement).tagName === 'A') { cerrar(); }
    });
    document.addEventListener('keydown', function (e: KeyboardEvent) {
      if (e.key === 'Escape' && !menu.hidden) { cerrar(); toggle.focus(); }
    });
    window.matchMedia('(min-width:1101px)').addEventListener('change', function (e: MediaQueryListEvent) {
      if (e.matches) { cerrar(); }
    });
  }

  /* --- Sombra de cabecera al hacer scroll --- */
  const head = document.querySelector<HTMLElement>('.site-header');
  const topBtn = document.getElementById('top-btn');
  function onScroll(): void {
    const y = window.scrollY || window.pageYOffset;
    if (head) { head.classList.toggle('scrolled', y > 8); }
    if (topBtn) { topBtn.classList.toggle('show', y > 600); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Volver arriba --- */
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* --- Acordeón de servicios (accesible) --- */
  const triggers = document.querySelectorAll<HTMLButtonElement>('.acc-trigger');
  triggers.forEach(function (btn) {
    const id = btn.getAttribute('aria-controls');
    const panel = id ? document.getElementById(id) : null;
    if (!panel) { return; }
    btn.addEventListener('click', function () {
      const abierto = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!abierto));
      panel.style.maxHeight = abierto ? '' : (panel.scrollHeight + 'px');
    });
  });

  /* --- Formulario de cotización ---
     Sitio estático: la solicitud se envía por el cliente de correo del
     usuario (mailto). Honeypot contra bots y validación nativa. La
     validación en servidor llega con el endpoint (docs/pendientes.md). */
  const CORREO = 'comercial@sudamin.com.co';
  const LINEAS: { [k: string]: string } = {
    'no-conformados': 'Refractarios no conformados',
    'concretos-refractarios': 'Concretos refractarios (SUCRAX / SUCAST)',
    'morteros-refractarios': 'Morteros refractarios (SUDABOND)',
    'concretos-aislantes': 'Concreto aislante (SUDACAST I 1200)',
    'masas-de-proyeccion': 'Masas de proyección (SUDAGUN / SUDAJET)',
    'masas-de-reparacion': 'Masas básicas y de reparación (SUDAMAG / SUDAMIX)'
  };
  const form = document.getElementById('form') as HTMLFormElement | null;
  const estado = document.getElementById('estado');
  if (form && estado) {
    /* Precarga desde ?linea=… (solo valores de la lista; se asigna como texto) */
    const linea = new URLSearchParams(window.location.search).get('linea');
    if (linea && Object.prototype.hasOwnProperty.call(LINEAS, linea)) {
      const tipo = form.elements.namedItem('tipo') as HTMLSelectElement | null;
      const msj = form.elements.namedItem('mensaje') as HTMLTextAreaElement | null;
      if (tipo) { tipo.value = 'Producto / material refractario'; }
      if (msj && !msj.value) { msj.value = 'Solicito cotización de: ' + LINEAS[linea] + '.\n\nEquipo: \nTemperatura de operación: \nCantidad: '; }
    }

    form.addEventListener('submit', function (e: Event) {
      e.preventDefault();
      const hp = form.elements.namedItem('sitio_web') as HTMLInputElement | null;
      if (hp && hp.value) { return; }               /* bot: se descarta en silencio */
      if (!form.checkValidity()) {
        form.reportValidity();
        estado.textContent = 'Revise los campos marcados con * antes de enviar.';
        return;
      }
      const v = function (n: string): string {
        const el = form.elements.namedItem(n) as HTMLInputElement | null;
        return el ? el.value.trim().slice(0, 2000) : '';
      };
      const cuerpo = [
        'Nombre: ' + v('nombre'),
        'Empresa: ' + v('empresa'),
        'Cargo: ' + v('cargo'),
        'Correo: ' + v('correo'),
        'Teléfono: ' + v('telefono'),
        'Ciudad: ' + v('ciudad'),
        'Industria: ' + v('industria'),
        'Tipo de solicitud: ' + v('tipo'),
        '',
        v('mensaje'),
        '',
        'Autorizo el tratamiento de mis datos conforme a la Política de Tratamiento de Datos (Ley 1581 de 2012).'
      ].join('\n');
      const asunto = 'Solicitud de cotización - ' + (v('empresa') || v('nombre'));
      window.location.href = 'mailto:' + CORREO +
        '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
      estado.textContent = 'Se abrió su programa de correo con la solicitud lista. Pulse "Enviar" allí para ' +
        'completarla. Si no se abrió, escríbanos a ' + CORREO + '.';
      estado.scrollIntoView({ block: 'nearest' });
    });
  }

  /* --- Consentimiento de cookies ---
     El aviso solo aparece si hay analítica configurada (ANALITICA_ID) y el
     usuario aún no decidió. La analítica se carga únicamente tras aceptar.
     Al activar Google Tag Manager / GA4 hay que añadir sus orígenes a la
     CSP en los TRES lugares (vercel.json, .htaccess y el <meta> de cada .html):
       script-src             https://www.googletagmanager.com
       img-src / connect-src  https://*.google-analytics.com https://*.googletagmanager.com
     Sin esos orígenes, la CSP bloquea el script y las balizas. Analítica NO activa. */
  const ANALITICA_ID = '';                          /* p. ej. 'G-XXXXXXXXXX' */
  const ck = document.getElementById('cookies');
  function leer(): string | null {
    try { return window.localStorage.getItem('sdm-cookies'); } catch (_) { return null; }
  }
  function guardar(v: string): void {
    try { window.localStorage.setItem('sdm-cookies', v); } catch (_) { /* sin almacenamiento */ }
  }
  function cargarAnalitica(): void {
    if (!ANALITICA_ID) { return; }
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ANALITICA_ID);
    document.head.appendChild(s);
    const w = window as unknown as { dataLayer: unknown[] };
    w.dataLayer = w.dataLayer || [];
    const gtag = function (..._args: unknown[]): void { w.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ANALITICA_ID, { anonymize_ip: true });
  }
  const decision = leer();
  if (ck) { ck.hidden = !ANALITICA_ID || decision !== null; }
  if (decision === 'si') { cargarAnalitica(); }
  const si = document.getElementById('ck-si');
  const no = document.getElementById('ck-no');
  if (si) { si.addEventListener('click', function () { guardar('si'); if (ck) { ck.hidden = true; } cargarAnalitica(); }); }
  if (no) { no.addEventListener('click', function () { guardar('no'); if (ck) { ck.hidden = true; } }); }

  /* --- Tarjetas de doble cara (flip) — industrias --- */
  const flips = document.querySelectorAll<HTMLElement>('.flip');
  flips.forEach(function (card) {
    function girar(): void {
      const f = card.classList.toggle('is-flipped');
      card.setAttribute('aria-pressed', f ? 'true' : 'false');
    }
    card.addEventListener('click', girar);
    card.addEventListener('keydown', function (e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        girar();
      }
    });
  });

  /* --- Animaciones de entrada: reveal escalonado + conteo de cifras --- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anim');
    const vh = window.innerHeight || document.documentElement.clientHeight;

    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    /* Contenedores de grilla cuyos hijos entran escalonados */
    const GRIDS = '.stats,.fam,.ventajas,.sectores,.marcas,.destacados,' +
      '.tarjetas-grid,.serv-grid,.hijas-grid,.hijas,.guias-grid,.hitos,' +
      '.facts-grid,.descargas-grid,.apl-tiles,.allied-grid,.fichas,' +
      '.historia-grid,.media-split,.usos-list';

    const revelar = function (el: HTMLElement, i: number): void {
      if (el.classList.contains('reveal')) { return; }
      el.classList.add('reveal');
      if (i > 0) { el.style.setProperty('--d', String(Math.min(i, 6) * 55)); }
      if (el.getBoundingClientRect().top < vh * 0.9) {
        el.classList.add('is-in');            /* ya visible: sin parpadeo */
      } else {
        io.observe(el);
      }
    };

    /* 1) Tarjetas de cada grilla, en cascada (todas las páginas) */
    document.querySelectorAll<HTMLElement>(GRIDS).forEach(function (grid) {
      Array.from(grid.children).forEach(function (tarjeta, i) {
        revelar(tarjeta as HTMLElement, i);
      });
    });

    /* 2) Encabezados y bloques sueltos de las secciones con banda */
    const grupos = document.querySelectorAll<HTMLElement>('.band > .wrap, .foto-banda-in');
    grupos.forEach(function (wrap) {
      Array.from(wrap.children).forEach(function (hijo) {
        if (!(hijo as HTMLElement).matches(GRIDS)) {
          revelar(hijo as HTMLElement, 0);
        }
      });
    });

    /* Conteo animado de cifras al entrar en pantalla */
    const cifras = document.querySelectorAll<HTMLElement>('.stats .stat b, .hero-badge-num');
    if (cifras.length) {
      const animarCifra = function (el: HTMLElement): void {
        const fin = parseInt(el.getAttribute('data-num') || '0', 10);
        const pre = el.getAttribute('data-pre') || '';
        const post = el.getAttribute('data-post') || '';
        const dur = 1100;
        const t0 = performance.now();
        const paso = function (ahora: number): void {
          const p = Math.min((ahora - t0) / dur, 1);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = pre + String(Math.round(e * fin)) + post;
          if (p < 1) { window.requestAnimationFrame(paso); }
        };
        window.requestAnimationFrame(paso);
      };
      const ioNum = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            animarCifra(en.target as HTMLElement);
            ioNum.unobserve(en.target);
          }
        });
      }, { threshold: 0.4 });
      cifras.forEach(function (el) {
        const txt = (el.textContent || '').trim();
        const m = txt.match(/^(\D*)(\d+)(\D*)$/);
        if (!m) { return; }
        el.setAttribute('data-pre', m[1]);
        el.setAttribute('data-num', m[2]);
        el.setAttribute('data-post', m[3]);
        el.textContent = m[1] + '0' + m[3];
        ioNum.observe(el);
      });
    }
  }
})();
