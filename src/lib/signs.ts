// Files live in /public/images/signs/<name>.svg
export type SignName =
  | 'stop'
  | 'give-way'
  | 'no-entry'
  | 'speed-limit-50'
  | 'road-narrows'
  | 'turn-left'
  | 'curve-left'
  | 'curve-right'
  | 'pedestrian-crossing'
  | 'no-parking'
  | 'one-way'
  | 'hospital';

// BASE_URL keeps the path correct on Vercel/Netlify and on GitHub Pages subfolders.
export const signImage = (name: SignName): string =>
  `${import.meta.env.BASE_URL}images/signs/${name}.svg`;
