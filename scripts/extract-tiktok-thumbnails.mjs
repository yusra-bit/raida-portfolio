
import fs from 'node:fs/promises'
import path from 'node:path'

const DATA_FILE = 'src/data/videos.ts'
const OUTPUT_DIR = 'public/images/videos'

const source = await fs.readFile(DATA_FILE, 'utf8')
await fs.mkdir(OUTPUT_DIR, { recursive: true })

const blocks = source.match(/\{[\s\S]*?\}/g) ?? []

function getField(block, name) {
  const match = block.match(new RegExp(`${name}:\\s*'([^']*)'`))
  return match?.[1]
}

async function getThumbnail(url) {
  // Try TikTok's official oEmbed endpoint.
  const endpoint = new URL('https://www.tiktok.com/oembed')
  endpoint.searchParams.set('url', url)

  try {
    const response = await fetch(endpoint)
    if (response.ok) {
      const data = await response.json()
      if (data.thumbnail_url) return data.thumbnail_url
    }
  } catch {}

  // Fallback: look for the public page's Open Graph image.
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    })

    if (!response.ok) return null

    const html = await response.text()
    const match =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i) ??
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)

    return match?.[1] ?? null
  } catch {
    return null
  }
}

for (const block of blocks) {
  const id = getField(block, 'id')
  const tiktokUrl = getField(block, 'tiktokUrl')
  const handle = getField(block, 'handle')

  if (!id || !tiktokUrl) continue

  const videoId =
    tiktokUrl.match(/\/video\/(\d+)/)?.[1] ??
    tiktokUrl.match(/\/player\/v1\/(\d+)/)?.[1] ??
    tiktokUrl.match(/^\d+$/)?.[0]

  const username =
    tiktokUrl.match(/@([^/]+)\/video/)?.[1] ?? handle

  if (!videoId || !username) {
    console.log(`⚠️ ${id}: Add its verified TikTok handle first.`)
    continue
  }

  const canonicalUrl =
    `https://www.tiktok.com/@${username}/video/${videoId}`

  console.log(`Fetching ${id}...`)

  const imageUrl = await getThumbnail(canonicalUrl)

  if (!imageUrl) {
    console.log(`❌ ${id}: TikTok did not provide a thumbnail.`)
    continue
  }

  try {
    const imageResponse = await fetch(imageUrl)

    if (!imageResponse.ok) throw new Error('Image download failed')

    const contentType = imageResponse.headers.get('content-type') ?? ''
    const extension = contentType.includes('png') ? 'png' : 'jpg'
    const output = path.join(OUTPUT_DIR, `${id}.${extension}`)

    await fs.writeFile(output, Buffer.from(await imageResponse.arrayBuffer()))

    console.log(`✅ Saved ${output}`)
  } catch (error) {
    console.log(`❌ ${id}: ${error.message}`)
  }
}
