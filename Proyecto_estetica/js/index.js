const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
const HORAS = ['10:00', '12:00', '15:00', '17:00'];

const calendario = document.getElementById('calendario');
const inputTurno = document.getElementById('turnoSeleccionado');
const selectServicio = document.getElementById('servicio');
const btnReservar = document.getElementById('btnReservar');
const divConfirm = document.getElementById('confirmacion');

let celdaSeleccionada = null;

function renderCalendario() {
  calendario.innerHTML = '';
  celdaSeleccionada = null;
  inputTurno.value = '';
  divConfirm.classList.add('oculto');

  DIAS.forEach(dia => {
    HORAS.forEach(hora => {
      const disponible = Math.random() > 0.4;
      const celda = document.createElement('div');
      celda.className = 'celda ' + (disponible ? 'disponible' : 'ocupada');
      celda.innerHTML = `<span class="dia">${dia}</span>${hora} ${disponible ? '✓' : '✗'}`;
      celda.dataset.dia = dia;
      celda.dataset.hora = hora;

      if (disponible) {
        celda.addEventListener('click', () => {
          document.querySelectorAll('.celda.seleccionada')
            .forEach(c => c.classList.remove('seleccionada'));
          celda.classList.add('seleccionada');
          celdaSeleccionada = celda;
          inputTurno.value = `${dia} - ${hora}`;
        });
      }
      calendario.appendChild(celda);
    });
  });
}

btnReservar.addEventListener('click', () => {
  if (!celdaSeleccionada) {
    alert('⚠ Debés seleccionar un turno disponible (celda verde).');
    return;
  }
  const servicio = selectServicio.options[selectServicio.selectedIndex].text;
  const turno = inputTurno.value;

  divConfirm.classList.remove('oculto');
  divConfirm.innerHTML = `
    <strong>✓ Reserva confirmada</strong><br>
    Servicio: <b>${servicio}</b><br>
    Turno: <b>${turno}</b><br>
    ¡Te esperamos!
  `;

  celdaSeleccionada.classList.remove('disponible', 'seleccionada');
  celdaSeleccionada.classList.add('ocupada');
  celdaSeleccionada.innerHTML = celdaSeleccionada.innerHTML.replace('✓', '✗');
});

selectServicio.addEventListener('change', renderCalendario);
renderCalendario();
