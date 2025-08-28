import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'
import { CollectionArchive } from '@/components/CollectionArchive'
import type { CardPostData } from '@/components/Card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { HeroSection } from './components/Hero'
import GalleryCarousel from './components/GalleryCarousel.client'
import type { Media as MediaType } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Antidrog – Sprijin la fiecare pas',
  description:
    'Sprijin gratuit și confidențial pentru prevenirea consumului de droguri. Informații, resurse și consiliere pentru tineri și familii.',
  openGraph: {
    title: 'Antidrog – Sprijin la fiecare pas',
    description:
      'Sprijin gratuit și confidențial pentru prevenirea consumului de droguri. Informații, resurse și consiliere pentru tineri și familii.',
  },
}

export default async function HomePage() {
  const payload = await getPayload({ config: configPromise })
  const homePage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    depth: 1,
    limit: 1,
  })
  
  // Fetch CMS-managed blocks for partners, testimonials, and photos
  const partnersPage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'partners' } },
    limit: 1,
  })
  
  const testimonialsPage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'testimonials' } },
    limit: 1,
  })

  const photosPage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'photos' } },
    limit: 1,
  })

  const latestPosts = await payload.find({
    collection: 'posts',
    limit: 3,
    sort: '-publishedAt',
    depth: 1,
    select: { title: true, slug: true, categories: true, meta: true },
  })

  const latestMedia = await payload.find({
    collection: 'media',
    limit: 5,
    sort: '-createdAt',
  })

  // Read selected media from the Galerie page (Photos block)
  const galerieData = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'galerie' } },
    depth: 2,
    limit: 1,
  })
  const galeriePage: any = galerieData.docs?.[0]
  const galeriePhotosBlock: any | undefined = Array.isArray(galeriePage?.layout)
    ? (galeriePage.layout as any[]).find((b) => b?.blockType === 'photos')
    : undefined
  const selectedHomeMedia: MediaType[] = Array.isArray(galeriePhotosBlock?.items)
    ? (galeriePhotosBlock.items
        .map((it: any) => (typeof it?.image === 'object' ? (it.image as MediaType) : null))
        .filter(Boolean) as MediaType[])
    : []

  return (
    <main className="bg-transparent">
      <HeroSection
        media={
          homePage.docs[0]?.hero && typeof homePage.docs[0].hero === 'object'
            ? (homePage.docs[0].hero as { media?: import('@/payload-types').Media | number | null }).media as
                | import('@/payload-types').Media
                | null
            : undefined
        }
      />
      <QuickActionsSection />
      <AboutSection />
      <WhatWeDoSection />
      <WhatToExpectSection />
      {(selectedHomeMedia.length > 0 || latestMedia.docs?.length > 0) && (
        <section className="section">
          <div className="glass py-20 rounded-[3rem] mx-4 md:mx-16">
            <div className="container mx-auto px-4">
              <div className="mb-8 text-center">
                <h2 className="mb-2 text-2xl font-semibold text-gray-900">Galerie</h2>
                <p className="text-gray-600">Ultimele imagini și clipuri încărcate</p>
              </div>
              <GalleryCarousel
                items={(selectedHomeMedia.length > 0
                  ? selectedHomeMedia
                  : (latestMedia.docs as unknown as MediaType[]))}
                linkHref="/galerie"
              />
              <div className="mt-8 text-center">
                <Button asChild className="rounded-xl">
                  <Link href="/galerie">Vezi toate</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
      {partnersPage.docs[0]?.layout && (
        <section className="container mx-auto px-4 section">
          <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900">Partenerii noștri</h2>
          <RenderBlocks blocks={partnersPage.docs[0].layout} />
        </section>
      )}
      {/* Latest posts preview (replace types-of-drugs section) */}
      {latestPosts.docs?.length > 0 && (
        <section className="container mx-auto px-4 section">
          <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900">Articole recente</h2>
          <CollectionArchive posts={latestPosts.docs as CardPostData[]} />
          <div className="mt-8 text-center">
            <Button asChild>
              <Link href="/posts">Vezi toate articolele</Link>
            </Button>
          </div>
        </section>
      )}
      {/* Team now editable via Team block in Admin -> Pages */}
      {testimonialsPage.docs[0]?.layout && (
        <section className="container mx-auto px-4 section">
          <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900">Testimoniale</h2>
          <RenderBlocks blocks={testimonialsPage.docs[0].layout} />
        </section>
      )}
      {photosPage.docs[0]?.layout && (
        <section className="container mx-auto px-4 section">
          <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900">Galerie foto</h2>
          <RenderBlocks blocks={photosPage.docs[0].layout} />
        </section>
      )}
    </main>
  )
}

function QuickActionsSection() {
  return (
    <section className="section">
      <div className="glass py-20 rounded-[3rem] mx-4 md:mx-16">
        <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">Cum te putem ajuta?</h2>
          <p className="text-gray-600">Alege opțiunea potrivită pentru situația ta</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                💬
              </div>
              <CardTitle className="text-lg text-gray-900">Vorbește cu noi</CardTitle>
              <CardDescription>Chat confidențial cu un membru al echipei</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button size="lg" className="w-full bg-orange-500 hover:bg-orange-600 rounded-xl" asChild>
                <Link href="/contact">Chat acum</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                🔍
              </div>
              <CardTitle className="text-lg text-gray-900">Găsește sprijin local</CardTitle>
              <CardDescription>Servicii și resurse în apropierea ta</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button size="lg" className="w-full rounded-xl" asChild>
                <Link href="/posts">Caută servicii</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                📚
              </div>
              <CardTitle className="text-lg text-gray-900">Sfaturi și informații</CardTitle>
              <CardDescription>Bibliotecă de resurse și ghiduri</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button size="lg" className="w-full bg-orange-500 hover:bg-orange-600 rounded-xl" asChild>
                <Link href="/posts">Vezi resurse</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                📋
              </div>
              <CardTitle className="text-lg text-gray-900">Recomandă un caz</CardTitle>
              <CardDescription>Trimite o recomandare pentru sprijin</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button size="lg" className="w-full rounded-xl" asChild>
                <Link href="/contact">Trimite recomandare</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section">
      <div className="glass py-20 rounded-[3rem] mx-4 md:mx-16">
        <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold text-gray-900">Despre noi</h2>
          <p className="mb-6 text-lg leading-relaxed text-gray-700">
            Asociația &quot;Drogurile ucid visurile copiilor&quot; este o organizație non-guvernamentală 
            dedicată prevenirii consumului de droguri și sprijinirii tinerilor și familiilor afectate.
          </p>
          <p className="text-gray-600">
            Prin campanii educaționale, programe de consiliere și colaborare cu comunitatea, 
            protejăm visurile copiilor și construim un viitor mai sănătos pentru toți.
          </p>
          <Button variant="outline" className="mt-6 border-orange-200 text-orange-700 hover:bg-orange-50 rounded-xl" asChild>
            <Link href="/despre-noi">Află mai multe despre misiunea noastră</Link>
          </Button>
        </div>
        </div>
      </div>
    </section>
  )
}

function WhatWeDoSection() {
  return (
    <section className="section">
      <div className="glass py-20 rounded-[3rem] mx-4 md:mx-16">
        <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">Proiectele noastre</h2>
          <p className="text-gray-600">Inițiative de prevenire, informare și suport</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-2xl">
              🎓
            </div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Ateliere educaționale</h3>
            <p className="text-gray-600">
              Organizăm sesiuni interactive în școli și licee unde specialiștii noștri 
              le explică elevilor pericolele consumului de droguri.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
              📢
            </div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Campanii de conștientizare</h3>
            <p className="text-gray-600">
              Derulăm campanii multimedia care transmit mesaje puternice despre 
              efectele devastatoare ale drogurilor asupra vieții tinerilor.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 text-2xl">
              🤝
            </div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Consiliere și suport</h3>
            <p className="text-gray-600">
              Oferim sesiuni gratuite de consiliere pentru tineri și familiile lor, 
              ajutându-i să găsească soluții pentru a rămâne pe drumul cel bun.
            </p>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

function WhatToExpectSection() {
  return (
    <section className="section">
      <div className="glass py-20 rounded-[3rem] mx-4 md:mx-16">
        <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">Ce să te aștepți</h2>
          <p className="text-gray-600">Suntem aici să te ascultăm și să te sprijinim, niciodată să te judecăm</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5 text-center">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                💚
              </div>
              <CardTitle className="text-lg">Serviciile noastre sunt gratuite</CardTitle>
            </CardHeader>
          </Card>
          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5 text-center">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                🔒
              </div>
              <CardTitle className="text-lg">Tot ce ne spui este confidențial</CardTitle>
            </CardHeader>
          </Card>
          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5 text-center">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                🏠
              </div>
              <CardTitle className="text-lg">Un spațiu sigur și confortabil</CardTitle>
            </CardHeader>
          </Card>
          <Card className="group h-full flex flex-col glass-card transition-all hover:shadow-xl hover:-translate-y-1.5 text-center">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                ❤️
              </div>
              <CardTitle className="text-lg">Sprijin fără judecată</CardTitle>
            </CardHeader>
          </Card>
        </div>
        </div>
      </div>
    </section>
  )
}

// Team section replaced by Team block (editable in admin)

