# ALCU — Ambient Lighting Control Unit

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:00D9FF,100:10172A&height=180&section=header&text=ALCU&fontSize=54&fontColor=FFFFFF&animation=fadeIn&fontAlignY=38" width="100%" alt="ALCU — Ambient Lighting Control Unit" />
</p>

<p align="center">
  <strong>YOUR SPACE. YOUR LIGHT. YOUR CONTROL.</strong><br />
  A local-first control-surface concept for a multi-zone ambient lighting system.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-UI%20prototype-00A6C7?style=for-the-badge" alt="UI prototype" />
  <img src="https://img.shields.io/badge/platform-web-10172A?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Web" />
  <img src="https://img.shields.io/badge/dependencies-none-10172A?style=for-the-badge" alt="No dependencies" />
</p>

## What is ALCU?

**ALCU (Ambient Lighting Control Unit)** is the planned control interface for an ambient-lighting setup built around independently controllable lighting zones. The long-term goal is one clean interface for lighting, scenes, LED layout planning, synchronization and connected devices.

This repository currently contains the **front-end concept/prototype**. It is a static browser application; it does not yet send commands to WLED, Hyperion, an ESP32, or a Raspberry Pi server.

## Current project status

| Area | Current state |
|---|---|
| Browser dashboard | Prototype implemented |
| Live-control screen | Local visual preview only |
| Scene studio | Preview palettes; scene persistence is not implemented |
| LED mapping studio | Visual layout scaffold; no saved pixel map |
| Sync engine | UI concept only; no bridge connected |
| Device manager | Planned topology displayed as demo data |
| Feature Lab | 300-item feature catalogue; selections saved in this browser |
| WLED / Hyperion connection | Not implemented in this client |
| Raspberry Pi backend / API | Not included in this repository |

> [!NOTE]
> A control shown in the interface is not necessarily a working hardware feature. The prototype deliberately labels simulated and planned areas. Do not treat demo indicators as live device status.

## Screens in the prototype

- **Overview** — project overview, status cards and quick scene previews.
- **Live control** — colour, brightness and effect controls for the on-screen preview.
- **LED mapping** — draft layouts for the ceiling and TV LED runs.
- **Scene studio** — preview scene palettes such as Midnight Drive, Aurora, Cinema and Focus.
- **Sync engine** — concept modes for independent zones and cross-zone colour coordination.
- **Devices** — planned controller topology.
- **Feature Lab** — search and filter the feature catalogue, then save a personal build list in browser local storage.

## Intended hardware layout

The current physical lighting build is planned around one ESP32-WROOM-32 running WLED and two WS2812B outputs:

| Zone | LED count | ESP32 data pin | Intended role |
|---|---:|---:|---|
| TV perimeter | 180 | GPIO 17 | Screen-reactive ambient lighting through Hyperion |
| Ceiling | 300 | GPIO 16 | Independent ambient zone; future coordinated colour output |
| **Total** | **480** | — | Two independently addressed zones |

The Raspberry Pi 4B is the host for the local lighting software. The current working software direction is **WLED + Hyperion.NG**. The ceiling-colour coordination method is still being developed and tested.

These hardware details describe the project build, **not a live integration in this web client**.

## Repository structure

```text
ALCU_CLIENT/
├── client/
│   ├── index.html       # Main application layout and views
│   ├── styles.css       # Visual design and responsive styling
│   ├── app.js           # Navigation and prototype interactions
│   └── features.js      # Feature Lab catalogue
├── docs/
│   ├── HARDWARE-COMMUNICATION.md
│   ├── PLATFORM-ARCHITECTURE.md
│   ├── PROTOCOL-V1.md
│   └── visuals/
└── README.md
```

## Run locally

No package manager, build step or framework installation is required for the current prototype.

1. Clone the repository:
   ```bash
   git clone https://github.com/ahadriel/ALCU_CLIENT.git
   cd ALCU_CLIENT
   ```
2. Open `client/index.html` in a modern browser.

If your browser restricts local-file behaviour, start a simple local web server from the repository root:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000/client/](http://localhost:8000/client/).

## GitHub Pages

The application entry point is **`client/index.html`**. If publishing with GitHub Pages, configure the Pages source/workflow to publish the `client/` directory (not the repository root). Check the Actions run after deployment; a successful workflow should publish a Pages artifact and provide the deployed URL.

## Technology

- HTML
- CSS
- Vanilla JavaScript
- Browser `localStorage` for the Feature Lab selection list
- Google Fonts: DM Sans and Space Grotesk

There is no framework or package installation required by the current client.

## Development notes

- Keep the ALCU identity and visual language consistent.
- Keep prototype behaviour clearly separated from real device control.
- Do not add fake online/offline states or imply that a device command succeeded when no backend is connected.
- When a backend is introduced, document its API contract, authentication, connection lifecycle and error handling before wiring controls to it.
- Keep credentials, Wi-Fi passwords, API tokens and other secrets out of the repository.
- Validate electrical ratings, power distribution and wiring independently of the user interface.

## Architecture and planning documents

The repository also contains broader platform planning documents:

- [Platform architecture](docs/PLATFORM-ARCHITECTURE.md)
- [Hardware and communication](docs/HARDWARE-COMMUNICATION.md)
- [Protocol v1 draft](docs/PROTOCOL-V1.md)

These documents describe the wider planned platform. They should not be read as proof that every described service, protocol or device integration is already implemented in this client.

## Roadmap

1. Refine the responsive ALCU dashboard and its two-zone visual model.
2. Finalise the local control API and connection model.
3. Add a real WLED control adapter with clear connection/error states.
4. Integrate Hyperion status and TV ambient-light controls where supported.
5. Implement the ceiling-colour coordination bridge and test both zones together.
6. Replace demo device data with actual discovery and telemetry.
7. Add persistent scenes, LED mapping and configuration.

## Project

**ALCU — Ambient Lighting Control Unit**  
*Your space. Your light. Your control.*
