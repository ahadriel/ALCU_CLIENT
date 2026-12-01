<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:F59E0B,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20UNO%20SENSOR%20NODE&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • UNO SENSOR NODE"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=F59E0B&center=true&vCenter=true&width=760&lines=A%20focused%20I%2FO%20controller%20for%20sensors%20and%20auxiliary%20hardware.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS)](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# Arduino UNO Firmware — Sensor & Auxiliary I/O

This branch is reserved for the **Arduino UNO** firmware that handles supported sensors and simple auxiliary inputs/outputs for ALCU.

## Mission

The UNO is a small, deterministic I/O endpoint. It reads attached sensors, handles explicitly assigned auxiliary signals and sends structured events to the NodeMCU ESP8266 over UART.

It is **not** the network server and it does **not** drive the main ceiling or TV LED strips.

## Responsibilities

- Sample configured sensors at appropriate intervals.
- Normalize readings into documented units and identifiers.
- Handle assigned auxiliary inputs/outputs with safe startup defaults.
- Send event and reading frames to the ESP8266 bridge.
- Validate incoming auxiliary commands against an allow-list.
- Report faults or invalid requests in a predictable format.

## Data path

```mermaid
flowchart LR
  S[Attached sensors] --> READ[Sampling + filtering]
  IO[Auxiliary I/O] <--> CTRL[Input/output controller]
  READ --> PACK[UART frame encoder]
  CTRL --> PACK
  PACK <-->|Serial link| ESP[NodeMCU ESP8266]
  ESP --> PI[Raspberry Pi / ALCU Core]
```

## Serial protocol

The shared draft uses newline-delimited UTF-8 JSON messages. A frame includes:

- `v`: protocol version
- `type`: message type such as `sensor.reading`
- `seq`: monotonically changing sequence number
- `payload`: sensor identifier, value and unit, or an allowed auxiliary command

Example:

```json
{"v":1,"type":"sensor.reading","seq":42,"payload":{"sensor":"temperature","value":26.4,"unit":"C"}}
```

UART framing, timeout behavior and the baud rate must be verified on the actual boards. Keep frames bounded and reject malformed or unknown messages.

## Hardware notes

UNO logic is 5 V while ESP8266 logic is 3.3 V. The UNO TX → ESP8266 RX path needs a suitable level-shifting interface. Do not connect a 5 V serial output directly to the ESP8266 input. Exact pin assignments and sensor inventory remain to be documented after the physical build is finalized.

## Current status

![Status](https://img.shields.io/badge/STATUS-Architecture defined-Firmware source pending</badge>

This branch currently contains no UNO sketch or board build configuration. The implementation should add a documented pin map, sensor drivers, non-blocking sampling, serial framing, validation and bench-test steps.

See [Protocol v1](docs/PROTOCOL-V1.md).

<div align="center">**UNO / SENSOR NODE**-*Measure clearly. Report reliably.*</div>
