# Ludo — Downloads

Classic Ludo for friends. Play on one device, or over your home Wi-Fi.

## Get the game

| Platform | How |
|---|---|
| **Windows (host / laptop)** | Download **`Ludo-Setup-x.y.z.exe`** from the [latest release](../../releases/latest) and run it. |
| **Android / iPhone / iPad / Mac / any browser** | Open **https://YOUR-USERNAME.github.io/ludo-downloads/** and install it (see below). Works offline for Same Device play. |

> Replace `SULEMAN505` with the GitHub username that owns this repo.

### Install on your phone
- **Android (Chrome):** open the link → menu ⋮ → **Install app**.
- **iPhone / iPad (Safari):** open the link → Share → **Add to Home Screen**.
- **Windows / Mac (Chrome or Edge):** open the link → install icon in the address bar.

## Play together over Wi-Fi
1. One person installs **Ludo** (Windows installer) on a laptop and opens it.
2. In the app choose **Local Wi-Fi → Create Room**. It shows an address like `http://192.168.1.20:3000` and a 5-letter room code.
3. Friends connect to the **same Wi-Fi**, open that address in their phone browser, choose **Local Wi-Fi → Join Room** and type the code.
4. When Windows asks about the firewall the first time, click **Allow** (Private networks).

No account, no internet game server and no paid hosting required.

## Windows security warning?
The installer is not code-signed, so Windows SmartScreen may show "Windows protected your PC". Click **More info → Run anyway**. You can verify the download against `SHA256SUMS.txt` on the release page:
`certutil -hashfile Ludo-Setup-x.y.z.exe SHA256`

## Releases
See the [Releases](../../releases) page for version notes.
