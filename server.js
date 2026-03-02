const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { SerialPort } = require("serialport");
const { ReadlineParser } = require("@serialport/parser-readline");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

// Simulación temporal de datos
setInterval(() => {
  const lat = 25.67 + (Math.random() - 0.5) * 0.01;
  const lng = -100.31 + (Math.random() - 0.5) * 0.01;
  const movimiento = Math.random() > 0.5 ? 1 : 0;

  const data = `${lat},${lng},${movimiento}`;
  console.log("Simulado:", data);
  io.emit("gpsData", data);

}, 3000);

// BORRRLO DSPS LOS //

// ⚠️ Después cambiarás el COM
//const port = new SerialPort({
  //path: "COM3",                   // ⚠ Cambiar por tu puerto real
  //baudRate: 9600
//});

//const parser = port.pipe(new ReadlineParser({ delimiter: "\r\n" }));

//parser.on("data", (data) => {
  //console.log("Datos recibidos:", data);
  //io.emit("gpsData", data);
//});

server.listen(3000, "0.0.0.0", () => {
  console.log("Servidor en http://localhost:3000");
});