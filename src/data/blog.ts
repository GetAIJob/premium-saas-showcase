export const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const readingTime = (body = "") => Math.max(1, Math.round(body.trim().split(/\s+/).length / 200));
