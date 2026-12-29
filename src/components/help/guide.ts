import {
  ChartColumn,
  Compass,
  Layers,
  PenTool,
  Printer,
  Radius,
  Rocket,
  Route,
  Ruler,
  SquareDashed,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import type { LottieName } from "@/components/ui/LottieAnimation";
import type { ToolId } from "@/store/toolStore";
import type { PanelId } from "@/store/uiStore";

export type GuideTopicId = "start" | "explore" | "tour" | "quiz" | ToolId | "statistics" | "layouts" | "print";

export type GuideAction = { kind: "panel"; panel: PanelId } | { kind: "tool"; tool: ToolId } | { kind: "print" } | { kind: "tour" } | { kind: "quiz" };

export interface GuideTopic {
  id: GuideTopicId;
  title: string;
  summary: string;
  icon: LucideIcon;
  art: LottieName;
  steps: string[];
  tip?: string;
  action?: GuideAction;
}

/**
 * User guide content. The Help dialog renders every topic; tool panels show
 * the matching topic's steps inline (see HowTo), so edit instructions here only.
 */
export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: "start",
    title: "Getting started",
    summary: "A quick tour of the screen.",
    icon: Rocket,
    art: "layers",
    steps: [
      "Switch between Explore, Tools, Statistics and Layouts in the navigation bar. Click the active one again to hide the panel.",
      "Drag to pan, scroll or pinch to zoom, and use the buttons on the right for zoom and resetting the view.",
      "Click My location (or press L) to fly to where you are, and Main map to fly back.",
      "Click any marker to see details and the current weather there. Click a coloured area for facts about that division.",
      "Press Ctrl K (or Cmd K) to search for a place or run any command from the keyboard.",
    ],
    tip: "Press ? at any time to open this guide again.",
  },
  {
    id: "explore",
    title: "Explore & search",
    summary: "Find places, cities and upazilas.",
    icon: Compass,
    art: "compass",
    steps: [
      "Open Explore and type in the search box. It matches places, cities, division HQs and all 463 upazilas.",
      "Pick a result to fly the map there.",
      "Scroll the featured cards to discover heritage and natural sites.",
    ],
    tip: "Press / to jump straight to the search box.",
    action: { kind: "panel", panel: "explore" },
  },
  {
    id: "tour",
    title: "Guided tour",
    summary: "Fly over nine landmarks.",
    icon: Route,
    art: "route",
    steps: [
      "Click Tour in the top bar, or press G.",
      "The map flies to each landmark on satellite imagery, with its story and live weather.",
      "Pause, skip or go back with the buttons or the arrow keys. Click a segment of the progress bar to jump to a stop.",
      "Click End tour or press Esc to return to your map.",
    ],
    action: { kind: "tour" },
  },
  {
    id: "quiz",
    title: "District quiz",
    summary: "How well do you know the 64 districts?",
    icon: Trophy,
    art: "trophy",
    steps: [
      "Open Explore and choose District quiz, or press Q.",
      "Read the district's name, then click where you think it is.",
      "The right district turns green. A wrong guess turns red and tells you what you clicked.",
      "After eight rounds you get a score. Your best is saved in this browser.",
    ],
    action: { kind: "quiz" },
  },
  {
    id: "measure",
    title: "Measure distance",
    summary: "Road or straight-line distance between places.",
    icon: Ruler,
    art: "route",
    steps: [
      "Open Tools and choose Measure.",
      "Choose By road (with Car, Bike or Walk) or Straight line.",
      "Click a marker or any point on the map to start, then click a second place. Clicks on markers snap to them.",
      "Keep clicking to add stops. You'll see each leg's distance, the total and the travel time.",
      "Use Undo to remove the last point or Clear to start again.",
    ],
    tip: "Road routes come from OpenStreetMap and assume free-flowing traffic.",
    action: { kind: "tool", tool: "measure" },
  },
  {
    id: "draw",
    title: "Draw your own layers",
    summary: "Sketch areas, routes and points.",
    icon: PenTool,
    art: "pen",
    steps: [
      "Open Tools, choose Draw, then pick a shape: polygon, rectangle, circle, line or marker.",
      "Click on the map to place points. Finish a polygon by clicking its first point, or a line by clicking its last point again.",
      "Your shapes appear under My layers. Rename, recolour, hide, zoom to or delete them there.",
      "To reshape one, click its Edit shape button, drag the points on the map, then click Save.",
      "Export them as GeoJSON or import a GeoJSON file. Drawings are saved in this browser.",
    ],
    action: { kind: "tool", tool: "draw" },
  },
  {
    id: "radius",
    title: "Search within a radius",
    summary: "What lies within reach of a point.",
    icon: Radius,
    art: "radar",
    steps: [
      "Open Tools and choose Radius.",
      "Click a marker or any point on the map to set the centre.",
      "Drag the slider to set the radius (1–200 km).",
      "The list shows every place, city and upazila inside the circle, nearest first. Click one to fly there.",
    ],
    action: { kind: "tool", tool: "radius" },
  },
  {
    id: "buffer",
    title: "Buffer zones",
    summary: "Zones around points, rivers or your shapes.",
    icon: SquareDashed,
    art: "radar",
    steps: [
      "Open Tools and choose Buffer.",
      "Pick what to buffer: click a point or marker, click a river (turn on the Rivers layer first), or choose one of your drawn shapes.",
      "Set the buffer distance with the slider.",
      "See the buffer's area and what falls inside it, and export the buffer as GeoJSON.",
    ],
    action: { kind: "tool", tool: "buffer" },
  },
  {
    id: "statistics",
    title: "Statistics",
    summary: "Charts and live numbers.",
    icon: ChartColumn,
    art: "chart",
    steps: [
      "Open Statistics for a dataset overview.",
      "In the current view updates as you pan and zoom.",
      "Hover over a bar for its exact value. Click a city's bar to fly to that city.",
    ],
    action: { kind: "panel", panel: "statistics" },
  },
  {
    id: "layouts",
    title: "Basemaps & layers",
    summary: "Change how the map looks.",
    icon: Layers,
    art: "layers",
    steps: [
      "Open Layouts and pick a basemap. Adaptive follows the light/dark theme.",
      "The layer stack shows the layers in the order they are drawn. Click a slab to turn it on or off, or a name to set its opacity.",
      "Divisions, Districts and Upazilas show the administrative boundaries. Click an area for its size and parent region.",
      "Show or hide the legend, overview map, coordinates and scale bar.",
      "Use Presentation mode (F) to hide everything except the map.",
    ],
    action: { kind: "panel", panel: "layouts" },
  },
  {
    id: "print",
    title: "Print & export",
    summary: "An A4 map sheet or a PNG image.",
    icon: Printer,
    art: "print",
    steps: [
      "Frame the area you want on the map first.",
      "Open Print & export (in Tools, or press P).",
      "Set a title and subtitle, choose landscape or portrait, and choose whether to include the legend.",
      "Click Print for paper or PDF, or Export PNG for a high-resolution image.",
    ],
    action: { kind: "print" },
  },
];

export const guideTopic = (id: GuideTopicId) => GUIDE_TOPICS.find((t) => t.id === id) ?? GUIDE_TOPICS[0];

export const SHORTCUTS: { keys: string[]; action: string }[] = [
  { keys: ["1", "2", "3", "4"], action: "Explore / Tools / Statistics / Layouts" },
  { keys: ["M", "D", "R", "B"], action: "Measure / Draw / Radius / Buffer" },
  { keys: ["Ctrl", "K"], action: "Search or run a command" },
  { keys: ["G", "Q"], action: "Guided tour / District quiz" },
  { keys: ["L"], action: "My location / Main map" },
  { keys: ["/"], action: "Focus search" },
  { keys: ["P"], action: "Print & export" },
  { keys: ["T"], action: "Toggle theme" },
  { keys: ["F"], action: "Presentation mode" },
  { keys: ["?"], action: "Open this guide" },
  { keys: ["Esc"], action: "Close what is open" },
];
