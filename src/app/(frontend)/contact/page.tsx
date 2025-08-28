import type { Metadata } from 'next'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

export const metadata: Metadata = {
  title: 'Contact - Antidrog',
  description: 'Ia legătura cu noi pentru sprijin și informații.',
}

export default async function ContactPage() {
  const payload = await getPayload({ config: configPromise })
  const contactPage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'contact' } },
    depth: 1,
    limit: 1,
  })

  const layout = contactPage.docs[0]?.layout || []

  return (
    <main className="bg-transparent">
      <section className="glass py-20 my-16 rounded-[3rem] mx-4 md:mx-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-10">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Contact</h1>
            <p className="mt-4 text-lg text-gray-600">Suntem aici pentru tine. Completează formularul și te contactăm cât mai curând.</p>
          </div>

          {layout?.length > 0 && (
            <div className="mx-auto lg:max-w-[48rem]">
              <RenderBlocks blocks={layout} />
            </div>
          )}
        </div>
      </section>
    </main>
  )
}


