// Cloud Storage needs Firebase's paid plan, so the picture is cropped to a small
// square here and saved as text inside the profile document (a few KB).
export async function shrinkPhoto(file, size = 160) {
  const image = await createImageBitmap(file)
  const side = Math.min(image.width, image.height)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d')
  context.fillStyle = '#fff' // JPEG has no transparency
  context.fillRect(0, 0, size, size)
  context.drawImage(image,
    (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size)
  return canvas.toDataURL('image/jpeg', 0.8)
}
