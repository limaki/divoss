const telefono = "5491132168372";

const mensaje = "Hola, me interesa el Sistema POS para Supermercado";

function irWhatsApp() {
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

document.getElementById("btnWhatsApp").addEventListener("click", irWhatsApp);
document.getElementById("btnWhatsApp2").addEventListener("click", irWhatsApp);