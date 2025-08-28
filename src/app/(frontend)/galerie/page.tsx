import type { Metadata } from 'next/types'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import GalleryGrid from '../components/GalleryGrid.client'
import type { Media as MediaType } from '@/payload-types'

export const dynamic = 'force-static'
export const revalidate = 300

export const metadata: Metadata = {
  title: 'Galerie',
}

export default async function GaleriePage() {
  const payload = await getPayload({ config: configPromise })

  // Read only the Galerie page and its Photos block to control which media are shown
  const galerieRes = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'galerie' } },
    depth: 2,
    limit: 1,
  })

  const galeriePage = galerieRes.docs?.[0] as any
  const photosBlock = Array.isArray(galeriePage?.layout)
    ? (galeriePage.layout as any[]).find((b) => b?.blockType === 'photos')
    : null

  const selectedMedia: MediaType[] = Array.isArray(photosBlock?.items)
    ? (photosBlock.items
        .map((it: any) => (typeof it?.image === 'object' ? (it.image as MediaType) : null))
        .filter(Boolean) as MediaType[])
    : []

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-12">
        <div className="prose dark:prose-invert max-w-none">
          <h1>{galeriePage?.title || 'Galerie'}</h1>
          <p>Media selectată manual pentru a fi afișată în galerie.</p>
        </div>
      </div>

      <div className="container">
        {selectedMedia.length > 0 ? (
          <GalleryGrid items={selectedMedia} />
        ) : (
          <div className="text-center text-muted-foreground">Nu există media selectată în blocul Galerie.</div>
        )}
      </div>
    </div>
  )
}


