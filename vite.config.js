import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages, site } from './src/data/seo.js'

function embeddedImages() {
  const root = 'public/images'
  const images = {}
  for (const dir of readdirSync(root)) {
    for (const file of readdirSync(join(root, dir))) {
      if (!/\.(png|webp)$/.test(file)) continue
      if (/-\d+\.webp$/.test(file)) continue
      const bytes = readFileSync(join(root, dir, file))
      images[dir + '/' + file] =
        'data:image/' + file.split('.').pop() + ';base64,' + bytes.toString('base64')
    }
  }
  return images
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function replaceTag(html, pattern, value) {
  return html.replace(pattern, value)
}

function renderPage(html, page) {
  const url = site.url + page.path
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  let next = html
  next = replaceTag(next, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  next = replaceTag(
    next,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${description}" />`,
  )
  next = replaceTag(
    next,
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${url}" />`,
  )
  next = replaceTag(
    next,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${title}" />`,
  )
  next = replaceTag(
    next,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${description}" />`,
  )
  next = replaceTag(
    next,
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${url}" />`,
  )
  next = replaceTag(
    next,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${title}" />`,
  )
  next = replaceTag(
    next,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${description}" />`,
  )
  if (page.id) {
    const fallback = `<!--seo-fallback-->
      <main>
        <p><a href="/">Алина — веб-разработчик</a></p>
        <h1>${title}</h1>
        <p>${description}</p>
        <p><a href="/#work">Все проекты</a></p>
      </main>
      <!--/seo-fallback-->`
    next = next.replace(/<!--seo-fallback-->[\s\S]*?<!--\/seo-fallback-->/, fallback)
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: page.title,
      description: page.description,
      url,
      author: { '@type': 'Person', name: site.name, url: site.url + '/' },
    }
    next = next.replace(
      /<script type="application\/ld\+json" id="seo-data">[\s\S]*?<\/script>/,
      `<script type="application/ld+json" id="seo-data">${JSON.stringify(schema)}</script>`,
    )
  }
  return next
}

function seoPages() {
  return {
    name: 'seo-pages',
    closeBundle() {
      const indexPath = 'dist/index.html'
      const html = readFileSync(indexPath, 'utf8')
      writeFileSync(indexPath, renderPage(html, pages[0]))
      writeFileSync('dist/404.html', readFileSync(indexPath, 'utf8'))
      for (const page of pages.slice(1)) {
        const dir = join('dist', page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), renderPage(html, page))
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: single ? './' : '/',
    plugins: [vue(), single && viteSingleFile(), !single && seoPages()],
    publicDir: single ? false : 'public',
    define: {
      __EMBEDDED_IMAGES__: single ? JSON.stringify(embeddedImages()) : 'null',
      __FAVICONS__: single
        ? JSON.stringify(
            Object.fromEntries(
              ['favicon.svg', 'favicon-light.svg'].map((file) => [
                file,
                'data:image/svg+xml;base64,' + readFileSync(join('public', file)).toString('base64'),
              ]),
            ),
          )
        : 'null',
    },
    build: { outDir: single ? 'dist-single' : 'dist' },
  }
})
