/** Windows accent colours, each paired with a text colour that stays readable on it. */
export const accents = [
  { bg: "#0078D4", ink: "#ffffff" }, // Windows blue
  { bg: "#107C10", ink: "#ffffff" }, // green
  { bg: "#8764B8", ink: "#ffffff" }, // iris purple
  { bg: "#038387", ink: "#ffffff" }, // teal
  { bg: "#C30052", ink: "#ffffff" }, // rose
  { bg: "#A74109", ink: "#ffffff" }, // rust orange
  { bg: "#004E8C", ink: "#ffffff" }, // navy
  { bg: "#FFB900", ink: "#1b1b1b" }, // gold
  { bg: "#5C2E91", ink: "#ffffff" }, // violet
  { bg: "#C50F1F", ink: "#ffffff" }, // red
];

const fixed: Record<string, number> = {
  "/training": 1, "/booking": 6, "/streaming": 9, "/tech-tips": 3, "/faq": 2,
  "/contact": 4, "/tools": 8, "/store": 0, "/terms-of-service": 6, "/privacy-policy": 3,
  "/profile": 0, "/apply": 5,
  "/store/maleek-courier": 7, "/store/matuga-in-focus": 1, "/store/contractor-iq": 5,
  "/store/chimera-advocates": 6,
};

export const accentFor = (path: string) => {
  const i = fixed[path] ?? [...path].reduce((n, c) => n + c.charCodeAt(0), 0);
  return accents[i % accents.length];
};
