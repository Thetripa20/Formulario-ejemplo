document.getElementById("miFormulario").addEventListener("submit", function(e) {
  e.preventDefault(); // Evita que se envíe de verdad
  alert("¡Gracias por tu opinión! El formulario de Provisiones Juan-k se envió con éxito.");
  window.location.href = "about:blank"; // Redirige a página en blanco
});
