# ALCU Platform Architecture

## Project layout and branch ownership

The `main` branch is the integration baseline. Platform branches are intentionally separated so firmware and clients can be developed independently and merged back through pull requests.

| Branch | Responsibility |
|---|---|
| `main` | Stable integration, shared contracts and release coordination |
| `web-app` | Browser dashboard |
| `android-apk` | Android application and APK build |
| `windows-exe` | Windows desktop client and EXE build |
| `rpi-server` | Raspberry Pi coordinator, local API, WebSocket service and MQTT broker integration |
| `esp32-firmware` | ESP32-WROOM-32 LED engine for ceiling and TV strips |
| `esp8266-firmware` | NodeMCU ESP8266 peripheral bridge |
| `uno-firmware` | Arduino UNO sensor and auxiliary I/O firmware |
| `alexa-integration` | Alexa integration, skill/bridge and smart-home capability mapping |

## Device responsibilities

### Raspberry Pi 4B — ALCU Server
- Runs the central ALCU service and MQTT broker.
- Provides authenticated local REST API and WebSocket updates to the web, Android and Windows clients.
- Coordinates scenes, automations, device state, configuration and event history.
- Bridges supported Alexa requests into the same permission-checked ALCU command layer.
- Keeps the core lighting system usable on the local network if external cloud services are unavailable.

### ESP32-WROOM-32 — LED controller
- Owns the ceiling and TV WS2812B outputs as independent zones.
- Renders effects locally and applies validated colour, brightness, segment and scene commands.
- Keeps the last valid safe effect running if the Pi connection is temporarily lost.
- Reports status, capabilities, faults and LED configuration to the Pi.

### NodeMCU ESP8266 — Peripheral bridge
- Connects supported wireless peripherals and forwards their events to the Pi.
- Communicates with the Pi over MQTT on the local network.
- Uses ESP-NOW for the ESP32 link only where channel planning and reliability testing support it.
- Does not directly drive the main LED strips in the initial design.

### Arduino UNO — Sensor and auxiliary controller
- Reads supported sensors and handles simple auxiliary inputs/outputs.
- Communicates with the ESP8266 bridge over UART.
- Reports sensor values and events through the bridge; the UNO is not treated as a network server.

## Communication contracts

- Pi to ESP32: MQTT for commands/status; optional UDP for high-rate lighting frames after protocol and reliability testing.
- Pi to ESP8266: MQTT for commands, peripheral events and status.
- ESP32 to ESP8266: ESP-NOW where required, with a documented fixed-channel strategy.
- ESP8266 to UNO: UART with defined baud rate, message framing, validation and timeout behavior.
- Client applications to Pi: authenticated REST for configuration/actions and WebSocket for live state.
- All message payloads should be versioned and validated. Device reconnects must resynchronise state safely.

## Client applications

The web dashboard, Android app and Windows app are separate clients of the same Pi API. They should share command names, capability metadata, scene formats and permission rules. The Android and Windows branches must produce their own installable packages; the web branch remains deployable as a static web client.

## Alexa compatibility

Alexa support is an integration layer, not a separate lighting controller. The initial capability mapping should include:
- Discover ALCU as a smart-home device or room/zone endpoints.
- Turn ceiling and TV zones on or off.
- Set brightness and supported colours.
- Activate named ALCU scenes where Alexa's supported device model permits it.
- Expose only capabilities that the configured hardware actually supports.
- Report reachable/unreachable state and useful command errors.

A cloud-connected Alexa Smart Home Skill may require an AWS Lambda endpoint, account linking and secure credentials. A local bridge can be evaluated for local-network integrations, but Alexa device discovery and command support depend on the chosen integration path. Never commit tokens, passwords, private keys or cloud secrets to the repository.

## Safety, reliability and implementation rules

- Validate brightness, LED counts, power limits and effect parameters on both the Pi and ESP32.
- Use conservative defaults for LED power and thermal limits; software limits do not replace correctly rated power supplies, wiring, fusing or common ground.
- Treat strobe-like effects as optional and provide conservative rate/intensity limits.
- Require authentication for control and administration; guest access should be read-only by default.
- Keep local lighting control functional when internet or Alexa services are unavailable.
- Do not advertise a feature as implemented until firmware, server and client behavior have been tested together.

## Parallel delivery model

All platform tracks are developed concurrently against the shared protocol contract. No platform is required to wait for another to begin implementation.

1. Keep `docs/PROTOCOL-V1.md` synchronized across platform branches.
2. Each branch owns its implementation and its own CI/build workflow.
3. Contract CI runs on pushes and pull requests for every platform branch.
4. Platform-specific build/test jobs are added as each branch commits its real project manifest and toolchain configuration; the current CI is a contract-validation baseline, not a claim that all application binaries already build.
5. Integrate through pull requests into `main`; run cross-platform integration tests before release.
6. Breaking protocol changes require a reviewed version bump and coordinated migration across all tracks.

The web Pages deployment workflow remains separate and continues to deploy the `client/` directory from `main`.
