import { useId } from 'react'

/** A unique id safe to use inside SVG url(#…) references. */
export function useSvgId(): string {
  return 'k' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}
