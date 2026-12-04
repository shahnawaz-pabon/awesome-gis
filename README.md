<div align="center">
  <img alt="awesome-gis" height="100px" width="100px" src="./public/assets/location-pin.png" />
  <h1>Awesome GIS</h1>
  <p>An interactive geospatial explorer for Bangladesh: measure, draw, buffer, search by radius, view statistics and print.</p>
  <p><a href="https://shahnawaz-pabon.github.io/awesome-gis">Live demo</a></p>
</div>

## Table of Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Manual install and run](#manual-install-and-run)
- [Running via docker](#running-via-docker)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Project structure](#project-structure)
- [Datasets](#datasets)

### Features

**Built-in user guide**
- Opens on the first visit. Reopen it any time with `?` or the help button. Each tool panel also has a "How to use" section.

**Explore**
- Accent-insensitive search across places, cities, division HQs and all 463 upazilas
- Featured heritage and natural sites with rich popups
- View your current location

**Tools**
- **Measure**: road distance and travel time by car, bike or on foot (OpenStreetMap routing via OSRM), or straight-line distance with bearing. Works between two or more markers or map points, with a label on each leg. Clicks snap to markers.
- **Draw**: polygons, rectangles, circles, lines and markers. You can rename, recolour, hide, zoom to and delete them. Import/export as GeoJSON. Drawings persist in the browser.
- **Radius search**: pick a centre and a radius (1–200 km) to list the places, cities and upazilas inside it, sorted by distance.
- **Buffer**: buffer a point, a river segment or a drawn shape by 0.5–50 km. Shows the buffer's area and what falls inside it, and exports the buffer as GeoJSON.
- **Print and export**: an A4 sheet (landscape or portrait) with title, north arrow, scale and legend. Print it, or save it as a high-resolution PNG.

**Statistics**
- Dataset overview, a live "in the current view" summary, and charts of city population (click a bar to fly there), upazilas per division and places by category, plus a summary of your drawn layers

**Layouts**
- Light, dark and system themes
- A basemap gallery with live previews: Adaptive (follows the theme), OpenStreetMap, Humanitarian, Esri Streets, Satellite and Topographic
- Layer toggles with opacity sliders
- Map widgets: legend, overview minimap, coordinates and scale bar
- Presentation mode

### Tech stack

| Concern | Library |
| --- | --- |
| Build | [Vite](https://vite.dev) + TypeScript |
| UI | React 19, [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [lucide](https://lucide.dev) icons |
| Map | [Leaflet](https://leafletjs.com) + [react-leaflet](https://react-leaflet.js.org), [Leaflet-Geoman](https://geoman.io) for drawing |
| Spatial analysis | [Turf.js](https://turfjs.org), road routing via [OSRM](https://project-osrm.org) on [routing.openstreetmap.de](https://routing.openstreetmap.de) |
| State | [Zustand](https://zustand.docs.pmnd.rs) (persisted where useful) |
| Charts | [Recharts](https://recharts.org) |
| Animation | [Lottie](https://airbnb.io/lottie) via lottie-react |
| Tests | [Vitest](https://vitest.dev) |

### Prerequisites

- **[Node.js](https://nodejs.org/en/)** 20 or newer (22 recommended, see `.nvmrc`)

### Manual install and run

```sh
git clone https://github.com/shahnawaz-pabon/awesome-gis.git
cd awesome-gis
npm install
npm run dev        # http://localhost:5173/awesome-gis/
```

Other scripts:

```sh
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run lint       # eslint
npm test           # vitest unit tests
```

### Running via docker

Make sure you've installed `docker` and `docker compose`.

```sh
docker compose up --build   # http://localhost:8080/awesome-gis/
```

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `1`–`4` | Explore / Tools / Statistics / Layouts |
| `M` `D` `R` `B` | Measure / Draw / Radius / Buffer tool |
| `P` | Print and export |
| `?` / `H` | Open the user guide |
| `T` | Toggle theme |
| `F` | Presentation mode |
| `/` | Focus search |
| `Esc` | Exit the active tool, dialog or presentation mode |

### Project structure

```
src/
  components/
    ui/          reusable primitives (Button, Slider, Switch, StatTile, ...)
    layout/      app shell, sidebar rail, side panel, map stage
    map/         MapView, data layers, tool overlays, map controls
    panels/      explore, tools, statistics, layouts
    print/       print dialog and sheet
    feedback/    splash screen, toasts
    help/        user guide content, help dialog, inline how-to
  config/        palette, basemaps, overlays, map defaults
  data/          small datasets bundled with the app
  hooks/         analysis and app hooks
  lib/           pure helpers (geo, formatting, print, download), unit-tested
  store/         zustand stores
  types/         shared types
public/data/     large GeoJSON fetched at runtime
```

### Deployment

Every push to `development` runs `.github/workflows/deploy.yml`. It tests, builds, and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves.

### Datasets

- [The Humanitarian Data Exchange](https://data.humdata.org/group/bgd)
- [Digital Maps & Geospatial Data](https://maps.princeton.edu/)
