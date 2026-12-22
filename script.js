const titulo = document.getElementById('titulo-saludo');
const inputNombre = document.getElementById('input-nombre');
const btnSaludar = document.getElementById('btn-saludar');
const mensaje = document.getElementById('mensaje-saludo');

btnSaludar.addEventListener('click', () => {
  const nombre = inputNombre.value.trim();
  if (nombre) {
    titulo.textContent = 'Hola, ' + nombre + '! Bienvenido al mundo Ford';
    mensaje.textContent = 'Que bueno verte por aqui, ' + nombre;
    inputNombre.value = '';
  } else {
    mensaje.textContent = 'Escribe tu nombre primero';
  }
});

let totalFavoritos = 0;
const spanFavoritos = document.getElementById('favoritos');
document.querySelectorAll('.btn-like').forEach(boton => {
  let likes = 0;
  boton.addEventListener('click', (e) => {
    e.stopPropagation();
    likes++;
    totalFavoritos++;
    boton.querySelector('.contador').textContent = likes;
    spanFavoritos.textContent = 'Favoritos: ' + totalFavoritos;
  });
});

document.querySelectorAll('[data-filtro]').forEach(boton => {
  boton.addEventListener('click', () => {
    const filtro = boton.dataset.filtro;
    document.querySelectorAll('.tarjeta').forEach(t => {
      if (filtro === 'todos' || t.classList.contains(filtro)) {
        t.style.display = 'block';
      } else {
        t.style.display = 'none';
      }
    });
  });
});

document.getElementById('buscador').addEventListener('input', (e) => {
  const texto = e.target.value.toLowerCase();
  document.querySelectorAll('.tarjeta').forEach(t => {
    const nombre = t.dataset.nombre.toLowerCase();
    t.style.display = nombre.includes(texto) ? 'block' : 'none';
  });
});

const btnModo = document.getElementById('btn-modo');
btnModo.addEventListener('click', () => {
  document.body.classList.toggle('modo-claro');
  if (document.body.classList.contains('modo-claro')) {
    btnModo.textContent = 'Modo Claro';
  } else {
    btnModo.textContent = 'Modo Oscuro';
  }
});

const modal = document.getElementById('modal');
document.querySelectorAll('.tarjeta').forEach(tarjeta => {
  tarjeta.addEventListener('click', () => {
    document.getElementById('modal-titulo').textContent = tarjeta.dataset.nombre;
    document.getElementById('modal-texto').textContent = tarjeta.dataset.info;
    modal.style.display = 'flex';
  });
});
document.getElementById('cerrar-modal').addEventListener('click', () => {
  modal.style.display = 'none';
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.style.display = 'none';
});

document.querySelectorAll('.quiz-opcion').forEach(boton => {
  boton.addEventListener('click', () => {
    const esCorrecta = boton.dataset.correcta === 'true';
    if (esCorrecta) {
      document.getElementById('resultado-quiz').textContent = 'Correcto! Eres un experto Ford';
      boton.style.background = '#22c55e';
    } else {
      document.getElementById('resultado-quiz').textContent = 'Ups, intenta de nuevo';
      boton.style.background = '#ef4444';
    }
    boton.style.color = 'white';
  });
});
