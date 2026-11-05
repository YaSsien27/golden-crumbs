// Shrinks a photo in the browser before uploading, so pages load fast.
// Returns a JPEG no wider or taller than maxSize pixels.
export async function compressImage(file, { maxSize = 1200, quality = 0.82 } = {}) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("We couldn't read that photo. Please try another one."))),
      "image/jpeg",
      quality,
    );
  });
}
