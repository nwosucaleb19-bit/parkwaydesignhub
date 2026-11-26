// ════════════════════════════════════════════════════════════════════
// The hub's component previews read the SAME --pk-* tokens developers copy
// (src/snippets/tokens.js → cssTokens). One source of truth: change a token
// there and both the export and every live preview follow.
// The hub's own interface uses a separate --hub-* namespace (src/styles.css),
// so the two can't collide.
//
// The export is written for an app root (`:root` / `:root[data-theme="dark"]`);
// previews scope light/dark on any element, so the selectors are widened here.
// ════════════════════════════════════════════════════════════════════
import { cssTokens } from "./snippets/tokens.js";

const LIGHT = ":root {";
const DARK = ':root[data-theme="dark"] {';
if (!cssTokens.includes(LIGHT) || !cssTokens.includes(DARK)) {
  throw new Error("exportTokens: unexpected cssTokens shape");
}

const css = cssTokens
  .replace(LIGHT, ':root,\n[data-theme="light"] {')
  .replace(DARK, '[data-theme="dark"] {');

const el = document.createElement("style");
el.id = "pk-export-tokens";
el.textContent = css;
document.head.prepend(el);
