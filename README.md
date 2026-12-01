<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:F97316,100:10172A&height=190&section=header&text=ALCU%20%E2%80%A2%20ALEXA%20BRIDGE&fontSize=48&fontColor=FFFFFF&animation=fadeIn&fontAlignY=36" width="100%" alt="ALCU • ALEXA BRIDGE"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=17&duration=2800&pause=800&color=F97316&center=true&vCenter=true&width=760&lines=Voice%20requests%20translated%20into%20safe%2C%20permission-checked%20commands.;AMBIENT%20LIGHTING%20CONTROL%20%E2%80%A2%20LOCAL%20FIRST;ONE%20ECOSYSTEM%20%E2%80%A2%20NINE%20SOFTWARE%20TRACKS )](https://git.io/typing-svg)

</div>

<p align="center">
  <img src="https://img.shields.io/badge/PROJECT-ALCU-10172A?style=for-the-badge&logo=github&logoColor=white"/>
  <img src="https://img.shields.io/badge/ARCHITECTURE-DISTRIBUTED-10172A?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/PROTOCOL-v1%20DRAFT-10172A?style=for-the-badge"/>
</p>

# Alexa Integration — Voice Control Bridge

This branch is reserved for integrating ALCU with Amazon Alexa. Alexa is an additional control surface; it is not a separate lighting controller.

## Mission

Translate supported Alexa smart-home directives into the same authenticated ALCU command model used by the web, Android and Windows clients.

## Planned capabilities

- Discover configured ALCU ceiling and TV zones as supported smart-home endpoints.
- Turn supported zones on or off.
- Set brightness and supported colours.
- Activate named scenes where the selected Alexa integration supports the capability.
- Report reachability and useful command errors.
- Expose only features actually advertised by the connected ALCU hardware.

## Integration path

The final deployment model is not yet selected. Two approaches can be evaluated:

| Option | Description | Considerations |
|---|---|---|
| Alexa Smart Home Skill | Cloud skill / Lambda-style endpoint with account linking | Requires secure cloud endpoint, account linking and credential handling |
| Local bridge | Local-network integration where supported | Alexa discovery and supported commands depend on the selected ecosystem and device model |

Do not assume a local bridge provides the same discovery or command support as a cloud Smart Home Skill.

## Architecture

```mermaid
flowchart LR
  A[Alexa request] --> BR[ALCU Alexa adapter]
  BR --> AUTH[Account + permission checks]
  AUTH --> API[HYPER HDR command API]
  API --> PI[Raspberry Pi coordinator]
  PI --> MQ[MQTT device layer]
  MQ --> DEV[ALCU devices]
  DEV --> PI
  PI --> BR
  BR --> A
```

## Command translation

Alexa directives should map to canonical ALCU server commands rather than inventing a second device protocol. Examples include:

- Power directive → `zone.set_power`
- Brightness directive → `zone.set_brightness`
- Colour directive → `zone.set_color`
- Scene activation → `scene.activate`

The adapter must check the target zone's declared capabilities before accepting a directive.

## Security

- Never commit Alexa client secrets, account tokens, private keys or cloud credentials.
- Use account linking or another supported authentication mechanism.
- Validate every incoming directive and authorize it before routing.
- Do not expose the MQTT broker directly to the internet.
- Return a truthful error when a device is offline or a capability is unsupported.

## Current status

<badge>Integration design · Skill/bridge source pending</badge>

This branch currently has no Alexa skill manifest, cloud function, local bridge service, account-linking implementation or deployment configuration. Alexa control is therefore a planned integration, not an active feature.

See [Protocol v1](docs/PROTOCOL-V1.md) for the shared command model.

<div align="center">**ALEXA / VOICE BRIDGE** · *Speak naturally. Execute deliberately.*</div>
