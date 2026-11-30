import { SHOW_ANNOTATIONS } from '../../config.ts'

/**
 * The annotation layer: redline marks that decorate the homepage.
 *
 * A mark on the layer is hidden from assistive tech, disappears at 760px
 * and below (the `rl-annot` rule in base.css) and is not rendered at all
 * when SHOW_ANNOTATIONS is off.
 *
 * A specimen is the same mark shown as content on /system. It always
 * renders and never hides, and its stage carries the aria-hidden instead.
 */
export interface LayerProps {
  /** Render as a design-system specimen instead of a homepage annotation. */
  specimen?: boolean
}

export function isRendered(specimen = false): boolean {
  return specimen || SHOW_ANNOTATIONS
}

export function layerClass(specimen = false): string | undefined {
  return specimen ? undefined : 'rl-annot'
}

export function layerHidden(specimen = false): true | undefined {
  return specimen ? undefined : true
}
