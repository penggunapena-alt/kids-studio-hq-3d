# Kids Studio HQ — 3D Dashboard

A 3D LEGO-style startup office dashboard for the kids YouTube studio, live on
floor 5 of a tower on Jl. Jend. Sudirman, Jakarta.

Built with Three.js (bundled locally — works offline). No build step needed.

## What's inside

- 8-member crew as minifigs (Alex Turner, Julian Casablancas, Joel Johnston,
  Sigrid, Laufey, Ian Brown + Reed & Leon at the leadership desks)
- Real behavior: crew sit when working, walk around, chat with pop-out bubbles,
  Leon only leaves his desk when the pipeline hits a bottleneck
- Smart-glass ops HUD in the window bay: live WIB clock, weather, pipeline bars
- Living street below: Sudirman traffic, TransJakarta buses, Gojek bikes,
  walking pedestrians, elevated MRT line
- Day/night cycle + weather following the real Jakarta (WIB) clock
- Music corner with turntable + album posters (AM, Innerspeaker, Is This It),
  kitchenette, lounge

## Run it

Double-click **Start Kids Studio.bat** (needs [Node.js](https://nodejs.org)),
or run:

```
node server.js
```

Then open http://localhost:8123/
