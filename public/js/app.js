const socket = io();

let contadorAlertas = 0;
let sonido = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg");

// Crear mapa
let map = L.map('map').setView([25.67, -100.31], 15);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

// Ícono personalizado de mascota
let iconoMascota = L.icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/616/616408.png",
  iconSize: [40, 40],
});

// Crear marcador con ícono
let marker = L.marker([25.67, -100.31], { icon: iconoMascota }).addTo(map);

// Coordenadas de zona segura
const zonaLat = 25.67;
const zonaLng = -100.31;

// Dibujar círculo visual de zona segura
let circuloZona = L.circle([zonaLat, zonaLng], {
  color: 'green',
  fillColor: '#2ecc71',
  fillOpacity: 0.2,
  radius: 500 // metros aproximados
}).addTo(map);

socket.on("gpsData", function(data) {

  const partes = data.split(",");
  const lat = parseFloat(partes[0]);
  const lng = parseFloat(partes[1]);
  const movimiento = partes[2] == "1";

  // Actualizar texto
  document.getElementById("lat").textContent = lat.toFixed(6);
  document.getElementById("lng").textContent = lng.toFixed(6);

  document.getElementById("movimiento").textContent =
    movimiento ? "Movimiento detectado 🐕" : "Sin movimiento";

  // Mover marcador
  marker.setLatLng([lat, lng]);
  map.setView([lat, lng]);

  // Calcular distancia simple
  let distancia = Math.sqrt(
    Math.pow(lat - zonaLat, 2) +
    Math.pow(lng - zonaLng, 2)
  );

  const alerta = document.getElementById("alerta");
  const led = document.getElementById("led");

  if (distancia > 0.01) {

    alerta.textContent = "⚠ Fuera de zona segura";
    alerta.classList.remove("seguro");
    alerta.classList.add("peligro");

    led.classList.remove("seguro");
    led.classList.add("peligro");

    contadorAlertas++;
    document.getElementById("contadorAlertas").textContent = contadorAlertas;

    sonido.play();

  } else {

    alerta.textContent = "🐾 Zona segura";
    alerta.classList.remove("peligro");
    alerta.classList.add("seguro");

    led.classList.remove("peligro");
    led.classList.add("seguro");

  }

});