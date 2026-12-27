/* lectura.js — Modo lectura de los artículos.
 * Pone o quita la clase `modo-lectura` en <html>; el resto lo hace el CSS.
 * Se sale con el botón flotante, con Escape o al cambiar de página.
 */
(function () {
  'use strict';

  var raiz   = document.documentElement;
  var entrar = document.getElementById('lectura-btn');
  var salir  = document.getElementById('lectura-salir');
  var texto  = document.querySelector('.post-content');
  if (!entrar || !salir || !texto) return;

  // Primer bloque del texto que se ve en pantalla: sirve de ancla para no
  // perder el renglón cuando cambia el ancho de la columna.
  function bloqueVisible() {
    if (texto.getBoundingClientRect().top > 0) return null;
    for (var i = 0; i < texto.children.length; i++) {
      if (texto.children[i].getBoundingClientRect().bottom > 0) return texto.children[i];
    }
    return null;
  }

  function cambiar(activo) {
    var ancla = bloqueVisible();
    var antes = ancla && ancla.getBoundingClientRect().top;

    raiz.classList.toggle('modo-lectura', activo);
    entrar.setAttribute('aria-pressed', String(activo));

    if (ancla) {
      window.scrollBy({ top: ancla.getBoundingClientRect().top - antes, behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    (activo ? salir : entrar).focus({ preventScroll: true });
  }

  entrar.hidden = false;
  entrar.addEventListener('click', function () { cambiar(true); });
  salir.addEventListener('click', function () { cambiar(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && raiz.classList.contains('modo-lectura')) cambiar(false);
  });
}());
