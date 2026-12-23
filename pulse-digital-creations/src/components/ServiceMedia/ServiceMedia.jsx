import { useEffect, useState } from 'react'

const IMAGE_DURATION = 2500

// Plays a service's media in order: images advance on a timer, videos when they end.
export default function ServiceMedia({ media }) {
  const [index, setIndex] = useState(0)
  const item = media[index]
  const single = media.length === 1

  useEffect(() => {
    if (!item || single || item.type !== 'image') return
    const t = setTimeout(() => setIndex((i) => (i + 1) % media.length), IMAGE_DURATION)
    return () => clearTimeout(t)
  }, [index, item, media.length, single])

  if (!item) return null

  const style = { objectFit: item.fit || 'cover', background: item.bg, padding: item.pad }

  if (item.type === 'image') {
    return <img key={item.src} src={item.src} alt={item.alt} style={style} />
  }
  return (
    <video
      key={item.src}
      src={item.src}
      style={style}
      autoPlay
      muted
      loop={single}
      playsInline
      onEnded={() => setIndex((i) => (i + 1) % media.length)}
    />
  )
}
