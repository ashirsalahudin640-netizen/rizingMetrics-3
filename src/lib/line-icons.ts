/** Line icons on a 64 unit grid. Each is a set of strokes that draw in order. */
export const LINE_ICONS = {
  search: ["M44 27a17 17 0 1 1-34 0 17 17 0 0 1 34 0Z", "M40 39l15 15", "M19 27a8 8 0 0 1 8-8"],
  spark: ["M32 6c2 16 8 23 24 26-16 3-22 10-24 26-2-16-8-23-24-26C24 29 30 22 32 6Z", "M52 6v10", "M47 11h10"],
  pin: ["M32 58S12 40 12 25a20 20 0 0 1 40 0c0 15-20 33-20 33Z", "M39 25a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"],
  wrench: ["M40 9a14 14 0 0 0-13 19L8 47a6 6 0 0 0 9 9l19-19a14 14 0 0 0 18-18l-8 8-8-2-2-8 8-8Z"],
  storefront: ["M10 28v28h44V28", "M7 22 13 8h38l6 14a7 7 0 0 1-13 4 7 7 0 0 1-12 0 7 7 0 0 1-12 0 7 7 0 0 1-13-4Z", "M26 56V40h12v16"],
  conversation: ["M8 10h36v26H22L12 46V36H8Z", "M50 22h6v26h-4v9l-9-9H26v-6", "M17 20h18", "M17 27h11"],
  link: ["M27 37a11 11 0 0 1 0-16l9-9a11 11 0 0 1 16 16l-5 5", "M37 27a11 11 0 0 1 0 16l-9 9a11 11 0 0 1-16-16l5-5"],
  checklist: ["M14 10h36v48H14Z", "M25 10V5h14v5", "M22 25l4 4 7-8", "M22 42l4 4 7-8", "M39 26h5", "M39 43h5"],
  pencil: ["M42 9l13 13-33 33-15 2 2-15Z", "M35 16l13 13", "M34 57h22"],
  climb: ["M6 54h52", "M13 54V42h9v12", "M28 54V31h9v23", "M43 54V20h9v34", "M9 30 25 18l10 3L52 6", "M42 6h10v10"],
} as const;

export type IconName = keyof typeof LINE_ICONS;
