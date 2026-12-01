<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:60A5FA,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20WINDOWS%20DESKTOP&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • WINDOWS DESKTOP"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=60A5FA&center=true&vCenter=true&width=760&lines=A%20desktop%20command%20centre%20for%20ambient%20lighting.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS )](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# Windows App — Desktop Control Client

This branch is reserved for the Windows desktop ALCU client and its packaged EXE installer or portable executable.

## Mission

Bring the ALCU control experience to Windows while keeping all device logic centralized in HYPER HDR Core. The desktop client is another authenticated API client—not a direct MQTT controller.

## Planned capabilities

- Desktop overview of devices, zones and connection health.
- Independent ceiling and TV controls.
- Colour, brightness, effect and scene controls.
- Live state updates and clear connection diagnostics.
- Optional compact or tray-oriented access, if supported by the chosen framework.
- Windows packaging, versioning and update strategy.

## Architecture

```mermaid
flowchart LR
  UI[Windows desktop UI] --> APP[Application state]
  APP --> API[REST API client]
  APP <--> WS[WebSocket client]
  API --> PI[Raspberry Pi / HYPER HDR Core]
  WS <--> PI
  PI --> DEV[Device network]
```

## Planned software layers

1. **Presentation:** desktop windows, controls and accessible navigation.
2. **Application state:** selected zone, current device state and pending commands.
3. **Networking:** authenticated REST requests and WebSocket events.
4. **Persistence:** non-secret user preferences and server endpoint configuration.
5. **Packaging:** reproducible Windows build and signed release process where practical.

The UI framework and packaging technology have not yet been selected.

## Build and release

<badge>Windows project pending</badge>

This branch currently has no Windows application project, dependency manifest, packaging configuration or EXE artifact. Once the project is added, document the supported Windows versions, SDK/toolchain, build commands and output path.

## Integration contract

- Use `/api/v1` for authenticated actions and configuration.
- Use `/ws/v1` for live device and system updates.
- Do not connect directly to MQTT device topics.
- Respect the capability list returned by the server.
- Do not display a command as successful before its acknowledgement arrives.

See [Protocol v1](docs/PROTOCOL-V1.md).

<div align="center">**WINDOWS / DESKTOP CLIENT** · *A command centre for your room.*</div>
