// WCAG relative luminance + contrast ratio checker.
// Palette is parsed from src/theme/tokens.ts (no hardcoded hex values).
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const source = readFileSync(resolve(process.cwd(), 'src/theme/tokens.ts'), 'utf8')
const hexByToken = {}
const tokenPattern = /(\w+):\s*'?(#[0-9A-Fa-f]{6})'?/g
let match
while ((match = tokenPattern.exec(source)) !== null) {
  hexByToken[match[1]] = match[2]
}

const toLinear = (c) => {
  c = c / 255
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}
const luminance = (hex) => {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b)
}
const contrast = (a, b) => {
  const la = luminance(a)
  const lb = luminance(b)
  const lighter = Math.max(la, lb)
  const darker = Math.min(la, lb)
  return (lighter + 0.05) / (darker + 0.05)
}

// [foreground token, background token, threshold, label]
const pairs = [
  ['ink', 'sand', 4.5, 'ink on sand (body)'],
  ['surface', 'ink', 4.5, 'white on ink (inverse)'],
  ['surface', 'terracotta', 3.0, 'white on terracotta (large CTA text)'],
  ['textMuted', 'surface', 4.5, 'text-muted on surface'],
  ['success', 'surface', 4.5, 'success on surface'],
  ['error', 'surface', 4.5, 'error on surface'],
]

let failed = 0
for (const [fgToken, bgToken, threshold, label] of pairs) {
  const fg = hexByToken[fgToken]
  const bg = hexByToken[bgToken]
  if (!fg || !bg) {
    console.error(`FAIL  ${label}: missing token value (fg=${fgToken}, bg=${bgToken})`)
    failed++
    continue
  }
  const ratio = contrast(fg, bg)
  const ok = ratio >= threshold
  if (!ok) failed++
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${label}: ${fg} on ${bg} = ${ratio.toFixed(2)}:1 (need ${threshold}:1)`
  )
}
if (failed > 0) {
  console.error(`\n${failed} contrast pair(s) failed WCAG.`)
  process.exit(1)
}
console.log('\nAll contrast pairs pass WCAG.')
process.exit(0)
