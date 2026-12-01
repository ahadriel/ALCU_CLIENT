<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:34D399,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20ANDROID%20CLIENT&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • ANDROID CLIENT"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=34D399&center=true&vCenter=true&width=760&lines=Your%20lighting%20control%20surface%2C%20ready%20for%20the%20mobile%20screen.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS )](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# Android App — Mobile Control Client

This branch is reserved for the Android ALCU application and its installable APK build.

## Mission

Provide a mobile-first control surface for the same ALCU system exposed by the web dashboard. Android is a client of HYPER HDR Core; it should not implement a second, competing device-control protocol.

## Planned experience

- Device and zone overview for ceiling and TV lighting.
- Independent zone power, brightness, colour and supported effects.
- Scene browsing and activation.
- Live connection and device availability indicators.
- Mapping and configuration views appropriate to a phone or tablet.
- Clear offline, reconnecting, unsupported-feature and command-error states.

## Architecture

```mermaid
flowchart LR
  UI[Android UI] --> VM[App state / view models]
  VM --> API[Authenticated REST client]
  VM <--> WS[WebSocket state stream]
  API --> PI[Raspberry Pi / HYPER HDR Core]
  WS <--> PI
  PI --> MQTT[MQTT device layer]
```

The app communicates with the Pi using the shared `/api/v1` REST API and `/ws/v1` WebSocket contract. It must not publish directly to device MQTT topics.

## Suggested implementation boundaries

- UI and navigation
- Session and endpoint configuration
- API client and request models
- WebSocket connection and reconnect handling
- Device/zone state repository
- Scene and automation screens
- APK packaging and release workflow

The technology stack and minimum Android version are not yet fixed by this branch. Choose and document them when the actual Android project is introduced.

## Build and installation

<badge>Android project pending</badge>

There is currently no Gradle project, Android manifest, source tree or APK artifact in this branch, so an APK cannot yet be built from it. Once those files are added, document the JDK/Gradle/Android SDK requirements and provide a reproducible debug and release build.

## Compatibility rules

- Follow [Protocol v1](docs/PROTOCOL-V1.md).
- Render only capabilities reported by the connected device.
- Treat device acknowledgements and server state as authoritative.
- Store credentials securely; never hard-code tokens or Wi-Fi passwords.
- Keep the app useful when the phone temporarily loses network connectivity.

<div align="center">**ANDROID / MOBILE CLIENT** · *The ALCU cockpit in your pocket.*</div>
