import { useEffect, useRef, useState } from 'react'
import { instagramReelUrl } from '@/lib/links'

const INSTAGRAM_ORIGIN = 'https://www.instagram.com'
/** Used until Instagram reports the real height. */
const FALLBACK_HEIGHT_PX = 640

interface InstagramEmbedProps {
  reelId: string
  title: string
}

interface MeasureMessage {
  type: 'MEASURE'
  details: { height: number }
}

const isMeasureMessage = (data: unknown): data is MeasureMessage => {
  if (typeof data !== 'object' || data === null) return false
  const message = data as Partial<MeasureMessage>
  return message.type === 'MEASURE' && typeof message.details?.height === 'number'
}

/**
 * Instagram's official reel player. The embed posts a `MEASURE` message with its content
 * height; we size the iframe to match so it never scrolls internally (no scroll-trap on mobile).
 */
export function InstagramEmbed({ reelId, title }: InstagramEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [height, setHeight] = useState(FALLBACK_HEIGHT_PX)

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== INSTAGRAM_ORIGIN) return
      if (event.source !== iframeRef.current?.contentWindow) return
      try {
        const data: unknown = typeof event.data === 'string' ? JSON.parse(event.data) : event.data
        if (isMeasureMessage(data) && data.details.height > 0) setHeight(data.details.height)
      } catch {
        // Ignore non-JSON messages.
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <iframe
      ref={iframeRef}
      src={`${instagramReelUrl(reelId)}embed/`}
      title={title}
      loading="lazy"
      scrolling="no"
      allow="encrypted-media; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ height }}
      className="block w-full border-0 bg-cream"
    />
  )
}
