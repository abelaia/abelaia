import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

function embeddedImages() {
  const root = 'public/images'
  const images = {}
  for (const dir of readdirSync(root)) {
    for (const file of readdirSync(join(root, dir))) {
      if (!/\.(png|webp)$/.test(file)) continue
      const bytes = readFileSync(join(root, dir, file))
      images[dir + '/' + file] =
        'data:image/' + file.split('.').pop() + ';base64,' + bytes.toString('base64')
    }
  }
  return images
}

export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: './',
    plugins: [vue(), single && viteSingleFile()],
    publicDir: single ? false : 'public',
    define: { __EMBEDDED_IMAGES__: single ? JSON.stringify(embeddedImages()) : 'null' },
    build: { outDir: single ? 'dist-single' : 'dist' },
  }
})
