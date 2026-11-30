// Reads a DOM subtree as plain data and diffs two of them.
// Used by dom-diff.mjs.

/** Computed-style properties that change how an element looks or is laid out. */
export const PROPERTIES = [
  'display', 'position', 'top', 'right', 'bottom', 'left', 'z-index', 'box-sizing',
  'color', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat',
  'font-family', 'font-size', 'font-weight', 'font-stretch', 'font-style', 'letter-spacing', 'line-height',
  'text-transform', 'text-decoration-line', 'white-space', 'text-wrap', 'text-align',
  'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
  'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style',
  'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
  'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
  'box-shadow', 'opacity', 'transform', 'overflow-x', 'overflow-y', 'pointer-events',
  'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
  'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
  'row-gap', 'column-gap', 'align-items', 'justify-content', 'align-self', 'flex-direction', 'flex-wrap',
  'flex-grow', 'flex-shrink', 'flex-basis', 'grid-template-columns',
  'max-width', 'min-height', 'aspect-ratio',
  'transition-property', 'transition-duration', 'transition-timing-function',
  'animation-name', 'animation-duration', 'animation-timing-function',
  'fill', 'stroke', 'stroke-width', 'stroke-dasharray',
]

export const ATTRIBUTES = [
  'href', 'target', 'rel', 'aria-hidden', 'aria-label', 'role', 'type',
  'd', 'viewBox', 'cx', 'cy', 'r', 'width', 'height',
]

/** Runs in the page: returns the subtree under `selector` as plain data, or null. */
function readTree({ selector, properties, attributes }) {
  const root = document.querySelector(selector)
  if (!root) return null
  const origin = root.getBoundingClientRect()
  const round = (n) => Math.round(n * 100) / 100

  const read = (el) => {
    const box = el.getBoundingClientRect()
    const computed = getComputedStyle(el)
    const style = {}
    for (const property of properties) style[property] = computed.getPropertyValue(property)
    const attrs = {}
    for (const name of attributes) {
      const value = el.getAttribute(name)
      if (value !== null) attrs[name] = value
    }
    return {
      tag: el.tagName.toLowerCase(),
      text: [...el.childNodes]
        .filter((n) => n.nodeType === Node.TEXT_NODE)
        .map((n) => n.textContent)
        .join('')
        .replace(/\s+/g, ' ')
        .trim(),
      box: { x: round(box.x - origin.x), y: round(box.y - origin.y), w: round(box.width), h: round(box.height) },
      style,
      attrs,
      children: [...el.children].map(read),
    }
  }
  return read(root)
}

export async function snapshotTree(page, selector) {
  return page.evaluate(readTree, { selector, properties: PROPERTIES, attributes: ATTRIBUTES })
}

/** `normal` letter-spacing is zero, and the two serialise differently. */
function normalise(property, value) {
  if (property === 'letter-spacing' && value === 'normal') return '0px'
  return value
}

/**
 * Compares two trees pair by pair. Returns the number of pairs compared and
 * a list of findings, each `{ path, label, notes[] }`, reference → build.
 *
 * `position: false` skips x and y, for comparing one element lifted out of
 * its page.
 */
export function diffTrees(ref, app, { ignore = new Set(), tolerance = 0.05, position = true } = {}) {
  const findings = []
  let compared = 0

  const walk = (a, b, path, isRoot) => {
    compared += 1
    const notes = []
    if (a.tag !== b.tag) notes.push(`tag: <${a.tag}> → <${b.tag}>`)
    if (a.text !== b.text) notes.push(`text: "${a.text}" → "${b.text}"`)
    for (const key of position || !isRoot ? ['x', 'y', 'w', 'h'] : ['w', 'h']) {
      if (Math.abs(a.box[key] - b.box[key]) > tolerance) notes.push(`box.${key}: ${a.box[key]} → ${b.box[key]}`)
    }
    for (const property of PROPERTIES) {
      if (ignore.has(property)) continue
      const before = normalise(property, a.style[property])
      const after = normalise(property, b.style[property])
      if (before !== after) notes.push(`${property}: ${before} → ${after}`)
    }
    for (const name of ATTRIBUTES) {
      if (ignore.has(`[${name}]`)) continue
      if (a.attrs[name] !== b.attrs[name]) {
        notes.push(`[${name}]: ${a.attrs[name] ?? '(none)'} → ${b.attrs[name] ?? '(none)'}`)
      }
    }
    if (a.children.length !== b.children.length) notes.push(`children: ${a.children.length} → ${b.children.length}`)
    if (notes.length) findings.push({ path, label: b.text || a.text, notes })

    const shared = Math.min(a.children.length, b.children.length)
    for (let i = 0; i < shared; i++) {
      walk(a.children[i], b.children[i], `${path} > ${b.children[i].tag}:nth-child(${i + 1})`, false)
    }
  }

  walk(ref, app, app.tag, true)
  return { compared, findings }
}

export function printFindings(findings, max = 80) {
  for (const finding of findings.slice(0, max)) {
    console.log(`${finding.path}${finding.label ? `  "${finding.label.slice(0, 40)}"` : ''}`)
    for (const note of finding.notes) console.log(`    ${note}`)
  }
  if (findings.length > max) console.log(`\n… and ${findings.length - max} more. Raise --max to see them.`)
}
