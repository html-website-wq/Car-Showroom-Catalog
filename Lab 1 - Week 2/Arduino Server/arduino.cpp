// Arduino Sketch: car_telemetry_ino

void setup() {
    Serial.begin(9600); // Start serial communication
}

void loop() {
    int speed = random(0, 120);     // Simulated speed (0-120 km/h)
    int temp = random(20, 100);     // Simulated engine temp (°C)

    // Send the data in JSON-like format
    Serial.print("{\"speed\": ");
    Serial.print(speed);
    Serial.print(", \"temperature\": ");
    Serial.print(temp);
    Serial.println("}");

    delay(1000);    // Send data every second
}