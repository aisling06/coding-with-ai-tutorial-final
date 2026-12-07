// Shrinks a photo in the browser before it is saved, so a phone picture (often 3–5 MB)
// becomes a small JPEG data URL that fits in the database.
import { MAX_PHOTO_CHARS } from './house.js';

export async function compressPhoto(file, maxSide = 720) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file');
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  for (const quality of [0.75, 0.6, 0.45, 0.3]) {
    const url = canvas.toDataURL('image/jpeg', quality);
    if (url.length <= MAX_PHOTO_CHARS) return url;
  }
  throw new Error('That photo is too big. Try another one');
}
