import { useEffect } from 'react'
import { site, type PageMeta } from '../content/site.ts'

/** Sets the document title and canonical link for the current route. */
export function usePageMeta({ path, title }: PageMeta) {
  useEffect(() => {
    document.title = title
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute('href', new URL(path, site.url).href)
  }, [path, title])
}
