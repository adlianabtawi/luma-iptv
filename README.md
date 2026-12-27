# Luma IPTV

*English · [Svenska](README.sv.md)*

A free IPTV player for Samsung TVs (Tizen) that runs as a **TizenBrew** module. It is laid out like TiviMate, with a grid TV guide, a live preview, fast channel switching and favorites.

The app contains no channels. You use your own playlist (M3U or Xtream Codes).

> The app is available in English, Swedish and Arabic. Change the language under Settings → Appearance → Language.

## Features

- **Playlists:** M3U/M3U8 links and Xtream Codes (server + username + password). You can add several playlists and switch between them.
- **Add from your phone:** the TV shows a QR code, so you can enter the playlist on your phone instead of typing with the remote.
- **TV guide (EPG):** XMLTV (`.xml` and `.xml.gz`). The guide is loaded automatically from the playlist (`url-tvg`) or the Xtream server, and you can also set your own URL. Channels are matched on `tvg-id`, or on the channel name when there is no ID.
- **Grid guide** with programme details and a preview in the corner. Press OK to play a channel in the preview, and OK again for full screen.
- **Full screen:** change channel with up/down or CH+/CH−, open the channel list with OK, jump to a channel by number, and show an info banner with now/next and a progress bar.
- **Groups**, **Favorites**, **Recently watched** and **Search**.
- **Edit groups:** rename groups, change their order, hide groups and remove individual channels from a group.
- **Playback:** the TV's built-in player is tried first. If a channel doesn't start, the app switches to HLS.js or mpegts.js automatically.
- The playlist is stored on the TV and refreshed in the background once a day.

## Install on your TV

TizenBrew must already be installed. If TizenTube works on your TV, it is.

1. Open TizenBrew and press the **green** button to open the module manager.
2. Choose **Add GitHub module** and enter `adlianabtawi/luma-iptv@main`.
3. Press the green button again to go back to the module list, and start **Luma IPTV**.

If you have made your own fork, enter `your-username/luma-iptv@main` in step 2 instead.

Keep `@main` at the end. Without it, jsDelivr, which TizenBrew loads modules through, can keep serving an old version for a long time. With `@main`, restarting the app is enough to get the latest version.

## Remote control

| Button | Guide | Full screen |
|---|---|---|
| Up/down | Move between channels | Change channel |
| Left/right | Browse through time (left on the current programme opens the groups) | Left: channel list, right: info |
| OK | Play in the preview. OK again goes full screen | Channel list (switch group with left/right) |
| Hold OK | Channel menu (favorite, remove from group, edit group) | Channel list |
| CH+ / CH− | Scroll one page | Change channel |
| Numbers | Jump to channel number | Switch to channel number |
| Red | Add or remove favorite | Favorite |
| Green | Search | Search |
| Yellow | Groups | Channel list |
| Blue | Settings | Settings |
| Back | Back to now → exit | Hide banner → guide |

## How it works

The module has two parts:

- **`dist/index.html` + `dist/app.js`:** the app itself, which TizenBrew opens in its web view. The code is compiled to ES5 so that it also runs on older TVs (Tizen 3, Chromium 47).
- **`dist/service.js`:** a small Node.js service that TizenBrew starts on the TV when the app opens. It does three things:
  - **Proxy** on `127.0.0.1:18765`. IPTV servers rarely send CORS headers, so the app loads playlists and EPG data through the proxy.
  - **EPG parsing.** XMLTV files can be hundreds of MB. The service streams them, keeps only the programmes for your channels within a few days, and sends the app only what is on screen.
  - **Phone page** on port `18766` on your home network, which receives playlists from your phone.

TizenBrew modules have no access to Tizen's own APIs (such as AVPlay), so video is played with the HTML5 video element, which handles HLS natively on Samsung TVs.

## Development

```bash
npm install
npm run build      # builds dist/
npm run dev        # starts the app, the service and a test server with test channels
```

Then open `http://127.0.0.1:8081/` in Chrome. The test playlist is at `http://127.0.0.1:9000/playlist.m3u`, and the Xtream test account is server `127.0.0.1:9000`, username `test`, password `test`. The test streams are generated with ffmpeg in the `../fixtures` folder (see `scripts/dev.mjs`).

On a computer, use the arrow keys, Enter and Esc (back). F1–F4 are the coloured buttons, PgUp/PgDn are CH+/CH−, and the number keys work like on the remote.

## Known limitations

- Live TV only. Movies and series (VOD) from Xtream and catch-up are not built in yet.
- EPG in `.xz` format is not supported. Use `.xml` or `.xml.gz`.
- No reminders or recording.
- Audio tracks and subtitles cannot be selected.
- In Arabic, the text runs right to left, but the screen layout itself is not mirrored.

## Legal

Luma IPTV is only a player. Use it with playlists you have the right to use.

License: MIT.
