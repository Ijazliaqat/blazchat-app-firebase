/**
 * compressImage - Resizes and compresses an image File using an
 * off-screen canvas.  Returns a Promise that resolves to a Blob
 * ready for upload.
 *
 * @param {File} file       - The source image File object.
 * @param {number} [maxWidth=1200]  - Maximum width in pixels.
 * @param {number} [quality=0.8]    - JPEG quality (0 – 1).
 * @returns {Promise<Blob>}
 */
export function compressImage(file, maxWidth = 1200, quality = 0.8) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("The provided file is not a valid image."));
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Failed to read the image file."));

    reader.onload = (event) => {
      const img = new Image();

      img.onerror = () => reject(new Error("Failed to load the image."));

      img.onload = () => {
        // ---- Calculate new dimensions, preserving aspect ratio -------------
        let { width, height } = img;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        // ---- Draw onto an off-screen canvas --------------------------------
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        // ---- Export as a compressed Blob -----------------------------------
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error("Canvas toBlob returned null."));
            }
          },
          "image/jpeg",
          quality
        );
      };

      img.src = event.target.result;
    };

    reader.readAsDataURL(file);
  });
}

export default compressImage;
