int pirReja1 = 4;
int pirReja2 = 5;
int pirPeligro1 = 18;
int pirPeligro2 = 19;

void setup() {

  Serial.begin(115200);

  pinMode(pirReja1, INPUT);
  pinMode(pirReja2, INPUT);
  pinMode(pirPeligro1, INPUT);
  pinMode(pirPeligro2, INPUT);

  Serial.println("Sistema PIR iniciado");
}

void loop() {

  // sensores de reja
  if (digitalRead(pirReja1) || digitalRead(pirReja2)) {

    Serial.println("MOVIMIENTO_REJA");
  }

  // sensores peligrosos
  if (digitalRead(pirPeligro1) || digitalRead(pirPeligro2)) {

    Serial.println("ZONA_PELIGROSA");
  }

  delay(500);
}