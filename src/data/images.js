import images from './image-manifest.json';
export function responsiveImage(src, sizes = '(max-width: 900px) 100vw, 600px') {
  const image = images.find(image => src === `/images/${image.file}`);
  if (!image) return {};
  return {width:image.width,height:image.height,decoding:'async',sizes,srcset:[480,800].filter(width=>width<image.width).map(width=>`${src.replace('.avif',`-${width}.avif`)} ${width}w`).concat(`${src} ${image.width}w`).join(', ')};
}

