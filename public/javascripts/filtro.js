const formulario = document.querySelector('#filtro-color');
const selectColor = document.querySelector('#color');

selectColor.addEventListener('change', function() {
  formulario.submit();
});