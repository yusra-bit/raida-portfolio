import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button, Label } from '@/components/ui'
import { tiktokPlayerUrl, type TikTokVideo } from '@/lib/tiktok'

const GIVE_UP_AFTER_MS = 12000

/** The same permissions TikTok's own embed code grants. */
const ALLOW =
  'accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share'

interface TikTokEmbedProps {
  tiktok: TikTokVideo
  /** The video's title, used to name the player for screen readers. */
  title: string
}

/**
 * TikTok's official Embed Player: an iframe pointing at tiktok.com/player/v1/<id>. Playback,
 * the sound and caption overlay, and TikTok's own controls and links all come from TikTok.
 * Nothing is downloaded or re-hosted, and no script is added to the page.
 *
 * It fills whatever box it is placed in (the phone screen), and only exists while its video is
 * playing, so the request to TikTok starts on play and removing it stops playback.
 */
export function TikTokEmbed({ tiktok, title }: TikTokEmbedProps) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')

  // If the player has not reported loading after a while, stop waiting and say so.
  useEffect(() => {
    const timer = window.setTimeout(
      () => setStatus((current) => (current === 'ready' ? current : 'failed')),
      GIVE_UP_AFTER_MS,
    )
    return () => window.clearTimeout(timer)
  }, [tiktok.id])

  return (
    <div className="absolute inset-0 bg-surface">
      {status !== 'failed' && (
        <iframe
          key={tiktok.id}
          src={tiktokPlayerUrl(tiktok.id)}
          title={`${title}, TikTok video player`}
          allow={ALLOW}
          allowFullScreen
          onLoad={() => setStatus('ready')}
          className="absolute inset-0 size-full border-0"
        />
        
      )}

      {status === 'loading' && (
        <div role="status" className="pointer-events-none absolute inset-0 grid place-items-center bg-surface text-center">
          <Label>Loading from TikTok</Label>
        </div>
      )}

      {status === 'failed' && (
        <div role="alert" className="absolute inset-0 grid content-center gap-4 p-5">
          <p className="text-small text-soft">
            The TikTok player could not be loaded here. It may be blocked by a browser extension or the network.
          </p>
          {tiktok.watchUrl && (
            <Button href={tiktok.watchUrl} target="_blank" rel="noopener noreferrer" variant="secondary" icon={ArrowUpRight}>
              Watch on TikTok
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
