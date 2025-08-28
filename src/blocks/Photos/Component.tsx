import React from 'react'

import type { PhotosBlock as PhotosBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

type Props = PhotosBlockProps & { className?: string }

export const PhotosBlock: React.FC<Props> = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <div className="container section">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <div className="group relative overflow-hidden rounded-2xl glass-card transition-all hover:shadow-lg" key={i}>
            {item.image && typeof item.image === 'object' && (
              <div className="aspect-[4/3] w-full">
                <Media
                  resource={item.image}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  alt={item.alt || 'Gallery image'}
                />
              </div>
            )}
            {item.caption && (
              <div className="p-4">
                <p className="text-sm text-gray-600">{item.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}



