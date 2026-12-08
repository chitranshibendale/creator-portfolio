/**
 * Downloads each reel's cover image from its public Instagram embed page into public/reels/<id>.jpg.
 * Run after adding reels to src/config/profile.ts:  npm run covers   (add -- --force to re-download)
 *
 * Covers are committed to the repo because Instagram's CDN URLs are signed and expire.
 */
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { profile } from '../src/config/profile.ts'

const OUT_DIR = fileURLToPath(new URL('../public/reels/', import.meta.url))
// A plain UA gets the static embed markup (which includes the cover <img>); browser UAs get a JS app.
const USER_AGENT = 'Mozilla/5.0'
const force = process.argv.includes('--force')

const decodeHtml = (value: string): string => value.replaceAll('&amp;', '&')

async function coverUrlFor(id: string): Promise<string> {
  const res = await fetch(`https://www.instagram.com/reel/${id}/embed/`, {
    headers: { 'User-Agent': USER_AGENT },
  })
  if (!res.ok) throw new Error(`embed page returned ${res.status}`)
  const html = await res.text()
  const match = html.match(/class="EmbeddedMediaImage"[^>]*?src="([^"]+)"/)
  if (!match?.[1]) throw new Error('cover image not found in embed page')
  return decodeHtml(match[1])
}

async function download(id: string): Promise<void> {
  const target = `${OUT_DIR}${id}.jpg`
  if (existsSync(target) && !force) {
    console.log(`skip  ${id} (exists)`)
    return
  }
  const res = await fetch(await coverUrlFor(id), { headers: { 'User-Agent': USER_AGENT } })
  const type = res.headers.get('content-type') ?? ''
  if (!res.ok || !type.startsWith('image/'))
    throw new Error(`image request failed (${res.status}, ${type})`)
  const bytes = Buffer.from(await res.arrayBuffer())
  await writeFile(target, bytes)
  console.log(`saved ${id} (${Math.round(bytes.length / 1024)} KB)`)
}

await mkdir(OUT_DIR, { recursive: true })
let failures = 0
for (const reel of profile.reels) {
  try {
    await download(reel.id)
  } catch (error) {
    failures++
    console.error(`fail  ${reel.id}: ${(error as Error).message}`)
  }
}
process.exitCode = failures > 0 ? 1 : 0
