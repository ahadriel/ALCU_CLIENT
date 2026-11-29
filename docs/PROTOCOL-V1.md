# ALCU Shared Protocol — Version 1

Status: Draft baseline for parallel implementation. Breaking changes require a new major protocol version.

## 1. System roles

- `rpi-server`: authority for users, configuration, scenes, automation, command routing and state aggregation.
- `esp32-firmware`: authoritative executor for ceiling and TV LED outputs.
- `esp8266-firmware`: peripheral bridge; transports supported peripheral events.
- `uno-firmware`: sensor and auxiliary I/O endpoint behind the ESP8266 UART bridge.
- `web-app`, `android-apk`, `windows-exe`: API clients; never publish directly to device topics.
- `alexa-integration`: translates Alexa directives into the same authenticated server command API.

## 2. Naming and versioning

- Protocol identifier: `alcu`.
- Protocol version: `1`.
- JSON encoding: UTF-8.
- Timestamps: ISO-8601 UTC strings.
- Units: brightness is integer percent (0–100); durations are milliseconds; temperatures are Celsius.
- Device IDs are stable configured identifiers, e.g. `esp32-main`, `esp8266-bridge`, `uno-sensors`.
- Zone IDs: `ceiling`, `tv`; additional zones must be declared in device capabilities.
- Unknown fields must be ignored by receivers; invalid required fields must be rejected with an error response.
- Commands carry unique `request_id` values to support deduplication.

## 3. Common envelope

All MQTT JSON messages use this envelope:

```json
{
  "protocol": "alcu",
  "version": 1,
  "type": "command",
  "message_id": "uuid",
  "timestamp": "2026-11-29T12:00:00Z",
  "source": "rpi-server",
  "target": "esp32-main",
  "payload": {}
}
```

Allowed `type` values: `command`, `ack`, `state`, `event`, `telemetry`, `error`, `heartbeat`.

Acknowledgements include `request_id`, `status` (`accepted`, `completed`, `rejected`) and optional `error_code` / `message`.

## 4. MQTT topic contract

Base prefix: `alcu/v1`.

| Topic | Publisher | Purpose |
|---|---|---|
| `alcu/v1/devices/{device_id}/state` | device | Retained current state |
| `alcu/v1/devices/{device_id}/telemetry` | device | Sensor and health telemetry |
| `alcu/v1/devices/{device_id}/events` | device | Device events and faults |
| `alcu/v1/devices/{device_id}/heartbeat` | device | Availability heartbeat |
| `alcu/v1/devices/{device_id}/commands` | server | Commands addressed to device |
| `alcu/v1/devices/{device_id}/acks` | device | Command acknowledgements |
| `alcu/v1/bridge/uno/rx` | ESP8266 | Validated UNO readings/events |
| `alcu/v1/server/status` | server | Server availability |

Use QoS 1 for commands, acknowledgements, state and important events. Telemetry may use QoS 0 where loss is acceptable. Retain state and availability only; never retain one-shot commands. Configure a Last Will for device offline status. Broker ACLs must restrict each device to its own publish/subscribe topics.

## 5. REST API (Pi server)

Base path: `/api/v1`. All endpoints require authenticated sessions/tokens except explicitly public health/readiness probes.

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | Liveness |
| GET | `/ready` | Dependency readiness |
| GET | `/devices` | List devices and availability |
| GET | `/devices/{id}` | Device details/capabilities |
| POST | `/devices/{id}/commands` | Send validated device command |
| GET | `/zones` | List configured LED zones |
| GET/PUT | `/zones/{id}` | Read/update zone configuration |
| GET/POST | `/scenes` | List/create scenes |
| GET/PUT/DELETE | `/scenes/{id}` | Read/update/delete scene |
| POST | `/scenes/{id}/activate` | Activate scene |
| GET/POST | `/automations` | List/create automations |
| GET/PUT/DELETE | `/automations/{id}` | Manage automation |
| GET | `/system/status` | Aggregated system status |

Mutating requests accept an `Idempotency-Key` header. Return standard HTTP status codes and JSON errors with `code`, `message`, and `request_id`. Validate user permissions and device capabilities server-side.

## 6. WebSocket events

Endpoint: `/ws/v1`. Authenticate during connection establishment. Event frame:

```json
{
  "protocol": "alcu",
  "version": 1,
  "event": "device.state",
  "timestamp": "2026-11-29T12:00:00Z",
  "data": {}
}
```

Initial event names: `device.online`, `device.offline`, `device.state`, `device.telemetry`, `device.fault`, `zone.state`, `scene.activated`, `automation.executed`, `system.notice`.

Clients must reconnect with bounded backoff and refresh authoritative state after reconnect.

## 7. Canonical command model

Commands are server-routed and capability-checked. Initial command names:

- `device.identify`, `device.reboot` (admin permission required)
- `zone.set_power`
- `zone.set_brightness`
- `zone.set_color`
- `zone.set_color_temperature`
- `zone.set_effect`
- `zone.set_direction`
- `zone.configure`
- `scene.activate`

Example payload:

```json
{
  "request_id": "uuid",
  "command": "zone.set_color",
  "params": {
    "zone_id": "ceiling",
    "color": {"r": 30, "g": 140, "b": 255}
  }
}
```

Brightness must be 0–100. RGB channels must be 0–255. LED count and power settings must be bounded by the server's validated device configuration and firmware safety limits. A command must not claim success until the target device acknowledges it.

## 8. Device discovery and capabilities

A device state document should include:

```json
{
  "device_id": "esp32-main",
  "device_type": "esp32_led_controller",
  "firmware_version": "0.1.0",
  "protocol_version": 1,
  "online": true,
  "capabilities": ["zone.power", "zone.brightness", "zone.color", "zone.effect"],
  "zones": ["ceiling", "tv"]
}
```

Capabilities are declarations, not assumptions. The server and clients must hide or disable controls unsupported by the connected hardware.

## 9. ESP8266 ↔ UNO UART framing

UART is a byte stream; receivers must not assume one read equals one message. Use newline-delimited UTF-8 JSON frames, maximum 256 bytes per frame, with a required `type`, `seq` and `payload`.

Example:
```json
{"v":1,"type":"sensor.reading","seq":42,"payload":{"sensor":"temperature","value":26.4,"unit":"C"}}
```

The ESP8266 validates frame length, JSON structure, sequence and allowed sensor identifiers before forwarding data. UNO firmware must use a fixed, documented baud rate selected during bench validation. Electrical UART levels must be compatible with the receiving device; UNO 5V TX must not be connected directly to a 3.3V ESP8266 RX.

## 10. UDP high-rate frame transport (optional)

UDP frame streaming is not part of the required control plane. It may be enabled only after the reliable MQTT command/state path is working. Define packet version, sequence number, frame ID, zone ID, payload length and integrity check before implementation. Drop stale/out-of-order frames and fall back to the last valid locally rendered effect on loss.

## 11. Security and resilience

- Never expose the MQTT broker or device control ports directly to the public internet.
- Use authenticated API access, broker ACLs and per-device credentials.
- Do not commit secrets, tokens, private keys or Wi-Fi passwords.
- Local lighting must continue safely when internet, Alexa or a client app is unavailable.
- Device reconnect must publish availability and current state, then accept a server resynchronisation.
- Reject malformed, stale, out-of-range and unsupported commands.
- Apply conservative LED current/power limits in firmware; software limits do not replace suitable power supplies, wiring, fusing or thermal design.
- Strobe-like effects require conservative configurable limits and must not be the default.

## 12. Compatibility policy

Every implementation must report its protocol version and firmware/app version. Minor compatible additions may add optional fields or capabilities. Breaking changes require a new major protocol version and an explicit migration plan. Keep contract examples and tests in the repository; changes to this document must be reviewed alongside affected platform implementations.
