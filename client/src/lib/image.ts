export const MAX_IMAGE_EDGE = 1280;
export const JPEG_QUALITY = 0.82;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Resize the chosen photo in the browser before upload: caps the longest edge,
 * re-encodes as JPEG (which also strips EXIF/GPS metadata), and rejects
 * non-image or oversized files early.
 */
export async function prepareImageForUpload(file: File): Promise<Blob> {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    throw new ImagePrepError("INVALID_INPUT");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new ImagePrepError("TOO_LARGE");
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new ImagePrepError("INVALID_INPUT");
  }

  try {
    const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new ImagePrepError("IMAGE_READ_FAILED");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(bitmap, 0, 0, width, height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY),
    );
    if (!blob) throw new ImagePrepError("IMAGE_READ_FAILED");
    return blob;
  } finally {
    bitmap.close();
  }
}

export type ImagePrepErrorCode = "INVALID_INPUT" | "TOO_LARGE" | "IMAGE_READ_FAILED";

export class ImagePrepError extends Error {
  constructor(readonly code: ImagePrepErrorCode) {
    super(code);
    this.name = "ImagePrepError";
  }
}
