const UMBRAL_ALERTA = 5;
const grilla = document.getElementById('grilla');
const listaAlertas = document.getElementById('alertas');

function actualizarAlertas() {
  listaAlertas.innerHTML = '';
  const productos = document.querySelectorAll('.producto');
  let hayAlertas = false;

  productos.forEach(p => {
    const stock = parseInt(p.dataset.stock, 10);
    const nombre = p.querySelector('h3').textContent;

    if (stock < UMBRAL_ALERTA) {
      p.classList.add('alerta');
      const li = document.createElement('li');
      li.innerHTML = `⚠ <b>${nombre}</b> tiene stock bajo (${stock} unidades). Reponer pronto.`;
      listaAlertas.appendChild(li);
      hayAlertas = true;
    } else {
      p.classList.remove('alerta');
    }
  });

  if (!hayAlertas) {
    listaAlertas.innerHTML = '<li class="vacio">✓ Todos los productos tienen stock suficiente.</li>';
  }
}

grilla.addEventListener('click', (e) => {
  const producto = e.target.closest('.producto');
  if (!producto) return;

  let stock = parseInt(producto.dataset.stock, 10);

  if (e.target.classList.contains('btn-mas')) {
    stock++;
  } else if (e.target.classList.contains('btn-menos')) {
    if (stock > 0) stock--;
    else return;
  } else {
    return;
  }

  producto.dataset.stock = stock;
  producto.querySelector('.stock').textContent = stock;
  actualizarAlertas();
});

actualizarAlertas();
