# cwalk — colour walk

**cwalk** is a free, single-page GPS walk tracker that **colours every stretch of your walk**.
Press one big button, walk, and watch a glowing line draw itself on an open-source map. Stand still for
a while and the next stretch automatically gets a **new colour**. When you finish, export a colourful
**PNG poster** of the route with a full timeline.

No account, no sign-up, no build step, no server. Everything runs in your browser and your walks stay
on your device.

<p align="center">
  <img src="gps-walk-tracker-live-recording.webp" alt="cwalk recording a walk live on a dark map, Journey 3 in progress" width="300">
  &nbsp;&nbsp;
  <img src="colour-coded-walk-route-poster.webp" alt="Exported cwalk route poster with three coloured journeys and a timeline" width="360">
</p>

## Contents
- [How it works](#how-it-works)
- [Features](#features)
- [Quick start](#quick-start)
- [Using the app](#using-the-app)
- [Settings](#settings)
- [Export options](#export-options)
- [Lock-screen / background mode](#lock-screen--background-mode)
- [Accuracy and the location pin](#accuracy-and-the-location-pin)
- [Privacy](#privacy)
- [Project structure](#project-structure)
- [Tech stack and credits](#tech-stack-and-credits)
- [Known limits](#known-limits)
- [Deploying](#deploying)
- [License](#license)

## How it works

| Word | Meaning |
|------|---------|
| **Walk** | The whole recording, from Start to Stop |
| **Journey N** | One coloured stretch of the walk between waits |
| **Wait** | A hold longer than the threshold, shown on the map as a pause pin with its duration |

1. Tap **Start walk**. The app listens to your device's GPS and draws the path live, in any shape.
2. If you stay (almost) still for longer than the **hold threshold** (default 20 seconds), the current
   journey ends and a **wait** begins.
3. When you move again, a **new journey starts in a new colour**, continuing from the same spot.
4. The timeline records, for every journey, when it started and ended, how long it lasted and how far
   you went, plus how long every wait lasted and the total time of the walk.
5. Tap **Stop**, or just stop moving: with no movement for the auto-stop period (default 5 minutes) the
   walk ends by itself, and the trailing idle time is trimmed off.

## Features

**Recording**
- One big centre **Start** button; live timer (with tenths of a second), distance, speed and journey number.
- Records every GPS fix the device delivers (typically 0.2–1 s apart), or every 1 / 2 / 5 seconds if you prefer.
- Live coloured path with a soft glow, start pin, numbered journey badges and wait pins that show how long you waited.
- Manual **New colour** button to split a journey yourself.
- Automatic stop after no movement; configurable or off.
- Movement detection that ignores GPS jitter and copes with slow or sparse GPS updates.
- Keeps the screen awake while recording (Wake Lock) and survives short page throttling without wrongly counting the gap as standing still.
- Recovers an interrupted walk after a crash or accidental refresh.

**Map**
- Leaflet map with open data only, no API keys: **Dark**, **Mono**, **Streets** (OpenStreetMap), **Humanitarian**, **CyclOSM** and **Topo** (OpenTopoMap).
- Draggable location pin, long-press anywhere to place it, accuracy circle, and a warning when the location is imprecise.
- Address / place search (OpenStreetMap Nominatim) to put the pin exactly where you are.

**Timeline and history**
- Per-journey start/end clock times, durations and distances, with the waits listed between them.
- Summary: started, ended, total time, moving time, waiting time, distance, average speed, number of journeys.
- Past walks are saved in your browser (up to 40, and you are told when the oldest is removed); reopen, export or delete them any time. Deleting one shows an **Undo** for 6 seconds.
- **Import walk (JSON or GPX)** in Past walks loads a walk back in: restore a backup, move a walk to another device, or bring in a track recorded by another app.
  - A JSON export restores the walk as it was.
  - **Export all walks (backup)** saves every walk in one JSON file; importing it adds the walks back (ones already there are replaced, nothing is deleted, the limit is 40 walks).
  - In a GPX file each track segment becomes a journey and a gap of 5 seconds or more between segments becomes a wait. Colours come from your current palette, and the track needs timestamps.

**Export**
- A PNG poster rendered from the map tiles and your route, with many layers you can switch on or off.
- GPX, GeoJSON, CSV and JSON downloads of the data.
- Share sheet on devices that support sharing files.

**Interface**
- Mobile-first, glass-style UI that also works as a side panel layout on desktop.
- Kilometres or miles; three colour palettes; adjustable line width.
- A **Try a demo walk** button plays a simulated walk so you can see everything without going outside.

## Quick start

The app is a single static file, so there is nothing to install.

### Use it online
Open the published page (for example on GitHub Pages) on your phone, tap **Start walk** and allow
location access. GPS only works on **HTTPS** pages or `http://localhost`.

### Put it on your phone
Open the HTTPS page in Chrome on Android, then **⋮ → Add to Home screen** (or **Install app**). It opens
full screen, and the app itself still loads without a connection. Map tiles need a connection.

### Run it locally
Serve the project folder and open it in the browser:

```bash
git clone https://github.com/jasveerraj/cwalk.git
cd cwalk
python3 -m http.server 8000
# open http://localhost:8000/
```

Use **Try a demo walk** on a desktop with no GPS. GPS itself needs HTTPS or `http://localhost`.

## Using the app

| Control | What it does |
|---------|--------------|
| **Start walk** (centre) | Begins recording |
| **Stop** (red) | Ends and saves the walk |
| **New colour** | Starts a new journey colour right now |
| **Lock** | Enters background mode (see below) |
| Crosshair | Re-centres on your location / turns Follow on |
| Layers | Switch the map style |
| Fit | Zoom to the whole walk |
| Magnifier | Search an address or place and drop the pin there |
| Clock icon | Past walks |
| Sliders icon | Settings |
| Bottom bar | Tap to open the journey timeline |

## Settings

| Setting | Default | Notes |
|---------|---------|-------|
| Sampling rate | Every GPS fix | Or 1 s / 2 s / 5 s |
| New colour after standing still for | 20 s | 5–180 s |
| Auto-stop | 5 min | 1, 2, 5, 10 min, or never |
| Ignore fixes worse than | 50 m | Poor-accuracy readings are skipped |
| Motion sensitivity | 3 m | Distance counted as real movement |
| Minimum step between points | 1 m | Reduces jitter in the line |
| Line width | 6 px | 3–14 px |
| Palette | Neon | Neon, Sunset, Ocean |
| Units | km | km or miles |
| Keep screen on | On | Uses the Wake Lock API |
| Follow position | On | Map follows you while recording |

## Export options

Open a finished walk and choose **Export image**. Everything below can be toggled and the preview
updates instantly.

- **Base map:** show or hide tiles, grid overlay, map dimming, and six map styles.
- **Path:** show or hide the line, neon glow, direction arrows, line width, and colour by **journey** or by **speed** (blue = slow, red = fast).
- **Markers:** start, end, journey numbers, wait spots, wait durations, time stamps.
- **Info panels:** title (editable), stats strip, journey timeline, scale bar.
- **Format:** portrait 4:5, square, story 9:16, wide 16:9, at 1×, 2× or 3× resolution.
- **Quick styles:** one-tap presets such as colour design only, no timings, or full details.
- **Data:** GPX, GeoJSON, CSV, JSON. JSON and GPX files can be imported from **Past walks → Import walk (JSON or GPX)**.

## Lock-screen / background mode

Tap **Lock** while recording. The app:

- plays a silent audio loop so the phone treats the page like a music player,
- publishes a **lock-screen media widget** (Media Session) showing the current journey, whether you are moving or waiting, distance and time, with a coloured artwork that changes with each journey,
- offers **⏭ = new colour** and **■ = stop** from the lock screen,
- dims the screen to near black with live stats; hold the **Hold to unlock** button to return.

This is a best effort. A web page cannot be a true background service: it works well on Android Chrome
and is less reliable on iPhone, where location updates can pause while locked. Keep the screen on and
the page open if you need an unbroken line. Playing the silent audio can interrupt other audio, so it
only starts when you press Lock.

## Accuracy and the location pin

Browsers often return a rough first position (Wi-Fi or IP based), sometimes hundreds of metres off,
especially on laptops. cwalk therefore:

- keeps listening for up to 30 seconds and refines the pin as accuracy improves,
- shows the accuracy as a circle and in the top-left badge (turns red when poor),
- warns when the location is worse than ±100 m,
- lets you **drag the pin**, **long-press the map**, or **search an address** to place it exactly.

For the best fix on a phone, turn on high-accuracy location (Precise Location on iPhone, Google
Location Accuracy on Android) and use the app outdoors with a clear view of the sky.

## Privacy

- Your walks are stored **only in your browser** (localStorage). There is no account and no cloud storage of routes.
- Map tiles are requested from public OpenStreetMap-based servers, which can see your IP address and the area you view, as with any web map.
- If you use address search, the text you type is sent to the OpenStreetMap Nominatim service.
- GPS positions are used locally for drawing and exporting; they are not uploaded by the app.

## Project structure

```
index.html            the whole app: markup, styles and script
vendor/               Leaflet 1.9.4 (JS, CSS) and its BSD-2-Clause licence
*.webp                screenshots used on this page
LICENSE               MIT license
```

## Tech stack and credits

- [Leaflet](https://leafletjs.com) 1.9.4 (BSD-2-Clause) for the interactive map — see `vendor/LEAFLET-LICENSE.txt`.
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Optional styles from
  [Humanitarian OpenStreetMap Team](https://www.hotosm.org), [CyclOSM](https://www.cyclosm.org) and
  [OpenTopoMap](https://opentopomap.org) (CC-BY-SA).
- Address search by [Nominatim](https://nominatim.org).
- Plain HTML, CSS and JavaScript. The PNG export is drawn with the Canvas 2D API; no frameworks, no build step.
- Browser APIs: Geolocation, Wake Lock, Media Session, Web Share, localStorage.

Please respect the usage policies of the tile servers and Nominatim. They are meant for light use; for
heavy traffic use your own or a commercial tile provider.

## Known limits

- Tracking while the phone is locked is best effort (see above), especially on iPhone.
- GPS accuracy depends on the device and the sky view; indoors and on laptops it can be off by a lot.
- Walks live in one browser on one device; clear site data and they are gone (export JSON to keep them; it can be imported back on any device).
- PNG export needs the tile server to allow cross-origin image loading; if a tile cannot be fetched, that tile is left blank.

## Deploying

It is a static site: copy the files to any static host, in any folder. All asset paths are relative, so it
works at `/`, `/cwalk/` or `/gps-walk-tracker/` alike (keep the trailing slash). On **GitHub Pages**, enable
Pages for the `main` branch (Settings → Pages) and the app is served over HTTPS, which GPS requires, at
`https://jasveerraj.github.io/cwalk/`. Files referenced from the site root (such as an analytics script or
logos) are optional and may be removed from the `<head>`.

## License

This project is released under the [MIT License](LICENSE). The bundled Leaflet library is licensed separately
under BSD-2-Clause (`vendor/LEAFLET-LICENSE.txt`); map data and tiles are under their own licenses
as credited above.
