<div align="center">
  <img src="relink-mark.svg" alt="ReLink logo" width="100" height="100">

# ReLink

**Your controller has more games to play.**

[![Project status: early access](https://img.shields.io/badge/status-early%20access-087d74)](https://www.relink-app.co.uk/#status)
[![Linux: working](https://img.shields.io/badge/Linux-working-101827)](https://www.relink-app.co.uk/#status)
[![Windows: working](https://img.shields.io/badge/Windows-working-101827)](https://www.relink-app.co.uk/#status)

[Website](https://www.relink-app.co.uk) · [Downloads](https://github.com/Black-Sheep-Software/relink-app/releases/latest) · [Getting started](GETTING_STARTED.md) · [Report an issue](https://github.com/Black-Sheep-Software/relink-app/issues)

</div>

ReLink is an independent project by Black Sheep Software, giving Stadia Controllers more ways to play compatible games on a computer. It uses a Raspberry Pi receiver and companion apps for Windows and Linux, connected over the controller's original Wi-Fi firmware.

## Early access

ReLink is still being built and tested; it is not a finished general release. Core functionality has been verified end to end on real hardware, including a from-scratch receiver setup. See [Getting started](GETTING_STARTED.md) for the full walkthrough.

- **Setting up a receiver:** a one-command installer (`curl -fsSL https://www.relink-app.co.uk/get-relink.sh | sudo sh`) turns a blank Raspberry Pi into a configured receiver, including fetching and verifying the signed release itself. Verified end to end on real hardware.
- **Native Wi-Fi:** real controller input and rumble work with a ReLink-controlled receiver. Multiple Wi-Fi controllers can be connected at once and assigned to separate computers through the receiver dashboard; reconnection after a restart or update is still occasionally slower than expected.
- **Windows and Linux:** desktop companion apps connect to the Pi and provide connection, controller and battery status. Gameplay has been tested on both platforms; compatibility with all games and systems has not been established.
- **Headset audio:** PC game audio to the controller's headset has been confirmed working on real hardware on both Windows and Linux. It can still occasionally cut out during play or take a while to resume after a controller reconnects; both are known, unresolved issues.
- **Microphone:** controller-to-PC microphone support is not available in this release. A working version exists in development but needs either a driver-signing step that isn't reasonable to ask of ordinary users, or a content bug fixed in its simpler fallback; see [Getting started](GETTING_STARTED.md#known-limitations) for details.
- **Updates:** the Pi retrieves verified releases from GitHub, and paired clients can get updates from the Pi. Applying an update has been verified, on real hardware, not to disturb your pairing, controller names or hotspot credentials - only the receiver code itself changes, with the previous version kept for rollback. The Windows update flow has been tested end to end; the Linux update button's full flow still needs a real-world test.

See [Getting started](GETTING_STARTED.md) for the complete setup walkthrough, downloads, and current known limitations.

## Feedback and support

Found a problem or have an idea? Open an [issue](https://github.com/Black-Sheep-Software/relink-app/issues). Include your ReLink build, operating system, receiver setup, expected behaviour and what happened. Please remove personal information, pairing codes, passwords and controller identifiers from reports and screenshots.

---

ReLink is an independent project and is not affiliated with Google.
