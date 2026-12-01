<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:A855F7,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20ESP32%20LED%20ENGINE&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • ESP32 LED ENGINE"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=A855F7&center=true&vCenter=true&width=760&lines=Two%20lighting%20zones.%20One%20real-time%20pixel%20renderer.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS)](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# ESP32 Firmware — LED Rendering Engine

This branch is reserved for the **ESP32-WROOM-32** firmware that directly drives both WS2812B lighting zones: the ceiling strip and the TV perimeter strip.

## Mission

The ESP32 is the real-time lighting endpoint. It receives validated configuration and effect commands from the Raspberry Pi coordinator, renders LED output locally and reports its state and capabilities.

## Hardware ownership

| Output | Responsibility |
|---|---|
| Ceiling WS2812B | Independent power, colour, effect and spatial mapping configuration |
| TV WS2812B | Independent power, colour, effect and perimeter mapping configuration |

Both zones are controlled by the same ESP32 but must remain logically independent. The L-shaped ceiling map and TV perimeter map are configuration data, not assumptions embedded in every effect.

## Planned firmware modules

- **Transport adapter:** MQTT command, acknowledgement and telemetry handling.
- **Protocol decoder:** validates the ALCU v1 envelope, request IDs, zone IDs and parameters.
- **Zone manager:** owns ceiling/TV configuration and state independently.
- **Pixel renderer:** maps logical pixels and segments to physical WS2812B indices.
- **Effect engine:** runs local effects without requiring a continuous server connection.
- **Power guard:** applies configured brightness/current safeguards and rejects invalid values.
- **Health reporter:** publishes firmware version, capabilities, uptime, faults and heartbeat.

These are target modules; they are not yet present as firmware source in this branch.

## Intended data path

```mermaid
flowchart LR
  PI[Raspberry Pi / MQTT] --> RX[Command receiver]
  RX --> VAL[Protocol + range validation]
  VAL --> Z[Ceiling / TV zone manager]
  Z --> FX[Local effect engine]
  FX --> MAP[Spatial pixel mapper]
  MAP --> OUT[WS2812B outputs]
  OUT --> TEL[State + telemetry]
  TEL --> PI
```

## Communication contract

- **Pi ↔ ESP32:** MQTT for commands, configuration, acknowledgements and telemetry.
- **Optional high-rate frames:** UDP may be evaluated after the MQTT control path is reliable.
- **ESP32 ↔ ESP8266:** ESP-NOW only where a tested use case requires it; radio-channel compatibility must be planned.

The common message format and topic names are defined in [Protocol v1](docs/PROTOCOL-V1.md).

## Planned command families

- Zone power and brightness
- RGB colour and colour temperature
- Effect selection and effect parameters
- Direction, segment and spatial-map configuration
- Scene application
- Device identify and administrative reboot

Unsupported commands must be rejected, not silently treated as successful.

## Hardware bring-up notes

The exact GPIO assignments, pixel counts, power injection layout, wire/fuse sizing and level-shifter selection are **not finalized** in this repository. Confirm the actual strip lengths and electrical design before connecting the installation. WS2812B strips require an appropriately rated external 5 V supply and a shared ground with the controller; software power limits do not replace safe wiring and protection.

## Current status

![Status](https://img.shields.io/badge/STATUS-Architecture defined-Firmware source pending</badge>

This branch currently carries the shared client/docs scaffold, not a buildable ESP32 firmware project. A future implementation should add its PlatformIO or Arduino project manifest, pinned libraries, board configuration, firmware source and bench-test instructions.

<div align="center">**ESP32 / PIXEL ENGINE**-*Render locally. Recover gracefully.*</div>
