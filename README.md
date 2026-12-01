<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00D9FF,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20WEB%20CONTROL&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • WEB CONTROL"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=00D9FF&center=true&vCenter=true&width=760&lines=The%20browser%20cockpit%20for%20every%20lighting%20zone.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS)](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# Web App — Browser Control Surface

The `web-app` branch owns the browser-based ALCU dashboard: the visual cockpit for ceiling and TV lighting, scene concepts, mapping, synchronization controls, connected-device status and the feature catalogue.

## What this component is for

- Give the user one responsive control surface for the ALCU system.
- Present ceiling and TV as independent zones, with a shared master-control concept.
- Organize controls for colour, brightness, effects, mapping, scenes and sync.
- Provide a feature-lab catalogue so planned capabilities can be selected and reviewed.
- Consume the Pi server's authenticated REST API and WebSocket state stream when that backend exists.

## Current implementation

| File | Role |
|---|---|
| `client/index.html` | Dashboard structure and views |
| `client/styles.css` | Layout, responsive styling and visual system |
| `client/app.js` | Navigation and client-side interactions |
| `client/features.js` | Feature catalogue data |
| `docs/PROTOCOL-V1.md` | Shared API/device contract |

**Current status:** this is a browser UI prototype. Colour, brightness, scene and navigation interactions update demo state in the browser; they do not send real lighting commands. Hardware discovery, authentication, persistent scenes, MQTT and live device telemetry are not implemented in this branch yet.

## UI areas

- **Overview:** system-oriented dashboard landing page.
- **Live control:** colour and brightness preview controls.
- **LED mapping:** planned spatial configuration for ceiling and TV strip layouts.
- **Scene studio:** planned scene creation and activation workflow.
- **Sync engine:** planned TV/screen and zone synchronization controls.
- **Devices:** planned device health and capability view.
- **Feature lab:** browsable feature catalogue and local selection.

## Run locally

```bash
git clone https://github.com/ahadriel/ALCU_CLIENT.git
cd ALCU_CLIENT
git switch web-app
```

Open `client/index.html` directly in a modern browser. There is currently no package install or build step.


## System data path

<div align="center">

<img src="docs/visuals/architecture.svg" width="100%" alt="WEB CONTROL → CORE animated architecture diagram"/>

</div>
## Planned connection to HYPER HDR Core

The intended integration is:

1. Authenticate with the Raspberry Pi server.
2. Fetch zones, devices and supported capabilities from `/api/v1`.
3. Send user actions through authenticated REST commands.
4. Subscribe to `/ws/v1` for live state and device events.
5. Re-fetch authoritative state after reconnect; never assume a command succeeded before acknowledgement.

The browser app must not connect directly to device MQTT topics.

## Development rules

- Keep the UI responsive and keyboard accessible.
- Render controls from device capability declarations.
- Clearly distinguish demo state from connected hardware state.
- Keep API names and payloads aligned with [Protocol v1](docs/PROTOCOL-V1.md).

<div align="center">**WEB CONTROL / ALCU**-*One dashboard. Two independent light zones.*</div>
