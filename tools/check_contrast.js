#!/usr/bin/env node
/* WCAG relative luminance for the text/control pairs used by both themes. */
const fs = require('node:fs');
const css = fs.readFileSync(require('node:path').join(__dirname, '../design/system/tokens.css'), 'utf8');
const blocks = [css.match(/:root\s*\{([^}]+)\}/)[1], css.match(/\[data-theme="dark"\]\s*\{([^}]+)\}/)[1]];
const base = {};
function lum(hex) {
  const n = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
  return n[0] * .2126 + n[1] * .7152 + n[2] * .0722;
}
let failures = 0;
blocks.forEach((block, index) => {
  for (const m of block.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/gi)) base[m[1]] = m[2];
  for (const fg of ['fg', 'fg-2', 'muted', 'accent', 'success', 'warn', 'danger', 'tone-teal', 'tone-purple']) {
    for (const bg of ['bg', 'surface', 'surface-warm']) check(fg, bg, 4.5);
  }
  check('accent-on', 'accent', 4.5);
  for (const bg of ['bg','surface','surface-warm']) check('rule-strong', bg, 3);
  function check(fg, bg, min) {
    const a = lum(base[fg]), b = lum(base[bg]), ratio = (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    if (ratio < min) { failures++; console.error(`${index ? 'dark' : 'light'} ${fg}/${bg}: ${ratio.toFixed(2)} < ${min}`); }
  }
});
console.log(`Contrast: ${failures} failing token pairs across both themes.`);
process.exitCode = failures ? 1 : 0;
