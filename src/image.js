// Regular builds load public files on demand. The portable build embeds them.
export function image(path) {
  return import.meta.env.MODE === 'single'
    ? __EMBEDDED_IMAGES__[path]
    : import.meta.env.BASE_URL + 'images/' + path
}
