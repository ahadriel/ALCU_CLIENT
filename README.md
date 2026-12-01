<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:22C55E,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20ESP8266%20GATEWAY&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • ESP8266 GATEWAY"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=22C55E&center=true&vCenter=true&width=760&lines=The%20bridge%20between%20network%20control%20and%20physical%20peripherals.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS)](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# ESP8266 Firmware — Peripheral Gateway

This branch is reserved for the **NodeMCU ESP8266** peripheral gateway. It connects supported auxiliary peripherals to the ALCU network and acts as the communication bridge for the Arduino UNO.

## Mission

The ESP8266 is a transport and peripheral gateway—not the primary LED renderer. The ESP32 owns both WS2812B lighting zones. The ESP8266 forwards validated peripheral events and status to the Raspberry Pi coordinator.

## Responsibilities

- Maintain a local-network MQTT connection to HYPER HDR Core.
- Receive and publish supported peripheral events.
- Exchange framed serial messages with the Arduino UNO over UART.
- Validate frame size, message type, sequence and allowed sensor identifiers.
- Report gateway availability, reconnects and useful diagnostics.
- Use ESP-NOW with the ESP32 only when a concrete feature requires it and radio-channel testing confirms compatibility.

## Intended data path

```mermaid
flowchart LR
  UNO[Arduino UNO] <-->|UART frames| UART[Serial parser]
  UART --> VALID[Validate + normalize]
  VALID --> MQTT[MQTT gateway]
  MQTT <--> PI[Raspberry Pi / ALCU Core]
  ESP32[ESP32 LED engine] <-->|Optional ESP-NOW| PEER[Peer link]
  PEER --- MQTT
```

## UART contract

The shared draft specifies newline-delimited UTF-8 JSON frames with a maximum frame length of 256 bytes. Each frame carries a version, type, sequence number and payload. The receiver must treat UART as a byte stream: one serial read is not guaranteed to equal one complete message.

Example sensor event:

```json
{"v":1,"type":"sensor.reading","seq":42,"payload":{"sensor":"temperature","value":26.4,"unit":"C"}}
```

The UNO TX voltage must be compatible with the ESP8266 RX input. A 5 V UNO signal must not be connected directly to a 3.3 V ESP8266 input; use an appropriate level interface.

## MQTT role

The ESP8266 publishes validated bridge data to the versioned `alcu/v1` topic namespace. It should only publish to topics authorized for its device identity. Broker credentials and Wi-Fi secrets must never be committed to source control.

## Current status

![Status](https://img.shields.io/badge/STATUS-Architecture defined-Firmware source pending</badge>

This branch currently has no NodeMCU firmware project or compiled gateway. The future implementation should add a board/toolchain manifest, pinned dependencies, UART parser, MQTT adapter, reconnect strategy and hardware test procedure.

See [Protocol v1](docs/PROTOCOL-V1.md) for message framing and [Hardware & Communication](docs/HARDWARE-COMMUNICATION.md) for the planned links.

<div align="center">**ESP8266 / PERIPHERAL GATEWAY**-*Small bridge. Big system.*</div>
