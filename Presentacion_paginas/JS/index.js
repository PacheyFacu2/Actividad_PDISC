/* ============================================================
   PORTFOLIO — ECOSISTEMA DE APLICACIONES WEB
   Archivo: JS/index.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Referencias al DOM — Carrusel ---- */
  const slides   = document.querySelectorAll('.slide');
  const dots     = document.querySelectorAll('.dot');
  const btnPrev  = document.getElementById('btnPrev');
  const btnNext  = document.getElementById('btnNext');

  let indiceActual  = 0;
  const totalSlides = slides.length;
  let intervaloAuto = null;

  function mostrarSlide(indice) {
    if (indice >= totalSlides)   indiceActual = 0;
    else if (indice < 0)         indiceActual = totalSlides - 1;
    else                         indiceActual = indice;

    slides.forEach(s => s.classList.remove('activa'));
    dots.forEach(d   => d.classList.remove('activa'));

    slides[indiceActual].classList.add('activa');
    dots[indiceActual].classList.add('activa');
  }

  function iniciarCiclo() {
    intervaloAuto = setInterval(() => mostrarSlide(indiceActual + 1), 5000);
  }

  function reiniciarCiclo() {
    clearInterval(intervaloAuto);
    iniciarCiclo();
  }

  btnNext.addEventListener('click', () => { mostrarSlide(indiceActual + 1); reiniciarCiclo(); });
  btnPrev.addEventListener('click', () => { mostrarSlide(indiceActual - 1); reiniciarCiclo(); });

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      mostrarSlide(parseInt(e.currentTarget.dataset.index, 10));
      reiniciarCiclo();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { mostrarSlide(indiceActual + 1); reiniciarCiclo(); }
    if (e.key === 'ArrowLeft')  { mostrarSlide(indiceActual - 1); reiniciarCiclo(); }
  });

  mostrarSlide(0);
  iniciarCiclo();

  /* ---- Navbar — Dropdown "Contáctanos" ---- */
  const btnContacto      = document.getElementById('btnContacto');
  const dropdownContacto = document.getElementById('dropdownContacto');

  if (btnContacto && dropdownContacto) {

    btnContacto.addEventListener('click', (e) => {
      e.stopPropagation();
      const abierto = dropdownContacto.classList.contains('visible');
      dropdownContacto.classList.toggle('visible', !abierto);
      btnContacto.classList.toggle('abierto', !abierto);
      btnContacto.setAttribute('aria-expanded', String(!abierto));
    });

    dropdownContacto.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('click', () => {
      dropdownContacto.classList.remove('visible');
      btnContacto.classList.remove('abierto');
      btnContacto.setAttribute('aria-expanded', 'false');
    });

  }

}); // ← único cierre del DOMContentLoaded