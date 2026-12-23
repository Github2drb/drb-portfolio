/**
 * Certificate images, read at build time from the `certificates` folder at the top of the repository.
 * Add an image there and it appears in the Credentials section on the next build; see certificates/README.md.
 */

const files = import.meta.glob('/certificates/*.{png,jpg,jpeg,webp,gif,PNG,JPG,JPEG,WEBP,GIF}', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>

// "03-LabVIEW_Core-1.jpg" -> "LabVIEW Core 1"
const captionFor = (path: string) =>
  (path.split('/').pop() ?? '')
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[\s._-]+/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export const CERTIFICATE_IMAGES = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
  .map(([path, src]) => ({ src, caption: captionFor(path) || 'Certificate' }))
