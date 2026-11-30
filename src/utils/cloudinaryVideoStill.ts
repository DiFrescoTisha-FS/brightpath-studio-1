/**
 * Cloudinary video-to-image URLs: a still frame cut from a video at a chosen second, cropped to
 * a chosen box and scaled for delivery. Nothing is uploaded; Cloudinary derives the image on the
 * first request and caches it.
 *
 * Kept free of `import.meta.env` so Node's test runner can import it directly
 * (`tests/cloudinary-video-still.test.js`). App code uses `buildCloudinaryVideoStillUrl` in
 * `cloudinary.ts`, which supplies the account's cloud name.
 */

export interface VideoStillOptions {
  /** Seconds into the video (Cloudinary `so_`). */
  second: number;
  /** Top of the crop box in source pixels (Cloudinary `y_`). */
  cropY: number;
  /** Crop box width in source pixels. Default 1080, the full width of a 1080×1920 reel. */
  cropWidth?: number;
  /** Crop box height in source pixels. Default 1440: a 3:4 box from a 1080-wide reel. */
  cropHeight?: number;
  /** Delivered width in pixels. Default 600, the same as the gallery's image thumbnails. */
  width?: number;
  /** Cloudinary quality. Default `auto:good`, the site-wide default. */
  quality?: string;
  /** Cloudinary format. Default `auto` (AVIF/WebP/JPEG per browser). */
  format?: string;
}

const isNonNegativeInteger = (n: number) => Number.isInteger(n) && n >= 0;

export function buildVideoStillUrl(
  cloudName: string,
  publicId: string,
  {
    second,
    cropY,
    cropWidth = 1080,
    cropHeight = 1440,
    width = 600,
    quality = 'auto:good',
    format = 'auto',
  }: VideoStillOptions,
): string {
  if (!cloudName) throw new Error('buildVideoStillUrl: cloudName is required');
  if (!publicId || /\.[a-z0-9]{2,4}$/i.test(publicId)) {
    throw new Error(`buildVideoStillUrl: pass the public ID without a file extension (${publicId})`);
  }
  if (!Number.isFinite(second) || second < 0) {
    throw new Error(`buildVideoStillUrl: second must be a number ≥ 0 (${second})`);
  }
  for (const [name, value] of Object.entries({ cropY, cropWidth, cropHeight, width })) {
    if (!isNonNegativeInteger(value)) {
      throw new Error(`buildVideoStillUrl: ${name} must be a whole number ≥ 0 (${value})`);
    }
  }
  if (cropWidth === 0 || cropHeight === 0 || width === 0) {
    throw new Error('buildVideoStillUrl: crop size and width must be greater than 0');
  }

  const steps = [
    `so_${second}`,
    `c_crop,w_${cropWidth},h_${cropHeight},x_0,y_${cropY}`,
    `c_scale,w_${width}`,
    `f_${format}`,
    `q_${quality}`,
  ];
  // The `.jpg` extension is what asks Cloudinary for an image from a video resource; `f_auto`
  // still serves WebP/AVIF to browsers that accept them.
  return `https://res.cloudinary.com/${cloudName}/video/upload/${steps.join('/')}/${publicId}.jpg`;
}
