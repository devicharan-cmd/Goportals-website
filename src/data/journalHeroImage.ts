export const journalHeroImageSrc = '/sites/goportals/mosaic-packing-480w.webp';

export const journalHeroImageSrcset = [480, 720, 901]
  .map((width) => `/sites/goportals/mosaic-packing-${width}w.webp ${width}w`)
  .join(', ');

export const journalHeroImageSizes = '(max-width: 760px) calc(100vw - 40px), (max-width: 1100px) 42vw, 600px';
