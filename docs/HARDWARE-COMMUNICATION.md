# HYPER HDR hardware and communication baseline

## Confirmed hardware
- Raspberry Pi 4B, Raspberry Pi OS + CasaOS, Ethernet
- ESP32-WROOM-32: both ceiling and TV WS2812B outputs
- NodeMCU ESP8266: peripheral gateway
- Arduino UNO: sensors and auxiliary I/O
- WS2812B RGB addressable LEDs

## Logical outputs
1. Ceiling: L-shaped spatial map, independent pixel count, pixel order, zones, effects and brightness.
2. TV: perimeter spatial map, independent pixel count, pixel order, zones, effects and brightness.

## Protocol plan
| Link | Protocol | Use |
|---|---|---|
| Pi ↔ ESP32 | MQTT | Commands, configuration, telemetry, scene selection |
| Pi ↔ ESP32 | UDP | High-rate screen/frame data when required |
| Pi ↔ ESP8266 | MQTT | Gateway commands and health/status |
| ESP32 ↔ ESP8266 | ESP-NOW | Low-latency peer messages |
| ESP8266 ↔ UNO | UART | Sensor packets and auxiliary commands |

ESP-NOW and Wi-Fi share the ESP radio/channel. The access point channel must be compatible with both ESP boards; channel changes require reconnect handling.

## Reliability principles
- ESP32 renders ordinary effects locally and continues its last valid effect if the Pi is unavailable.
- Commands include version, source, sequence number and acknowledgement/status response.
- Device heartbeat and reconnect logic are required.
- The Pi is coordinator, not a dependency for basic local lighting.
- HyperLED integration remains an adapter until its actual interface is confirmed.

## Electrical design — not yet finalized
GPIO selections, LED counts, supply sizing, power injection, fuse/wire sizing and exact UART pin assignments are intentionally uncommitted until physical boards and LED runs are measured/verified. WS2812B strips require suitable external 5V power; share ground. Use a suitable 5V-to-3.3V level interface from UNO TX to ESP8266 RX, and a suitable data buffer for LED signal integrity where required.

## Prototype boundary
The browser client is currently a visual/demo prototype. It does not discover devices, publish MQTT messages, transmit UDP frames, persist scenes, or control real LEDs yet.
