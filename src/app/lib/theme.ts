const theme = {
  brand: {
    name: "Zakhira",
    tagline: "Business Management & Inventory System",
  },
  colors: {
    forest: "#064733",
    forestDeep: "#043b2d",
    green: "#0b7658",
    mint: "#dfead4",
    cream: "#fbf2e6",
    creamDeep: "#f5e5c5",
    gold: "#ba913d",
    ink: "#10251f",
    muted: "#53615b",
    white: "#fffefa",
  },
  effects: {
    surface: "inset 0 1px 0 #fff, 0 2px 0 rgba(186,145,61,.18), 0 8px 18px rgba(20,45,32,.1)",
    button: "inset 0 1px 0 rgba(255,255,255,.3), 0 3px 0 #02261d, 0 7px 12px rgba(4,59,45,.2)",
    buttonHover: "inset 0 1px 0 rgba(255,255,255,.3), 0 4px 0 #02261d, 0 10px 16px rgba(4,59,45,.22)",
    buttonPressed: "inset 0 1px 0 rgba(255,255,255,.3), 0 1px 0 #02261d, 0 3px 6px rgba(4,59,45,.2)",
    badge: "inset 0 2px 0 rgba(255,255,255,.8), 0 2px 0 #d8bc7c, 0 6px 10px rgba(110,80,20,.14)",
    icon: "inset 0 2px 0 rgba(255,255,255,.8), 0 4px 0 #b7c7a6, 0 9px 14px rgba(20,60,40,.18)",
    goldIcon: "0 5px 0 #ba913d, 0 11px 16px rgba(110,80,20,.22)",
  },
  typography: {
    primary: '"Inter", "Segoe UI", Arial, sans-serif',
    displayWeight: 700,
    bodyWeight: 400,
  },
} as const;

export default theme;