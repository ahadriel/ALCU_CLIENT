# EONIS HYPER HDR

A local-first client for the EONIS Ambient Lighting Control Unit (ALCU).

## Current hardware target

- Raspberry Pi 4B (Raspberry Pi OS + CasaOS, Ethernet): HYPER HDR Core and coordination services
- ESP32-WROOM-32: independent WS2812B ceiling and TV outputs
- NodeMCU ESP8266: peripheral gateway
- Arduino UNO: sensors and auxiliary I/O

## Client prototype

The first milestone is a responsive browser-based control dashboard with a simulated device state. It is a UI prototype only: no hardware connection or real lighting commands are implemented yet.

### Run locally

Open `client/index.html` in a modern browser. No build tools or dependencies are required.

## Planned communication

- Pi ↔ ESP32: MQTT for commands/configuration/telemetry; UDP for high-rate frame data
- Pi ↔ ESP8266: MQTT
- ESP32 ↔ ESP8266: ESP-NOW (same compatible 2.4 GHz channel)
- ESP8266 ↔ UNO: UART

Electrical pin assignments, LED counts, power sizing, and production protocol details remain to be validated before connecting hardware.
