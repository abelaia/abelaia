import { caseHref, homeHref, pageById, site } from './data/seo'

export { caseHref, homeHref }

function setMeta(selector, attr, value) {
  const node = document.head.querySelector(selector)
  if (node) node.setAttribute(attr, value)
}

export function applySeo(project) {
  const page = pageById(project?.id)
  const url = site.url + page.path
  document.title = page.title
  setMeta('meta[name="description"]', 'content', page.description)
  setMeta('link[rel="canonical"]', 'href', url)
  setMeta('meta[property="og:title"]', 'content', page.title)
  setMeta('meta[property="og:description"]', 'content', page.description)
  setMeta('meta[property="og:url"]', 'content', url)
  setMeta('meta[name="twitter:title"]', 'content', page.title)
  setMeta('meta[name="twitter:description"]', 'content', page.description)
}
