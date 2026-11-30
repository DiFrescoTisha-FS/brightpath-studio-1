// Cloudinary video-to-image thumbnails (Dale Tiffany reels, Nov 30, 2026).
//
// The gallery's reel thumbnails are still frames cut from each reel's own versioned video
// (`buildCloudinaryVideoStillUrl`). These tests pin the URL format and its validation, and guard
// the gallery data: every still must come from the same video its card plays, with the
// owner-approved second and crop, in the approved gallery order.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildVideoStillUrl } from '../src/utils/cloudinaryVideoStill.ts';

const PEACOCK = 'v1796016842/brightpath/portfolio/social-media/dale-tiffany/reels/7-Peacock_TG_new_retail_name_a5ieed';

test('builds a 3:4, 600px still from a versioned video public ID', () => {
  assert.equal(
    buildVideoStillUrl('djqw1de3s', PEACOCK, { second: 25, cropY: 320 }),
    'https://res.cloudinary.com/djqw1de3s/video/upload/so_25/c_crop,w_1080,h_1440,x_0,y_320/c_scale,w_600/f_auto/q_auto:good/' + PEACOCK + '.jpg',
  );
});

test('accepts fractional seconds and overrides', () => {
  const url = buildVideoStillUrl('demo', 'folder/clip_ab12cd', { second: 16.5, cropY: 0, cropWidth: 720, cropHeight: 960, width: 400, quality: 'auto:best', format: 'webp' });
  assert.equal(url, 'https://res.cloudinary.com/demo/video/upload/so_16.5/c_crop,w_720,h_960,x_0,y_0/c_scale,w_400/f_webp/q_auto:best/folder/clip_ab12cd.jpg');
});

test('rejects bad input instead of building a broken URL', () => {
  const bad = [
    ['', PEACOCK, { second: 1, cropY: 0 }],
    ['djqw1de3s', '', { second: 1, cropY: 0 }],
    ['djqw1de3s', PEACOCK + '.mp4', { second: 1, cropY: 0 }],
    ['djqw1de3s', PEACOCK, { second: -1, cropY: 0 }],
    ['djqw1de3s', PEACOCK, { second: Number.NaN, cropY: 0 }],
    ['djqw1de3s', PEACOCK, { second: 1, cropY: 12.5 }],
    ['djqw1de3s', PEACOCK, { second: 1, cropY: -10 }],
    ['djqw1de3s', PEACOCK, { second: 1, cropY: 0, width: 0 }],
    ['djqw1de3s', PEACOCK, { second: 1, cropY: 0, cropHeight: 0 }],
  ];
  for (const args of bad) assert.throws(() => buildVideoStillUrl(...args), /buildVideoStillUrl/, JSON.stringify(args));
});

// ---- gallery data guard -------------------------------------------------------------------

const data = readFileSync(new URL('../src/data/caseStudies/daleTiffanySocial.ts', import.meta.url), 'utf8');
const entries = [...data.matchAll(/id: '(dt-social-video-[^']+)',\s*type: 'video',\s*src: buildCloudinaryVideoUrl\('([^']+)'\),\s*thumbnail: buildCloudinaryVideoStillUrl\('([^']+)', \{ second: ([\d.]+), cropY: (\d+) \}\),\s*alt: '([^']+)'/g)]
  .map(([, id, video, stillFrom, second, cropY, alt]) => ({ id, video, stillFrom, second: Number(second), cropY: Number(cropY), alt }));

// Owner-approved Nov 30, 2026, in gallery order: [entry slug, product, second, crop top].
const APPROVED = [
  ['christmas-mosaic', 'Christmas Mosaic', 29, 400],
  ['cordelia', 'Cordelia', 10, 320],
  ['peacock-tg', 'Peacock TG', 25, 320],
  ['benezian-hummingbird', 'Benezian Hummingbird', 20, 420],
  ['briar-dragonfly', 'Briar Dragonfly', 16.5, 360],
  ['fairy', 'Fairy', 27, 420],
  ['florieta', 'Florieta', 23, 160],
  ['saujon', 'Saujon', 17, 240],
  ['pondside-frog', 'Pondside Frog', 18, 480],
  ['rose-bush', 'Rose Bush', 22, 160],
];

test('all ten Dale Tiffany reels use video stills, in the approved gallery order', () => {
  assert.deepEqual(entries.map((e) => e.id), APPROVED.map(([slug]) => `dt-social-video-${slug}`));
});

test('each still is cut from the same versioned video its card plays', () => {
  for (const e of entries) {
    assert.equal(e.stillFrom, e.video, `${e.id}: thumbnail video differs from the played video`);
    assert.match(e.video, /^v\d{10}\/brightpath\/portfolio\/social-media\/dale-tiffany\/reels\/[^/.]+$/, `${e.id}: expected a versioned reels/ public ID`);
  }
});

test('stills use the approved second and crop, inside the 1080×1920 frame', () => {
  for (const [slug, product, second, cropY] of APPROVED) {
    const e = entries.find((x) => x.id === `dt-social-video-${slug}`);
    assert.equal(e.second, second, `${slug} second`);
    assert.equal(e.cropY, cropY, `${slug} crop`);
    assert.ok(e.cropY + 1440 <= 1920, `${slug}: crop runs past the bottom of the frame`);
    assert.equal(e.alt, `${product} reel`, `${slug} accessible name`);
  }
});
