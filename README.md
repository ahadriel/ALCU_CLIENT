<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00D9FF,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20HYPER%20HDR&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • HYPER HDR"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=00D9FF&center=true&vCenter=true&width=760&lines=A%20distributed%20lighting%20platform%2C%20built%20one%20layer%20at%20a%20time.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS )](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# ALCU — Ambient Lighting Control Unit

**ALCU** is a local-first, distributed ambient-lighting platform. Its HYPER HDR architecture separates the user interfaces, coordinator, LED renderer and peripheral controllers so each part can evolve independently.

> [!IMPORTANT]
> **Repository status:** this repository currently contains the browser UI prototype, shared architecture/protocol documentation and CI/deployment scaffolding. The platform-specific firmware, server and native-app implementations are not yet present. The branch descriptions below define their intended responsibilities, not completed features.

## System at a glance

```mermaid
flowchart TB
  subgraph Clients
    WEB[Web dashboard]
    AND[Android app]
    WIN[Windows app]
    ALEX[Alexa integration]
  end
  PI[Raspberry Pi 4B<br/>ALCU coordinator]
  ESP32[ESP32-WROOM-32<br/>Ceiling + TV LED engine]
  ESP8266[NodeMCU ESP8266<br/>Peripheral gateway]
  UNO[Arduino UNO<br/>Sensors + auxiliary I/O]
  WEB -->|REST + WebSocket| PI
  AND -->|REST + WebSocket| PI
  WIN -->|REST + WebSocket| PI
  ALEX -->|Authenticated commands| PI
  PI <-->|MQTT / optional UDP| ESP32
  PI <-->|MQTT| ESP8266
  ESP32 <-->|ESP-NOW, where validated| ESP8266
  ESP8266 <-->|UART| UNO
```

## Hardware baseline

| Component | Responsibility |
|---|---|
| Raspberry Pi 4B · Raspberry Pi OS / CasaOS · Ethernet | Local coordinator, API, state, scenes and integrations |
| ESP32-WROOM-32 | Drives both independent WS2812B ceiling and TV zones |
| NodeMCU ESP8266 | Peripheral gateway and UNO bridge |
| Arduino UNO | Sensor and auxiliary I/O endpoint |
| WS2812B strips | Addressable ceiling and TV lighting |

## Branch map

| Branch | Software component | Responsibility |
|---|---|---|
| `main` | Integration baseline | Shared contracts, architecture, CI and release coordination |
| `web-app` | Browser dashboard | Responsive lighting control UI |
| `android-apk` | Android client | Native mobile control app and APK packaging |
| `windows-exe` | Windows client | Desktop control app and EXE packaging |
| `rpi-server` | HYPER HDR Core | Local API, WebSocket, MQTT coordination and state |
| `esp32-firmware` | LED engine | Ceiling/TV rendering, effects and device telemetry |
| `esp8266-firmware` | Peripheral gateway | Peripheral events and UNO UART transport |
| `uno-firmware` | Sensor controller | Sensor sampling and auxiliary I/O |
| `alexa-integration` | Voice bridge | Alexa capability mapping into the server command layer |

## Shared protocol

All tracks align to [ALCU Protocol v1](docs/PROTOCOL-V1.md). The current draft defines:

- MQTT topics and a versioned JSON message envelope
- Authenticated REST commands and WebSocket state events
- Canonical zone commands for power, brightness, colour, colour temperature, effects and configuration
- ESP8266 ↔ UNO newline-delimited UART frames
- Device capability declarations, acknowledgements, reconnect and validation rules

See [Platform Architecture](docs/PLATFORM-ARCHITECTURE.md) and [Hardware & Communication](docs/HARDWARE-COMMUNICATION.md).

## Run the current web prototype

No build tools or dependencies are required:

1. Clone the repository.
2. Open `client/index.html` in a modern browser.

The current UI uses simulated local state. It does **not** connect to MQTT, the Pi server or physical LEDs yet.

## Development workflow

1. Work in the branch that owns the component.
2. Keep shared payloads and command names compatible with `docs/PROTOCOL-V1.md`.
3. Add component-specific source, tests and build instructions to that branch.
4. Open a pull request into `main`.
5. Validate the integrated system before calling a feature production-ready.

## Engineering principles

- Local control should remain useful without external cloud services.
- Clients talk to the Pi API; they do not publish directly to device topics.
- The ESP32 remains responsible for rendering ordinary effects locally.
- Capabilities are advertised by devices, never assumed by the UI.
- Secrets stay out of Git; commands are authenticated, validated and acknowledged.
- Electrical design, power limits, fusing and signal integrity must be verified independently of software.

<div align="center">

**ALCU / HYPER HDR**  
*Your room. Your light. Your control.*

</div>
