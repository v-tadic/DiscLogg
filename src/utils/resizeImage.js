export function resizeImage(file, maxSize = 400) {
    return new Promise((resolve) => {
        const img = new Image()
        img.onload = () => {
            const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
            const canvas = document.createElement('canvas')
            canvas.width = img.width * scale
            canvas.height = img.height * scale
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
            resolve(canvas.toDataURL('image/jpeg', 0.8))
            URL.revokeObjectURL(img.src)
        }
        img.src = URL.createObjectURL(file)
    })
}