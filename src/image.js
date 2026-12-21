// Regular builds load public files on demand. The portable build embeds them.
export function image(path) {
  return import.meta.env.MODE === 'single'
    ? __EMBEDDED_IMAGES__[path]
    : import.meta.env.BASE_URL + 'images/' + path
}

const widths = {
  'profile/alina.png': [1706, 400, 720, 1020],
  'profile/keyring.png': [1254, 420, 660, 900],
  'profile/pointer.png': [1254, 160, 240, 360],
  'rotor/coupe.png': [1000, 240, 480, 720],
  'rotor/cover.webp': [1656, 480],
  'vet/game.webp': [1920, 480, 800],
  'vet/pigs.webp': [1863, 540],
  'vet/clinic.webp': [1440, 640],
}
// The largest candidate is always the original file.
export function sources(path) {
  if (import.meta.env.MODE === 'single' || !widths[path]) return undefined
  const [original, ...variants] = widths[path]
  return [
    ...variants.map((w) => image(path.replace(/\.\w+$/, '-' + w + '.webp')) + ' ' + w + 'w'),
    image(path) + ' ' + original + 'w',
  ].join(', ')
}
