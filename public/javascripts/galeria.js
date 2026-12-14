// HU6: al pulsar una miniatura, cambia la imagen principal sin recargar
const imagenPrincipal = document.querySelector('#imagen-principal');
const miniaturas = document.querySelectorAll('.miniatura');

// La primera miniatura empieza marcada
miniaturas[0].classList.add('activa');

miniaturas.forEach(function(miniatura) {
  miniatura.addEventListener('click', function() {
    imagenPrincipal.src = miniatura.src;

    miniaturas.forEach(function(otra) {
      otra.classList.remove('activa');
    });
    miniatura.classList.add('activa');
  });
});