# ALCU Hall Ambilight — Setup & Operating Manual

> **ALCU** means **Ambient Lighting Control Unit**. This manual documents the current hall-lighting build and the next steps to complete it. It deliberately separates features that are working from features that are still experimental.

## 1. Current build at a glance

| Component | Current configuration |
|---|---|
| Main controller | ESP32-WROOM-32 |
| LED firmware | WLED **0.16.1.0** |
| TV ambient strip | 180 WS2812B LEDs, ESP32 GPIO17, WLED segment 0 |
| Ceiling strip | 300 WS2812B LEDs, ESP32 GPIO16, WLED segment 1 |
| Total LEDs | 480 |
| Lighting processor | Raspberry Pi 4B (8 GB) |
| Ambient-light software | Hyperion.NG |
| ESP32 address used during setup | `192.xxx.xx.xxx` |
| Previous software | HyperHDR was removed; this build uses Hyperion.NG |

**Important:** The TV strip has been identified successfully through Hyperion and WLED. That confirms the Hyperion-to-WLED connection and LED mapping. A complete HDMI-source-to-TV-lighting test, and the ceiling colour-following bridge, are separate verification steps and must not be treated as completed until tested.

## 2. Safety first

- Get a parent/adult's permission and have them supervise physical wiring, soldering, power connections, and any work involving mains-powered equipment.
- Switch off and unplug the LED power supply before changing LED wiring. Never move LED data or power wires while the circuit is powered.
- Do not connect a 5 V LED power line directly to an ESP32 GPIO. GPIO pins are signal pins, not LED power outputs.
- Check polarity and common ground before powering the strip. A wrong connection can damage the ESP32, LEDs, or power supply.
- Keep the Pi, ESP32, power supply, and connectors ventilated and away from liquids. Stop if anything smells hot, becomes unusually hot, sparks, or behaves unexpectedly.
- Do not exceed the ratings of the power supply, wiring, connectors, or LED strip. The LED supply must be sized for the actual strip and brightness; do not assume the controller's USB supply can power the LEDs.

## 3. Hardware layout

### LED mapping

| WLED segment | Purpose | LED count | ESP32 pin |
|---|---|---:|---:|
| Segment 0 | TV perimeter / Ambilight | 180 | GPIO17 |
| Segment 1 | L-shaped ceiling strip | 300 | GPIO16 |

The ESP32 runs both LED outputs. Hyperion sends the TV's edge-mapped colours to the WLED TV segment. The planned ceiling behaviour is different: the ceiling should show a single smoothed colour derived from the overall colour of the TV perimeter.

### Before powering up

1. Confirm the TV strip data wire goes to GPIO17 and the ceiling strip data wire goes to GPIO16.
2. Confirm both LED strips and the ESP32 share a suitable common ground.
3. Confirm the LED power wiring and polarity with an adult supervising the build.
4. Confirm the two LED outputs are configured as separate WLED outputs/segments with the correct LED counts.
5. Keep the brightness low for the first test.

## 4. Start-up checklist

1. Make sure the LED wiring has been checked and the LED power supply is switched off.
2. Start the Raspberry Pi and allow Raspberry Pi OS and its network connection to come up.
3. Power the ESP32 and wait for it to connect to Wi-Fi.
4. Open the WLED web interface at the ESP32's current IP address. The address used during the recorded setup was `http://192.168.29.228`; if the router assigns a different address, use the current address instead.
5. Open the Hyperion.NG web interface on the Pi.
6. Confirm WLED is reachable before starting any lighting tests.

If a device does not appear, check its power, Wi-Fi connection, and IP address first. Do not change several settings at once.

## 5. WLED configuration

The installed firmware for this build is **WLED 0.16.1.0**. Keep this version in mind when following instructions or comparing screenshots; menu names can differ between releases.

### LED outputs and segments

1. Open WLED **Config → LED Preferences**.
2. Check that the TV output is assigned to GPIO17 with 180 LEDs.
3. Check that the ceiling output is assigned to GPIO16 with 300 LEDs.
4. Save the settings and allow WLED to restart if it requests it.
5. Open the WLED main interface and confirm that the TV and ceiling sections are represented as separate segments.
6. Use the segment controls to test each strip separately at low brightness.

Expected segment arrangement:

- **Segment 0:** TV strip, 180 LEDs.
- **Segment 1:** Ceiling strip, 300 LEDs.

Do not assume the segment numbers are correct just because the LED counts look right. Confirm the selected segment actually controls the intended physical strip.

### Realtime sync settings

The current setup uses WLED's realtime sync settings so Hyperion can target the TV/main segment.

1. Open **Config → Sync Interfaces**.
2. Find the **Realtime** settings.
3. Enable **Use main segment only**.
4. Set the main segment to **Segment 0** (the 180-LED TV strip).
5. Save the settings.

This setting is intended to keep the realtime TV feed on the TV segment rather than spreading it across the ceiling segment. Verify this with a test before relying on it.

## 6. Hyperion.NG setup

Hyperion.NG is installed and running on the Raspberry Pi. HyperHDR is not part of the current build.

### Connect Hyperion to WLED

1. Open the Hyperion.NG web configuration.
2. Go to the LED hardware/device configuration area.
3. Add or select the WLED network device.
4. Let Hyperion discover the WLED controller if discovery is available. The ESP32 used during setup was at `192.168.29.228`.
5. Confirm the detected LED count is **180** for the TV output.
6. If Hyperion offers to overwrite the LED layout with the detected device count, check that the target is the TV strip and then accept.
7. Save/apply the device configuration.
8. Use Hyperion's **Identify** function to confirm the physical TV strip responds.

**Known-good checkpoint:** The Identify test has worked, and the TV strip has been connected through Hyperion → WLED → ESP32.

### TV LED layout

The TV strip needs an LED layout that follows the physical placement around the screen.

1. Open Hyperion's LED layout editor.
2. Set the layout to represent the 180 physical LEDs around the TV.
3. Match the start position and direction to the actual strip installation.
4. Check the top, sides, and bottom against the physical strip.
5. Save the layout.
6. Use Identify or a colour test to check that the correct physical areas respond.

If the colours appear on the wrong side, correct the layout/start position rather than randomly changing GPIO assignments.

## 7. HDMI capture and Ambilight verification

The HDMI capture adapter previously used was identified as a VC34D / MS2131-type device. The passthrough behaviour observed during troubleshooting depended on USB power. Treat this as a device-specific observation, not a universal property of all capture adapters.

### Verification sequence

1. Confirm the HDMI source is connected through the capture device using the intended source → capture input → display passthrough arrangement.
2. Confirm the capture device has the USB power it requires.
3. Open Hyperion's live video/capture preview.
4. Confirm that the preview shows the actual HDMI picture, not just a black frame.
5. Start Hyperion's LED output.
6. Check that the TV strip follows the colours around the screen.
7. Change to a scene with clearly different colours and verify that the strip updates.

If the live preview shows colours but the physical TV strip does not, troubleshoot the Hyperion output/WLED connection. If the physical strip responds to Identify but the capture preview is black, troubleshoot the HDMI capture path separately. This keeps the two possible fault areas separate.

Do not change resolution, refresh rate, capture settings, and LED mapping all at once. Change one setting, test, and note the result.

## 8. Planned ceiling colour-following feature

### Intended behaviour

- The **TV strip** displays edge-mapped Ambilight colours from Hyperion.
- The **ceiling strip** displays one smooth, unified colour that follows the overall colour of the TV perimeter.
- The ceiling colour should transition gradually rather than flicker with every small change.

### Proposed signal flow

```text
HDMI source
    │
    ▼
HDMI capture device
    │
    ▼
Hyperion.NG on Raspberry Pi
    ├── realtime LED output ──► WLED Segment 0 ──► TV strip (180 LEDs)
    │
    └── LED snapshot/API ──► colour averaging + smoothing bridge
                                  │
                                  ▼
                            WLED Segment 1
                                  │
                                  ▼
                         Ceiling strip (300 LEDs)
```

The bridge is a **planned Raspberry Pi-side software component**, not a confirmed working feature yet. It is intended to read Hyperion's processed LED colours, calculate a representative colour, smooth changes, and send that colour to WLED's ceiling segment using the WLED JSON API.

The representative colour would be calculated from the perimeter LED snapshot. That is an average of Hyperion's processed LED colours, not a mathematically exact average of every pixel in the full HDMI video frame.

### Before implementing the bridge

Record these values from the actual installation instead of guessing:

- Hyperion JSON/API port.
- Hyperion instance ID.
- Hyperion API authentication requirements, if enabled.
- WLED controller's current IP address.
- Confirmed WLED segment ID for the ceiling (expected Segment 1).

Then test whether ordinary WLED JSON API updates to Segment 1 can coexist with Hyperion's realtime stream to Segment 0 on the installed WLED 0.16.1.0 firmware. If the two outputs interfere, stop and revise the approach rather than repeatedly sending commands.

Useful official documentation:

- [Hyperion WLED device documentation](https://docs.hyperion-project.org/user/leddevices/network/wled.html)
- [Hyperion JSON API overview](https://api.hyperion-project.org/json-api-commands-overview-1023995m0)
- [Hyperion LED snapshot API](https://api.hyperion-project.org/getledssnapshot-17058363e0)
- [WLED JSON API documentation](https://kno.wled.ge/interfaces/json-api/)

## 9. Troubleshooting

| Symptom | Check first |
|---|---|
| WLED page does not open | ESP32 power, Wi-Fi connection, and current IP address |
| Identify does nothing | Hyperion device enabled, WLED reachable, correct output selected |
| Wrong strip responds | GPIO/output mapping and WLED segment assignment |
| Only part of a strip lights | LED count, connector, data direction, and power connections |
| TV preview is black | HDMI source, capture input, USB power, and Hyperion capture configuration |
| Preview works but TV LEDs do not follow | Hyperion LED output, WLED device connection, realtime settings, and main segment |
| Ceiling reacts when TV realtime output starts | Recheck WLED main-segment/realtime settings; do not assume segment isolation is working |
| Colours flicker or jump | Check data connection and power stability; for the planned bridge, add smoothing and avoid excessive update rates |

Always change one thing at a time and record what changed.

## 10. Completion checklist

### Working / previously verified

- [x] ESP32 running WLED 0.16.1.0.
- [x] TV strip assigned to GPIO17.
- [x] Ceiling strip assigned to GPIO16.
- [x] TV strip detected by Hyperion/WLED.
- [x] Hyperion Identify test successfully activated the TV strip.

### Still to verify or implement

- [ ] Confirm the HDMI live preview displays the intended source reliably.
- [ ] Confirm full HDMI-to-TV-strip Ambilight operation.
- [ ] Confirm the ceiling stays independent of Hyperion realtime output.
- [ ] Implement the Raspberry Pi ceiling colour bridge.
- [ ] Test smoothing, update rate, and stable operation over a longer session.
- [ ] Document the actual Hyperion port and instance ID used by this installation.

## 11. Project rules

1. Keep the TV and ceiling outputs separate.
2. Do not reintroduce HyperHDR into this build; the current software choice is Hyperion.NG.
3. Do not change the confirmed WLED version casually. The current installed version is 0.16.1.0.
4. Do not describe planned bridge functionality as complete until it has been tested on the real hardware.
5. Keep a note of every working setting before making a change.
6. Prioritise stable operation and safe wiring over adding extra features.

---

*ALCU — Ambient Lighting Control Unit*  
*Hall Ambilight build manual. Update this file whenever a hardware connection, firmware version, or verified software setting changes.*
