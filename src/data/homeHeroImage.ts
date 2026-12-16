export const homeHeroImageSrc = '/sites/goportals/hero-marketplace-scene-480w.webp';

export const homeHeroImageSrcset = [480, 720, 900, 1000, 1080, 1451]
  .map((width) => `/sites/goportals/hero-marketplace-scene-${width}w.webp ${width}w`)
  .join(', ');

export const homeHeroImageSizes = '(max-width: 650px) min(330px, calc(100vw - 40px)), (max-width: 820px) 400px, (max-width: 1100px) min(460px, 40vw), 520px';
