// Visor de imágenes. No necesitas editar este archivo para agregar imágenes.
const visor = document.querySelector('#visor');
const grande = visor.querySelector('img');
const leyenda = visor.querySelector('figcaption');
let fotos = [], actual = 0;

// Muestra la foto n de la galería abierta (da la vuelta en los extremos)
function mostrar(n) {
  actual = (n + fotos.length) % fotos.length;
  grande.src = fotos[actual].src;
  grande.alt = fotos[actual].alt;
  leyenda.textContent = `${fotos[actual].alt} (${actual + 1}/${fotos.length})`;
}

document.querySelectorAll('.galeria button').forEach(boton => {
  const img = boton.querySelector('img');
  // Si el archivo aún no existe, se muestra un espacio reservado con su ruta
  const marcar = () => {
    boton.classList.add('falta');
    boton.dataset.ruta = img.getAttribute('src');
    boton.setAttribute('aria-label', 'Imagen pendiente: ' + boton.dataset.ruta);
  };
  img.addEventListener('error', marcar);
  if (img.complete && !img.naturalWidth) marcar();

  // Cada .galeria es independiente
  boton.addEventListener('click', () => {
    if (boton.classList.contains('falta')) return;
    fotos = [...boton.closest('.galeria').querySelectorAll('button:not(.falta) img')];
    visor.querySelectorAll('.prev, .next').forEach(b => b.hidden = fotos.length < 2);
    mostrar(fotos.indexOf(img));
    visor.showModal(); // la tecla Escape ya cierra un <dialog>
  });
});

visor.querySelector('.cerrar').onclick = () => visor.close();
visor.querySelector('.prev').onclick = () => mostrar(actual - 1);
visor.querySelector('.next').onclick = () => mostrar(actual + 1);
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
visor.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') mostrar(actual - 1);
  if (e.key === 'ArrowRight') mostrar(actual + 1);
});

// Modo oscuro / claro
const tema = document.querySelector('#tema');

function aplicarTema(oscuro) {
  document.documentElement.dataset.tema = oscuro ? 'oscuro' : 'claro';
  tema.checked = oscuro;
}

aplicarTema(localStorage.getItem('tema') !== 'claro');

tema.addEventListener('change', () => {
  aplicarTema(tema.checked);
  localStorage.setItem('tema', tema.checked ? 'oscuro' : 'claro');
});

// Menú hamburguesa
const menu = document.querySelector('nav');
const hamburguesa = document.querySelector('.hamburguesa');

function abrirMenu(abrir) {
  menu.classList.toggle('abierto', abrir);
  hamburguesa.setAttribute('aria-expanded', abrir);
}

hamburguesa.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));

// Se cierra al elegir una sección
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => abrirMenu(false)));
