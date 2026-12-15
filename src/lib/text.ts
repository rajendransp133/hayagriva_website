// Names that must never break across lines: their spaces become non-breaking.
const KEEP_TOGETHER = /(?:Mr\.?\s+)?ARS\.?\s+Subramanian/g;

export const keepNames = (text: string) =>
  text.replace(KEEP_TOGETHER, (m) => m.replace(/\s+/g, " "));
