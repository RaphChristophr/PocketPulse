import { createWorker, OEM, PSM, type Worker } from 'tesseract.js'
import workerPath from 'tesseract.js/dist/worker.min.js?url'
import corePath from 'tesseract.js-core/tesseract-core-lstm.wasm.js?url'
import languagePath from '@tesseract.js-data/ind/4.0.0_best_int/ind.traineddata.gz?url'
import { parseStatement, type ScanWord, type StatementFormat } from './domain/statement.ts'

function canvasFor(bitmap: ImageBitmap, format: StatementFormat) {
  const scale = Math.min(2, Math.sqrt(4_000_000 / (bitmap.width * bitmap.height)))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const original = ctx.getImageData(0, 0, canvas.width, canvas.height)
  if (format === 'GoPay') {
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let dark = 0
    for (let i = 0; i < data.length; i += 484) {
      if (Math.max(data[i], data[i + 1], data[i + 2]) < 100) dark += 1
    }
    if (dark > data.length / 968) {
      for (let i = 0; i < data.length; i += 4) {
        const bright = Math.max(data[i], data[i + 1], data[i + 2])
        data[i] = data[i + 1] = data[i + 2] = 255 - Math.min(255, Math.max(0, (bright - 65) * 4))
      }
      ctx.putImageData(new ImageData(data, canvas.width, canvas.height), 0, 0)
    }
  }
  return { canvas, original }
}

function amountInk(image: ImageData, box: { x0: number; y0: number; x1: number; y1: number }, format: StatementFormat) {
  let red = 0
  let blue = 0
  for (let y = Math.max(0, box.y0); y < Math.min(image.height, box.y1); y++) {
    for (let x = Math.max(0, box.x0); x < Math.min(image.width, box.x1); x++) {
      const offset = (y * image.width + x) * 4
      const r = image.data[offset], g = image.data[offset + 1], b = image.data[offset + 2]
      if (r > g + 48 && r > b + 35) red++
      if (format === 'BNI' ? g > r + 55 && g > b + 25 : b > r + 55 && g > r + 40 && b > 135) blue++
    }
  }
  return red > 20 && red > blue * 2 ? 'expense' : blue > 20 && blue > red * 2 ? 'income' : undefined
}

export async function scanStatement(file: File, format: StatementFormat, year: string, progress: (value: number) => void) {
  if (file.size > 15_000_000) throw new Error('Image too large')
  const bytes = await file.arrayBuffer()
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  const fingerprint = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('')
  const bitmap = await createImageBitmap(file)
  const { canvas, original } = (() => {
    try { return canvasFor(bitmap, format) }
    finally { bitmap.close() }
  })()
  const worker = await new Promise<Worker>((resolve, reject) => {
    void createWorker('ind', OEM.LSTM_ONLY, {
      workerPath, corePath, langPath: languagePath.slice(0, languagePath.lastIndexOf('/')),
      workerBlobURL: false, cacheMethod: 'none',
      errorHandler: () => reject(new Error('OCR unavailable')),
      logger: event => { if (event.status === 'recognizing text') progress(event.progress) },
    }).then(resolve, reject)
  })
  try {
    await worker.setParameters({ tessedit_pageseg_mode: PSM.SPARSE_TEXT })
    const { data } = await worker.recognize(canvas, {}, { blocks: true })
    const words: ScanWord[] = (data.blocks ?? []).flatMap(block => block.paragraphs).flatMap(paragraph => paragraph.lines)
      .flatMap(line => line.words).map(word => ({
        text: word.text,
        x: word.bbox.x0 / canvas.width,
        y: (word.bbox.y0 + word.bbox.y1) / (2 * canvas.width),
        height: (word.bbox.y1 - word.bbox.y0) / canvas.width,
        confidence: word.confidence,
        ...(format !== 'GoPay' && /\d|IDR/i.test(word.text) ? { ink: amountInk(original, word.bbox, format) } : {}),
      }))
    return { fingerprint, rows: parseStatement(words, format, year) }
  } finally { await worker.terminate() }
}
