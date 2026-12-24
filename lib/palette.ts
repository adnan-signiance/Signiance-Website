export const PALETTE_KEY = "signiance-palette";

/** The first is the default. Colours: app/palette-signiance.css (blue), design-system.css (green), palettes.css (the rest).
 *  `chips` are the four colours shown beside the name in the switcher. */
export const PALETTES = [
  { id: "blue", name: "Signiance Blue", chips: ["#0a0f1e", "#193daa", "#7c93d5", "#d6def3"] },
  { id: "green", name: "Pine Green", chips: ["#0d1a15", "#134e3a", "#6fd3a8", "#d4f24a"] },
  { id: "orange", name: "Branding Orange", chips: ["#000000", "#646464", "#e85002", "#d9c3ab"] },
  { id: "cherry", name: "Cherry Blossom Bloom", chips: ["#590d22", "#a4133c", "#ff4d6d", "#ffb3c1"] },
  { id: "steel", name: "Light Steel", chips: ["#212529", "#495057", "#adb5bd", "#dee2e6"] },
  { id: "spring", name: "Spring Green Harmony", chips: ["#007f5f", "#55a630", "#aacc00", "#ffff3f"] },
  { id: "fiery", name: "Fiery Red Sunset", chips: ["#03071e", "#9d0208", "#e85d04", "#ffba08"] },
  { id: "vibrant", name: "Vibrant Sunset", chips: ["#240046", "#7b2cbf", "#ff6d00", "#ff9e00"] },
  { id: "earth", name: "Warm Earth Tones", chips: ["#774936", "#9d6b53", "#cd9777", "#edc4b3"] },
  { id: "red", name: "Classic Red", chips: ["#0b090a", "#ba181b", "#e5383b", "#d3d3d3"] },
  { id: "sunset", name: "Sunset Gradient", chips: ["#ff7b00", "#ffa200", "#ffc300", "#ffea00"] },
  { id: "nightfall", name: "Vivid Nightfall", chips: ["#10002b", "#5a189a", "#9d4edd", "#e0aaff"] },
] as const;
export type Palette = (typeof PALETTES)[number]["id"];

const others = PALETTES.slice(1).map((p) => p.id);

/** Runs in <head>, before anything is painted, so a visitor who chose another palette never sees a flash of blue. */
export const paletteScript = `try{var p=localStorage.getItem("${PALETTE_KEY}");if(${JSON.stringify(others)}.indexOf(p)>=0)document.documentElement.dataset.palette=p}catch(e){}`;
