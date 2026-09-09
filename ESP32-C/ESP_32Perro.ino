#include <TinyGPS++.h>
#include <WiFi.h>
#include <HTTPClient.h> // Agregamos esto para el envío

// --- Datos de tu Red ---
const char* ssid     = "iphone de maya"; 
const char* password = "brook";

// --- Configuración del Servidor ---
const char* serverPath = "http://12.20.10.8:3000/gps"; 

// --- Configuración GPS (Pines 16 y 17) ---
TinyGPSPlus gps;
HardwareSerial gpsSerial(2);   
#define RXD2 16   
#define TXD2 17   

void setup() {
  Serial.begin(115200);
  
  gpsSerial.begin(9600, SERIAL_8N1, RXD2, TXD2);
  Serial.println("\n--- Iniciando Nodo GPS ---");

  Serial.print("Conectando a: ");
  Serial.println(ssid);
  WiFi.begin(ssid, password);

  int timeout = 0;
  while (WiFi.status() != WL_CONNECTED && timeout < 30) {
    delay(500);
    Serial.print(".");
    timeout++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n[OK] ¡Conectado a la red de FIME!");
    Serial.print("IP asignada: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\n[!] No se pudo conectar.");
  }

  Serial.println("Esperando satélites...");
}

void loop() {
  // Procesar datos del GPS siempre
  while (gpsSerial.available() > 0) {
    gps.encode(gpsSerial.read());
  }

  static unsigned long timer = 0;
  if (millis() - timer > 2000) { // Enviamos cada 2 segundos
    Serial.println("================================");
    
    if (WiFi.status() == WL_CONNECTED) {
      Serial.println("Estado: ONLINE");

      // Si el GPS tiene señal, intentamos enviar al server
      if (gps.location.isValid()) {
        HTTPClient http;
        
        // Iniciamos la conexión al server
        http.begin(serverPath);
        http.addHeader("Content-Type", "application/json");

        // Armamos el JSON
        String jsonPayload = "{\"lat\":" + String(gps.location.lat(), 6) + 
                             ",\"lng\":" + String(gps.location.lng(), 6) + 
                             ",\"aceleracion\":0.00" + 
                             ",\"satelites\":" + String(gps.satellites.value()) + "}";

        int httpResponseCode = http.POST(jsonPayload);
        
        if (httpResponseCode > 0) {
          Serial.print("Datos enviados. Status: ");
          Serial.println(httpResponseCode);
        } else {
          Serial.print("Error al enviar: ");
          Serial.println(http.errorToString(httpResponseCode).c_str());
        }
        
        http.end(); // Cerramos la conexión para liberar memoria
      } else {
        Serial.println("GPS: Buscando señal...");
      }

    } else {
      Serial.println("Estado: OFFLINE (Reconectando...)");
      WiFi.begin(ssid, password);
    }

    timer = millis();
  }
}