<div align="center">
  <img src="relink-mark.svg" alt="ReLink logo" width="100" height="100">

# ReLink

**Your controller has more games to play.**

[![Project status: v1.3](https://img.shields.io/badge/status-v1.3-087d74)](https://www.relink-app.co.uk/#status)
[![Linux: working](https://img.shields.io/badge/Linux-working-101827)](https://www.relink-app.co.uk/#status)
[![Windows: working](https://img.shields.io/badge/Windows-working-101827)](https://www.relink-app.co.uk/#status)

[Website](https://www.relink-app.co.uk) · [Downloads](https://github.com/Black-Sheep-Software/relink-app/releases/latest) · [Getting started](GETTING_STARTED.md) · [Report an issue](https://github.com/Black-Sheep-Software/relink-app/issues)

</div>

ReLink is an independent project by Black Sheep Software, giving Stadia Controllers more ways to play compatible games on Windows and Linux. It uses a Raspberry Pi receiver, connected over the controller's original Wi-Fi firmware - no cables, no Bluetooth re-pairing.

## Install your receiver in one command

```sh
curl -fsSL https://www.relink-app.co.uk/get-relink.sh | sudo sh
```

Run this on a blank Raspberry Pi (64-bit Raspberry Pi OS). It fetches and verifies the latest signed release, sets everything up, and prints your dashboard address when it's done. Read the script first - that's good practice for any `curl | sh` installer. Full walkthrough, including pairing a controller and installing a Windows/Linux client: [**Getting started**](GETTING_STARTED.md).

## Requirements

| | |
|---|---|
| **Controller** | A Stadia Controller on its original Wi-Fi-capable firmware ("Gotham" - production builds `269117`, `282115` and `316382` are confirmed working). **Not** the Bluetooth firmware many controllers were converted to when Google shut down Stadia - converting back to Wi-Fi firmware isn't supported yet (see [Roadmap](#roadmap)). |
| **Receiver** | A Raspberry Pi running 64-bit Raspberry Pi OS (Debian 13 "trixie"). Tested on a Pi 3 B+; any Pi meeting that should work. Wired Ethernet recommended for the Pi's own network link. A Proxmox LXC container also works, confirmed on real hardware, for anyone who'd rather self-host that way - see [Getting started](GETTING_STARTED.md#advanced-running-the-receiver-somewhere-other-than-a-pi). |
| **Client** | A Windows or Linux PC on the same local network as the Pi. |

## v1.3

Core functionality has been verified end to end on real hardware, including a from-scratch receiver setup.

- **Native Wi-Fi:** real controller input and rumble work with a ReLink-controlled receiver. Multiple Wi-Fi controllers can be connected at once and assigned to separate computers through the receiver dashboard; reconnection after a restart or update is still occasionally slower than expected.
- **Windows and Linux:** desktop companion apps connect to the Pi and provide connection, controller and battery status, an in-app controller setup wizard, and an in-game overlay triggered by the controller's Stadia button. Gameplay has been tested on both platforms; compatibility with all games and systems has not been established.
- **Headset audio:** PC game audio to the controller's headset works on both Windows and Linux. The reconnect delay and occasional dropout reported previously are fixed.
- **Microphone:** controller-to-PC microphone support now works on both Windows and Linux. Windows uses an automatic virtual-audio-cable detection method; a native driver-signed version remains blocked on Microsoft's driver-signing requirements, not needed for mic relay to work today.
- **Updates:** the Pi retrieves verified releases from GitHub, and paired clients can get updates from the Pi. Applying an update has been verified, on real hardware, not to disturb your pairing, controller names or hotspot credentials - only the receiver code itself changes, with the previous version kept for rollback. The Windows update flow has been tested end to end; the Linux update button now has an automated end-to-end test but hasn't been exercised in everyday real-world use yet.
- **Windows builds are not code-signed yet**, so Windows will show the publisher as unknown during setup.

See [Getting started](GETTING_STARTED.md) for the complete setup walkthrough and current known limitations.

## Roadmap

- A tool to convert a Stadia Controller back from the Bluetooth firmware many were converted to after Stadia shut down, to the Wi-Fi-capable firmware ReLink needs. Not available yet - today, ReLink requires a controller that's already running it.
- Windows code signing.
- A native, driver-signed Windows microphone path (the current virtual-cable method already works).
- A notification when your controller is charging over USB.
- Voice chat between players.
- Network speed and traffic-shaping profiles.

## Feedback and support

Found a problem or have an idea? Open an [issue](https://github.com/Black-Sheep-Software/relink-app/issues). Include your ReLink build, operating system, receiver setup, expected behaviour and what happened. Please remove personal information, pairing codes, passwords and controller identifiers from reports and screenshots.

---

ReLink is an independent project and is not affiliated with Google.
