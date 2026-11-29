import type { ImageAsset, Video } from '@/types'
import { parseTikTokUrl, type TikTokVideo } from './tiktok'

/** A data-file entry that passed validation, paired with its parsed TikTok details. */
export interface PlayableVideo {
  video: Video
  tiktok: TikTokVideo
}

const warn = (message: string) => {
  if (import.meta.env.DEV) console.warn(`[videos.ts] ${message}`)
}

/**
 * Turns the raw data file into what the gallery renders. Invalid links and duplicate ids are
 * skipped (with a development warning) so one typo never breaks the whole section.
 */
export function getPlayableVideos(list: readonly Video[]): PlayableVideo[] {
  const seen = new Set<string>()
  const playable: PlayableVideo[] = []

  for (const video of list) {
    if (seen.has(video.id)) {
      warn(`Skipped "${video.title}": the id "${video.id}" is used more than once.`)
      continue
    }
    const tiktok = parseTikTokUrl(video.tiktokUrl)
    if (!tiktok) {
      warn(
        `Skipped "${video.title}" (id "${video.id}"): could not find a TikTok video in "${video.tiktokUrl}". ` +
          'Use the src of the embed code (https://www.tiktok.com/player/v1/<id>) or the full video link (https://www.tiktok.com/@username/video/<id>).',
      )
      continue
    }
    seen.add(video.id)
    playable.push({ video, tiktok })
  }
  return playable
}

/** Temporary covers, used until a video has its own `thumbnail`. Add or remove files freely. */
const placeholders = [1, 2, 3, 4, 5].map((n) => `/images/videos/placeholder-${n}.jpg`)

/** Stable pick: the same video always gets the same placeholder, even if the list is reordered. */
function hash(text: string): number {
  let value = 0
  for (let i = 0; i < text.length; i++) value = (value * 31 + text.charCodeAt(i)) >>> 0
  return value
}

/** Decorative: the card's title already names the video, so the image has an empty alt. */
export function getThumbnail(video: Video): ImageAsset {
  if (video.thumbnail) return { src: video.thumbnail, alt: '' }
  return { src: placeholders[hash(video.id) % placeholders.length], alt: '', width: 600, height: 1067 }
}
