'use client'

import React, { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import type { Media as MediaType } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'

type Props = {
  items: MediaType[]
  linkHref?: string // if provided, clicking an item navigates here instead of previewing
}

export default function GalleryCarousel({ items, linkHref }: Props) {
  const [active, setActive] = useState<MediaType | null>(null)

  const onKey = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') setActive(null)
  }, [])

  useEffect(() => {
    if (active) {
      document.documentElement.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    } else {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, onKey])

  return (
    <>
      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2">
        {items.map((m) => {
          const content = (
            <div className="aspect-[4/3] w-full">
              {m?.mimeType?.includes('video') ? (
                <video
                  muted
                  playsInline
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  src={getMediaUrl((m as any)?.url || `/media/${m.filename}`)}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={m.alt || 'Media'}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  src={getMediaUrl((m as any)?.url || `/media/${m.filename}`)}
                />
              )}
            </div>
          )

          if (linkHref) {
            return (
              <Link
                key={m.id}
                href={linkHref}
                className="group snap-start shrink-0 w-80 overflow-hidden rounded-2xl glass-card"
                aria-label="Vezi galeria"
              >
                {content}
              </Link>
            )
          }

          return (
            <button
              key={m.id}
              className="group snap-start shrink-0 w-80 overflow-hidden rounded-2xl glass-card focus:outline-none"
              onClick={() => setActive(m)}
              aria-label="Deschide previzualizare media"
            >
              {content}
            </button>
          )
        })}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-[2px] p-6 md:p-10"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-[92vw] max-w-4xl rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[75vh] w-full overflow-hidden rounded-t-2xl bg-black">
              {active?.mimeType?.includes('video') ? (
                <video
                  controls
                  playsInline
                  className="mx-auto h-full max-h-[75vh] w-auto max-w-full object-contain"
                  src={getMediaUrl((active as any)?.url || `/media/${active.filename}`)}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={active.alt || 'Media preview'}
                  className="mx-auto h-full max-h-[75vh] w-auto max-w-full object-contain"
                  src={getMediaUrl((active as any)?.url || `/media/${active.filename}`)}
                />
              )}
            </div>
            {(active?.alt || '').length > 0 && (
              <div className="px-5 py-4 text-sm text-gray-600">{active?.alt}</div>
            )}
            <button
              aria-label="Închide"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow hover:shadow-md"
              onClick={() => setActive(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  )
}


