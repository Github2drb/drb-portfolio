// Shown only in the review build, where the photo will go: a light dashed head-and-shoulders outline, cut at the waist
const SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1072 1336'>
  <g fill='#efe9df' stroke='#ff4829' stroke-width='6' stroke-dasharray='22 16'>
    <path d='M110 1336 C110 980 250 800 536 770 C822 800 962 980 962 1336'/>
    <ellipse cx='536' cy='450' rx='180' ry='220'/>
  </g>
  <text x='536' y='1090' text-anchor='middle' font-family='IBM Plex Mono, monospace' font-size='40' fill='#ff4829' letter-spacing='4'>YOUR PHOTO HERE</text>
</svg>`

export const PORTRAIT_PLACEHOLDER = {
  src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(SVG)}`,
  alt: 'Placeholder for a portrait photo',
  width: 1072,
  height: 1336
}
