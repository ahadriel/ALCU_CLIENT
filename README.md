<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0EA5E9,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20HYPER%20HDR%20CORE&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • HYPER HDR CORE"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=0EA5E9&center=true&vCenter=true&width=760&lines=The%20local%20coordinator%20behind%20every%20control%20surface.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS)](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# Raspberry Pi Server — HYPER HDR Core

This branch is reserved for the central ALCU coordinator running on the **Raspberry Pi 4B** with Raspberry Pi OS. CasaOS may host and manage supporting services; the Pi is connected to the home network over Ethernet.

## Mission

HYPER HDR Core is the trusted local coordination layer between user-facing clients and device firmware. It owns user sessions, configuration, command routing, scenes, automation and the aggregated system state.

## Planned services

| Service | Purpose |
|---|---|
| REST API | Authenticated client actions and configuration |
| WebSocket | Live device, zone and system updates |
| MQTT integration | Device commands, acknowledgements, telemetry and events |
| Device registry | Identity, availability, firmware and declared capabilities |
| Zone manager | Ceiling and TV configuration |
| Scene service | Saved lighting scenes and activation |
| Automation engine | Schedules and event-driven rules |
| Event/history store | Useful state and fault history |
| Alexa adapter | Permission-checked voice commands |

These are architecture targets. No server implementation is currently present in this branch.

## System position

```mermaid
flowchart TB
  subgraph Apps
    W[Web]
    A[Android]
    D[Windows]
    X[Alexa bridge]
  end
  API[Authenticated REST API]
  WS[WebSocket event service]
  CORE[ALCU command + state core]
  DB[(Local configuration / history)]
  MQ[MQTT broker adapter]
  W --> API
  A --> API
  D --> API
  X --> API
  API --> CORE
  WS <--> CORE
  CORE <--> DB
  CORE <--> MQ
  MQ <--> E32[ESP32 LED engine]
  MQ <--> E8266[ESP8266 gateway]
```

## API contract

The draft base path is `/api/v1`. Initial endpoint groups include:

- `/health` and `/ready` for liveness and readiness
- `/devices` for device registry and capabilities
- `/devices/{id}/commands` for validated commands
- `/zones` for zone configuration
- `/scenes` for saved scenes and activation
- `/automations` for automation rules
- `/system/status` for aggregated health

WebSocket clients connect to `/ws/v1` and authenticate during connection setup.

## Command lifecycle

1. Authenticate the requesting client.
2. Validate the command and user permission.
3. Check that the target device advertises the requested capability.
4. Route the versioned command through MQTT.
5. Wait for the device acknowledgement.
6. Publish authoritative state and the command result to clients.

A request must not be reported as completed merely because it was accepted by the API.

## Reliability and security

- Keep the core useful on the local network when external cloud services are unavailable.
- Do not expose MQTT or device-control ports directly to the public internet.
- Use per-device broker credentials and topic ACLs.
- Validate values and enforce conservative LED limits before forwarding commands.
- Resynchronise device state after reconnect.
- Keep secrets outside Git and use authenticated client access.

## Current status

![Status](https://img.shields.io/badge/STATUS-Architecture defined-Server source pending</badge>

This branch currently has no API server, database schema, service manifest or MQTT broker integration. A future implementation should include reproducible installation/deployment instructions and tests that validate the shared protocol.

See [Protocol v1](docs/PROTOCOL-V1.md) and [Platform Architecture](docs/PLATFORM-ARCHITECTURE.md).

<div align="center">**HYPER HDR CORE**-*Local first. Coordinated everywhere.*</div>
