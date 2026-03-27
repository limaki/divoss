
const telefono = "5491132168372";

// mensaje personalizado
const mensaje = "Hola, me interesa el Sistema POS para Kiosco";

// función para abrir WhatsApp
function irWhatsApp() {
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

// botones
document.getElementById("btnWhatsApp").addEventListener("click", irWhatsApp);
document.getElementById("btnWhatsApp2").addEventListener("click", irWhatsApp);