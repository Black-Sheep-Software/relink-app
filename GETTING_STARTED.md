# Getting started with ReLink

ReLink connects a Stadia Controller, using its original Wi-Fi firmware, to a Raspberry Pi receiver, which sends controller input (and your game's audio, to the controller's headset) to a paired Windows or Linux computer. This guide covers setting up a receiver, installing a client, and pairing a controller.

Core functionality - pairing, controller input, headset audio, controller mic, and the signed update pipeline - has been verified end to end on real hardware, but see [Known limitations](#known-limitations) below before you start.

## What you need

- **A Stadia Controller already running its original Wi-Fi-capable firmware** (internally called "Gotham" - the confirmed-working production builds are `269117`, `282115` and `316382`; your dashboard shows the exact build once a controller's connected). This is **not** the Bluetooth firmware many controllers were converted to when Google shut down Stadia. Converting a controller back from Bluetooth to Wi-Fi firmware isn't something ReLink can do for you yet - see the [Roadmap](#roadmap) below.
- A Raspberry Pi to act as the receiver, running 64-bit Raspberry Pi OS (Debian 13 "trixie"). Tested on a Raspberry Pi 3 B+; any Pi meeting that requirement should work. Wired Ethernet is recommended for the Pi's own network connection.
- A Windows or Linux computer on the same local network as the Pi.
- A current release from the [releases page](https://github.com/Black-Sheep-Software/relink-app/releases/latest).

Keep the Pi dashboard on a trusted local network, and protect its sign-in password and pairing codes the same way you'd protect any admin credential.

## Set up your Pi receiver

If you already have a configured ReLink Pi, skip to [Choose a download](#choose-a-download).

Flash Raspberry Pi OS (64-bit, Debian 13 "trixie") onto your Pi the normal way (e.g. with Raspberry Pi Imager), boot it, and make sure it can reach the internet. Then, over SSH or a local terminal, run:

```sh
curl -fsSL https://www.relink-app.co.uk/get-relink.sh | sudo sh
```

Read the script before you run it - that's good practice for any `curl | sh` installer, this one included. It downloads the current ReLink Pi installer bundle, checks it against its own checksum manifest, and runs the real installer.

What to expect:

- System packages get installed and both radios get unblocked.
- The latest signed ReLink release is downloaded and verified.
- Partway through, you'll be asked to **choose a password for the Pi dashboard** - type it directly into the terminal; it's never taken as a command-line argument or logged.
- When it finishes, it prints the dashboard's address (`https://<your-pi's-ip>:8766`) and the name of the Wi-Fi network your controller will join (`ReLink-Controller` by default).

Open that dashboard address in a browser, accept the certificate warning (it's self-signed - that's expected on a local network), and sign in with the password you just chose.

This script always installs whatever release is currently published as "latest." Once set up, the Pi checks for new releases on its own and can apply them from the dashboard's Updates page - doing so does not wipe your configuration (pairing, controller names, hotspot credentials); only the receiver code itself is replaced, and the previous version is kept for rollback.

## Choose a download

- **Windows:** download `ReLink-Setup-….exe` from the [releases page](https://github.com/Black-Sheep-Software/relink-app/releases/latest). Setup asks for administrator approval and installs the app and any needed virtual-controller components. **Windows builds are not code-signed yet**, so Windows will show the publisher as unknown - this is expected, not a sign something's wrong.
- **Linux:** download `ReLink-Linux-….AppImage`. The app needs permission to create a virtual controller through `/dev/uinput`. If it reports `/dev/uinput` as denied, add this udev rule (as root, then unplug/replug or log out and back in) rather than running the app as root to work around it:

  ```
  echo 'KERNEL=="uinput", TAG+="uaccess"' | sudo tee /etc/udev/rules.d/71-relink-uinput.rules
  sudo udevadm control --reload-rules && sudo udevadm trigger
  ```
- **Already have a client installed?** Use **Connection options → Check for updates** while connected to the Pi. The Windows update flow (in-app button through to restart) has been tested end to end; the Linux update button's full flow hasn't been verified in real use yet, even though the update mechanism itself has.

To start the Linux AppImage from a terminal (replace the filename with whatever you actually downloaded):

```sh
cd ~/Downloads
chmod +x ./ReLink-Linux-….AppImage
./ReLink-Linux-….AppImage --appimage-extract-and-run
```

The extraction option avoids depending on AppImage FUSE support. Desktop menu integration and automatic startup aren't established for every distribution yet.

## Pair and assign a controller

1. Open the Pi's dashboard and create a pairing code under **Computers**. Treat the code as a secret.
2. Open ReLink on your computer and enter the pairing code. Keep the client running while playing.
3. Connect the controller: turn it off, hold Y and press the Stadia button until its light blinks orange, then scan for it and send the network details - either from the app itself (**Add a controller**) or from the dashboard's **Setup** view.
4. If you have more than one controller, use **Computers → Controller assignments** to choose which computer each one sends input to. This has been tested with two controllers routed to two separate computers.
5. Check the client, and a game or controller tester, for input. The client may show the receiver as connected while it's waiting for a controller actually assigned to that computer.

Restarting or updating the Pi briefly interrupts controller input; reconnection is occasionally slower than expected (see [Known limitations](#known-limitations)). Battery reporting is controller-driven and can take a few minutes to arrive after connecting.

## Advanced: running the receiver somewhere other than a Pi

The receiver doesn't have to be a dedicated Raspberry Pi - running it inside
a Proxmox LXC container is confirmed working too, for anyone who'd rather
use existing virtualization infrastructure than a separate device. There
isn't a one-command installer for this yet like `get-relink.sh` above, so
it's a more manual setup. If you'd like to try it, open an
[issue](https://github.com/Black-Sheep-Software/relink-app/issues) and
we're happy to help.

## Known limitations

- **Microphone (controller to PC) now works on both Windows and Linux**, relaying the controller's own mic to your PC. On Windows this uses an automatic virtual-audio-cable detection method rather than a signed driver; a native driver-signed version exists but remains blocked on Microsoft's driver-signing requirements - not needed for mic relay to work today.
- **Windows builds are not code-signed yet**, so Windows will show the publisher as unknown during setup.
- **The Linux update button's full update-and-restart flow has an automated end-to-end test now, but hasn't been exercised in everyday real-world use** yet, even though the underlying update mechanism has been tested and proven to preserve configuration.
- Interrupted installs, power loss during an update, and using an administrator account different from the signed-in Windows user are all untested recovery scenarios.

## Roadmap

- A tool to convert a Stadia Controller back from the Bluetooth firmware many were converted to after Stadia shut down, to the Wi-Fi-capable firmware ReLink needs. Not available yet.
- Windows code signing.
- A native, driver-signed Windows microphone path (the current virtual-cable method already works).
- A notification when your controller is charging over USB.
- Voice chat between players.
- Network speed and traffic-shaping profiles.

## Help improve ReLink

Report problems or suggestions in [GitHub Issues](https://github.com/Black-Sheep-Software/relink-app/issues). Include the client build, operating system, what happened and steps to reproduce. Never post pairing codes, dashboard passwords, controller identifiers or private network details.
