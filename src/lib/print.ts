import L, { type Map as LeafletMap } from "leaflet";
import type { Orientation } from "@/store/printStore";

const PAGE_STYLE_ID = "print-page-size";

const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r(null)));

/** Resolves once every tile layer has finished loading (or after a timeout). */
export function waitForTiles(map: LeafletMap, timeoutMs = 3000): Promise<void> {
  const layers: L.TileLayer[] = [];
  map.eachLayer((layer) => {
    if (layer instanceof L.TileLayer && (layer as L.TileLayer & { _loading?: boolean })._loading) layers.push(layer);
  });
  if (!layers.length) return Promise.resolve();
  return new Promise((resolve) => {
    let pending = layers.length;
    const done = () => --pending <= 0 && resolve();
    layers.forEach((l) => l.once("load", done));
    setTimeout(resolve, timeoutMs);
  });
}

/** Switches the app into the on-screen print sheet layout and waits for the map to settle. */
export async function enterPrintLayout(map: LeafletMap, orientation: Orientation) {
  document.body.classList.add("printing", `print-${orientation}`);
  let style = document.getElementById(PAGE_STYLE_ID);
  if (!style) {
    style = document.createElement("style");
    style.id = PAGE_STYLE_ID;
    document.head.appendChild(style);
  }
  style.textContent = `@page { size: A4 ${orientation}; margin: 10mm; }`;
  await nextFrame();
  map.invalidateSize({ animate: false });
  await nextFrame();
  await waitForTiles(map);
}

export function exitPrintLayout(map: LeafletMap) {
  document.body.classList.remove("printing", "print-landscape", "print-portrait");
  map.invalidateSize({ animate: false });
}

/** Opens the browser print dialog once the layout is ready. */
export function printWhenReady(): Promise<void> {
  return new Promise((resolve) => {
    const after = () => {
      window.removeEventListener("afterprint", after);
      resolve();
    };
    window.addEventListener("afterprint", after);
    window.print();
    // Some browsers don't fire afterprint reliably.
    setTimeout(after, 60_000);
  });
}

/** Rasterises an element to PNG, skipping anything marked `.no-print`. */
export async function elementToPng(el: HTMLElement): Promise<string> {
  const { toPng } = await import("html-to-image");
  return toPng(el, {
    pixelRatio: 2,
    cacheBust: false,
    width: el.offsetWidth,
    height: el.offsetHeight,
    // The sheet is position:fixed and centred with margins; reset that in the clone.
    style: { position: "static", inset: "auto", margin: "0", boxShadow: "none", borderRadius: "0" },
    filter: (node) => !(node instanceof HTMLElement && node.classList.contains("no-print")),
  });
}
