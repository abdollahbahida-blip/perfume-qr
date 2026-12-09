const clamp01 = (value) => Math.min(1, Math.max(0, Number(value) || 0));

// Cuts one detected perfume out of the original photo, in the browser, from the
// local File (no network, so the canvas is never tainted). The crop keeps the
// bottle exactly as photographed — nothing is redrawn.
export async function cropPerfume(file, box, padding = 0.12) {
  const bitmap = await createImageBitmap(file);
  try {
    const padX = clamp01(box.width) * padding;
    const padY = clamp01(box.height) * padding;
    const left = clamp01(box.x - padX);
    const top = clamp01(box.y - padY);
    const right = clamp01(box.x + clamp01(box.width) + padX);
    const bottom = clamp01(box.y + clamp01(box.height) + padY);

    const sx = Math.floor(left * bitmap.width);
    const sy = Math.floor(top * bitmap.height);
    const sw = Math.max(24, Math.min(Math.floor((right - left) * bitmap.width), bitmap.width - sx));
    const sh = Math.max(24, Math.min(Math.floor((bottom - top) * bitmap.height), bitmap.height - sy));

    const scale = Math.min(1, 900 / Math.max(sw, sh));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(24, Math.round(sw * scale));
    canvas.height = Math.max(24, Math.round(sh * scale));
    const context = canvas.getContext("2d");
    context.drawImage(bitmap, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.92));
    if (!blob) throw new Error("La découpe de ce parfum a échoué.");
    return new File([blob], "perfume.jpg", { type: "image/jpeg" });
  } finally {
    bitmap.close?.();
  }
}