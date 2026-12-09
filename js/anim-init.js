"use strict";
/* ============================================================
   anim-init.ts — Guard de animación de entrada.
   Se carga en el <head> para marcar <html> con .js-anim ANTES
   del primer pintado y evitar el parpadeo del hero. Respeta
   prefers-reduced-motion. Se compila a js/anim-init.js.
   ============================================================ */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-anim');
}
