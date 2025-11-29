document.getElementById("buscador").addEventListener("input", function () {
  const valor = this.value.toLowerCase();
  if (valor.includes("servicio")) {
    window.location.href = "servicios.html";
  } else if (valor.includes("nosotros")) {
    window.location.href = "nosotros.html";
  } else if (valor.includes("contacto")) {
    window.location.href = "contacto.html";
  }
});
