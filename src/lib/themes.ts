/**
 * Palette registry: the header picker and the pre-paint script read this list.
 *
 * To add a palette, append an entry here and a matching
 * `:root[data-palette="<id>"]` block in `src/styles/themes.css`. The swatch
 * colors below repeat `--bg` and `--ac` from that block.
 */
export type Palette = {
  id: string
  label: string
  mode: "light" | "dark"
  background: string
  accent: string
}

export const PALETTES: Palette[] = [
  {
    id: "nightledger",
    label: "Night Ledger",
    mode: "dark",
    background: "#0e0f0d",
    accent: "#e5a440",
  },
  {
    id: "carboncopy",
    label: "Carbon Copy",
    mode: "dark",
    background: "#111418",
    accent: "#74aefc",
  },
  {
    id: "verdigris",
    label: "Verdigris",
    mode: "dark",
    background: "#0b1311",
    accent: "#7cd3b1",
  },
  {
    id: "ledgerpaper",
    label: "Ledger Paper",
    mode: "light",
    background: "#f3eee2",
    accent: "#a83f26",
  },
  {
    id: "blueprint",
    label: "Blueprint",
    mode: "light",
    background: "#e6eaee",
    accent: "#2c5b86",
  },
  {
    id: "manila",
    label: "Manila",
    mode: "light",
    background: "#ece1c8",
    accent: "#74501a",
  },
]

/** Used until a visitor picks a palette. */
export const DEFAULT_PALETTE = PALETTES[0]

export const PALETTE_STORAGE_KEY = "theme-palette"
