import { ArrowUpRight, Play } from 'lucide-react'
import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { ImageFrame, Label, PhoneFrame } from '@/components/ui'
import { getThumbnail, type PlayableVideo } from '@/lib/videos'
import { TikTokEmbed } from './TikTokEmbed'

interface VideoCardProps {
  item: PlayableVideo
  /** Position in the list, shown as a two-digit index. */
  index: number
  playing: boolean
  onPlay: (id: string) => void
  /** `returnFocus` is true when the visitor asked to stop (so focus goes back to the card). */
  onStop: (returnFocus: boolean) => void
}

/**
 * A video shown on a phone. At rest the screen holds the thumbnail and a play button; pressing
 * play swaps the screen for TikTok's official player, right there. Nothing from TikTok loads
 * until then, and only one card plays at a time (the parent decides which).
 */
export function VideoCard({ item, index, playing, onPlay, onStop }: VideoCardProps) {
  const { video, tiktok } = item
  const cardRef = useRef<HTMLElement>(null)
  const stopRef = useRef<HTMLButtonElement>(null)

  // The play button is replaced by the player, so hand keyboard focus to the Stop button.
  useEffect(() => {
    if (playing) stopRef.current?.focus({ preventScroll: true })
  }, [playing])

  // A video scrolled completely out of view stops, so sound never carries on out of sight.
  useEffect(() => {
    const card = cardRef.current
    if (!playing || !card) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) onStop(false)
    })
    observer.observe(card)
    return () => observer.disconnect()
  }, [playing, onStop])

  return (
    <motion.article
      ref={cardRef}
      data-video-id={video.id}
      initial="rest"
      whileHover="hover"
      className="group relative has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-8 has-[button:focus-visible]:outline-paper"
    >
      <PhoneFrame className="transition-transform duration-700 ease-cinematic motion-safe:group-hover:-translate-y-1.5">
        <div className="relative aspect-[9/16] bg-surface">
          {playing ? (
            <TikTokEmbed tiktok={tiktok} title={video.title} />
          ) : (
            <>
              <ImageFrame image={getThumbnail(video)} ratio="vertical" hover="inherit" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                <span className="grid size-14 place-items-center rounded-full border border-paper/70 bg-ink/30 text-paper transition-colors duration-500 ease-cinematic group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                  <Play className="ml-0.5 size-5 fill-current" />
                </span>
              </span>
            </>
          )}
        </div>
      </PhoneFrame>

      {/* Category and number come first, so they line up across phones whatever the title length. */}
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <Label>{video.category}</Label>
        <Label>{String(index + 1).padStart(2, '0')}</Label>
      </div>

      <div className="mt-2 flex items-start justify-between gap-4">
        <h3 className="text-lead text-paper">
          {playing ? (
            video.title
          ) : (
            // Stretched over the whole card, so the phone and caption are one button and one tab stop.
            <button
              type="button"
              aria-label={`Play ${video.title}, ${video.category}`}
              onClick={() => onPlay(video.id)}
              className="text-left outline-none after:absolute after:inset-0"
            >
              {video.title}
            </button>
          )}
        </h3>
        {playing && (
          <button
            ref={stopRef}
            type="button"
            aria-label={`Stop ${video.title}`}
            onClick={() => onStop(true)}
            className="-mr-2 -mt-2 min-h-11 px-2 text-label uppercase text-soft transition-colors duration-500 ease-cinematic hover:text-paper"
          >
            Stop
          </button>
        )}
      </div>

      {/* Extra detail appears while the video plays, so resting phones stay clean. */}
      {playing && (video.description || tiktok.watchUrl) && (
        <div className="mt-3 flex flex-col items-start gap-3">
          {video.description && <p className="text-small text-soft">{video.description}</p>}
          {tiktok.watchUrl && (
            <a
              href={tiktok.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-label uppercase text-paper"
            >
              Watch on TikTok
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}
