const LIBROS = [
  'El Principito',
  'Cien Años de Soledad',
  'Don Quijote de la Mancha',
  'Rayuela',
  'Ficciones',
  'Martín Fierro',
  'La Sombra del Viento',
  '1984',
  'Crónica de una Muerte Anunciada',
  'El Túnel'
];

const NOMBRES_DIAS = {
  '15': 'Lunes 15', '16': 'Martes 16', '17': 'Miércoles 17',
  '18': 'Jueves 18', '19': 'Viernes 19'
};

const buscador = document.getElementById('buscador');
const sugerencias = document.getElementById('sugerencias');
const libroLlevado = document.getElementById('libroLlevado');
const btnConfirmar = document.getElementById('btnConfirmar');

buscador.addEventListener('input', () => {
  const texto = buscador.value.trim().toLowerCase();
  sugerencias.innerHTML = '';
  if (!texto) return;

  const coincidencias = LIBROS.filter(l => l.toLowerCase().includes(texto));
  coincidencias.forEach(libro => {
    const li = document.createElement('li');
    li.textContent = libro;
    li.addEventListener('click', () => {
      libroLlevado.value = libro;
      buscador.value = libro;
      sugerencias.innerHTML = '';
    });
    sugerencias.appendChild(li);
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.buscador-wrapper')) sugerencias.innerHTML = '';
});

btnConfirmar.addEventListener('click', () => {
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const libro = libroLlevado.value.trim();
  const dia = document.getElementById('diaDevolucion').value;

  if (!nombre) return alert('⚠ Ingresá tu nombre completo.');
  if (!/^[\w.+-]+@gmail\.com$/i.test(email)) return alert('⚠ El correo debe ser un Gmail válido (ej: usuario@gmail.com).');
  if (!libro) return alert('⚠ Seleccioná un libro del buscador.');
  if (!dia) return alert('⚠ Elegí un día de devolución.');

  const emailBox = document.getElementById('emailBox');
  document.getElementById('emailPara').textContent = email;
  document.getElementById('emailCuerpo').textContent =
`Estimado/a ${nombre}:

Le confirmamos que ha retirado en préstamo el siguiente material de nuestra Biblioteca Comunitaria:

  📖 Título: "${libro}"

Le recordamos que la fecha límite de devolución es el día ${NOMBRES_DIAS[dia]} del corriente mes. Le solicitamos respetar el plazo establecido para garantizar la disponibilidad del ejemplar a otros lectores.

Ante cualquier inconveniente, puede comunicarse con nosotros respondiendo a este correo.

Atentamente,
Biblioteca Comunitaria
biblioteca@comunidad.org`;

  emailBox.classList.remove('oculto');
  emailBox.scrollIntoView({ behavior: 'smooth' });
});
