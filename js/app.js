/* ============================================================
   app.js — COMPILADO desde src/app.ts (TypeScript).
   No editar a mano: edite src/app.ts y recompile con `tsc`.
   Mejora progresiva, sin librerías. Si el JS no carga, el
   contenido sigue accesible.
   ============================================================ */
(function () {
    'use strict';
    /* --- Menú móvil --- */
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.getElementById('nav');
    const mq = window.matchMedia('(max-width:920px)');
    if (toggle && menu) {
        if (mq.matches) { menu.hidden = true; }
        toggle.addEventListener('click', function () {
            const oculto = menu.hidden;
            menu.hidden = !oculto;
            toggle.setAttribute('aria-expanded', String(oculto));
        });
        menu.addEventListener('click', function (e) {
            const t = e.target;
            if (t.tagName === 'A' && mq.matches) {
                menu.hidden = true;
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
        mq.addEventListener('change', function (e) {
            menu.hidden = e.matches;
            if (!e.matches) { toggle.setAttribute('aria-expanded', 'false'); }
        });
    }
    /* --- Sombra de cabecera al hacer scroll --- */
    const head = document.querySelector('.head');
    const topBtn = document.getElementById('top-btn');
    function onScroll() {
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
    const triggers = document.querySelectorAll('.acc-trigger');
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
    /* --- Formulario: NO envía (borrador). Honesto. --- */
    const form = document.getElementById('form');
    const estado = document.getElementById('estado');
    if (form && estado) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            estado.textContent =
                'Borrador: la solicitud no se envió. El endpoint seguro (validación en servidor, ' +
                'Turnstile, honeypot, rate limiting y webhook) está pendiente de construcción.';
            estado.scrollIntoView({ block: 'nearest' });
        });
    }
    /* --- Consentimiento de cookies (sin cargar analítica) --- */
    const ck = document.getElementById('cookies');
    function ocultar() { if (ck) { ck.hidden = true; } }
    const si = document.getElementById('ck-si');
    const no = document.getElementById('ck-no');
    if (si) { si.addEventListener('click', ocultar); }
    if (no) { no.addEventListener('click', ocultar); }
    /* --- Tarjetas de doble cara (flip) — industrias --- */
    const flips = document.querySelectorAll('.flip');
    flips.forEach(function (card) {
        function girar() {
            const f = card.classList.toggle('is-flipped');
            card.setAttribute('aria-pressed', f ? 'true' : 'false');
        }
        card.addEventListener('click', girar);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
                e.preventDefault();
                girar();
            }
        });
    });
    /* --- Animaciones de entrada (scroll + hero) — mejora progresiva --- */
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
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        const rev = document.querySelectorAll('.band > .wrap, .foto-banda-in');
        rev.forEach(function (el) {
            el.classList.add('reveal');
            if (el.getBoundingClientRect().top < vh * 0.92) {
                el.classList.add('is-in');
            }
            else {
                io.observe(el);
            }
        });
    }
})();
