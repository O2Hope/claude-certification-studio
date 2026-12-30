import developer from "./developer-foundations/index.js";
export const tracks = [
  developer,
  ...[
    "Associate Foundations",
    "Developer Professional",
    "Architect Foundations",
    "Architect Professional",
  ].map((title) => ({
    title,
    id: title.toLowerCase().replace(" ", "-"),
    available: false,
  })),
];
export const selected =
  tracks.find(
    (t) =>
      t.available &&
      t.id === new URLSearchParams(globalThis.location?.search).get("track"),
  ) || developer;
export const storageKey = (t) =>
  t.id === "developer-foundations" ? "studio-v1" : "studio-v1:" + t.id;
