import { spawn, execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { gunzipSync } from 'node:zlib'

const dependencyRoot = process.env.OCR_BENCH_DEPS
if (!dependencyRoot) throw new Error('Set OCR_BENCH_DEPS to the directory containing the temporary Puppeteer installation.')
const require = createRequire(join(dependencyRoot, 'package.json'))
const { default: puppeteer } = await import(require.resolve('puppeteer-core'))
const scripts = fileURLToPath(new URL('.', import.meta.url))
const temp = await mkdtemp(join(tmpdir(), 'pocketpulse-ocr-'))
const tessdata = join(temp, 'tessdata')
const python = process.env.OCR_BENCH_PYTHON ?? 'python3'
const origin = 'http://127.0.0.1:5182'
let vite
let browser
try {
  await mkdir(tessdata)
  const model = await readFile('node_modules/@tesseract.js-data/ind/4.0.0_best_int/ind.traineddata.gz')
  await writeFile(join(tessdata, 'ind.traineddata'), gunzipSync(model))
  vite = spawn('node', ['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','5182','--strictPort'], {
    stdio: 'inherit', env: { ...process.env, VITE_SUPABASE_URL: '', VITE_SUPABASE_PUBLISHABLE_KEY: '' },
  })
  let ready = false
  for (let attempt = 0; attempt < 100 && !ready; attempt++) {
    if (vite.exitCode !== null) throw new Error('Vite exited before the benchmark started.')
    ready = await fetch(origin).then(response => response.ok, () => false)
    if (!ready) await new Promise(resolve => setTimeout(resolve, 100))
  }
  if (!ready) throw new Error('Vite did not start in time.')
  browser=await puppeteer.launch({headless:true,executablePath:process.env.OCR_BENCH_CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
  const page=await browser.newPage()
  await page.goto(origin)
  const fixtures = [
    {name:'BCA', labels:[[55,160,'03'],[55,207,'Des'],[55,254,'2026'],[230,169,'BIAYA ADM DB'],[230,224,'IDR 10,000.00'],[55,384,'30'],[55,431,'Nov'],[55,478,'2026'],[230,394,'TRANSFER CR'],[230,449,'IDR 80,000.00']],
      expected:[['2026-12-03','10000','expense'],['2026-11-30','80000','income']]},
    {name:'BNI', labels:[[42,130,'25 Desember 2026'],[175,218,'Transfer'],[725,218,'+Rp12.345'],[175,304,'Pembayaran'],[725,304,'-Rp6.700'],[42,395,'24 Desember 2026'],[175,485,'Biaya'],[725,485,'-Rp500']],
      expected:[['2026-12-25','12345','income'],['2026-12-25','6700','expense'],['2026-12-24','500','expense']]},
    {name:'GoPay', labels:[[40,110,'3 Desember 2026'],[180,205,'Naik ojek'],[700,205,'-Rp7.500'],[180,335,'Pesanan A'],[700,335,'-Rp12.000'],[180,386,'Dibatalin & saldo di-refund'],[180,510,'Coins dari Rewards'],[720,510,'10'],[180,625,'Refund'],[700,625,'+Rp4.000']],
      expected:[['2026-12-03','7500','expense'],['2026-12-03','4000','income']]},
  ]
  for (const fixture of fixtures) {
    const image = await page.evaluate(labels => {
      const canvas=document.createElement('canvas')
      canvas.width=1000; canvas.height=755
      const ctx=canvas.getContext('2d')
      ctx.fillStyle='white'; ctx.fillRect(0,0,1000,755)
      ctx.font='33px Arial'
      ctx.fillStyle='black'
      for (const [x,y,text] of labels) ctx.fillText(text,x,y)
      return canvas.toDataURL().split(',')[1]
    },fixture.labels)
    const path = join(temp, fixture.name + '.png')
    const scaled = await page.evaluate(async encoded => {
      const input = await fetch('data:image/png;base64,' + encoded)
      const bitmap = await createImageBitmap(await input.blob())
      try {
        const canvas = document.createElement('canvas')
        canvas.width = bitmap.width * 2
        canvas.height = bitmap.height * 2
        canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL().split(',')[1]
      } finally { bitmap.close() }
    }, image)
    await writeFile(path, Buffer.from(scaled, 'base64'))
    const js = await page.evaluate(async (img,format) => {
      const {scanStatement}=await import('/src/statementScan.ts')
      const response=await fetch('data:image/png;base64,'+img)
      const file=new File([await response.blob()],format+'.png',{type:'image/png'})
      const samples=[]
      let rows
      for(let i=0;i<3;i++) {
        const start=performance.now()
        ;({rows}=await scanStatement(file,format,'2026',()=>{}))
        samples.push(Math.round(performance.now()-start))
      }
      return {rows,samples}
    },image,fixture.name)
    const nativeRuns=Array.from({length:3},()=>JSON.parse(execFileSync(python, [join(scripts, 'native.py'), path, tessdata, '2000'],{encoding:'utf8'})))
    const native = await page.evaluate(async (words,format) => (await import('/src/domain/statement.ts')).parseStatement(words,format,'2026'),nativeRuns.at(-1).words,fixture.name)
    console.log(JSON.stringify({name:fixture.name,expected:fixture.expected,js,native:{rows:native,samples:nativeRuns.map(r=>r.ms)}}))
  }
} finally {
  await browser?.close()
  vite?.kill()
  await rm(temp, { recursive: true, force: true })
}
