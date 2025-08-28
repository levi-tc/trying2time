'use client'

import React, { useEffect, useState } from 'react'

import type { TeamBlock as TeamBlockProps } from '@/payload-types'
import { Media } from '@/components/Media'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

type Props = TeamBlockProps & { className?: string }

export const TeamBlock: React.FC<Props> = ({ heading, subheading, members }) => {
  const [selected, setSelected] = useState<NonNullable<Props['members']>[number] | null>(null)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelected(null)
    }
    if (selected) document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selected])

  if (!Array.isArray(members) || members.length === 0) return null

  return (
    <section className="bg-transparent section">
      <div className="container mx-auto px-4">
        {(heading || subheading) && (
          <div className="mb-12 text-center">
            {heading && <h2 className="mb-4 text-3xl font-bold text-gray-900">{heading}</h2>}
            {subheading && <p className="text-gray-600">{subheading}</p>}
          </div>
        )}
        <div className="mx-auto grid max-w-4xl gap-6 sm:gap-8 md:grid-cols-3">
          {members.map((m, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(m)}
              className="glass-card text-center focus:outline-none focus:ring-2 focus:ring-orange-500/50 rounded-2xl"
            >
              <Card className="glass-card text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 h-20 w-20 rounded-full overflow-hidden bg-gray-100 ring-1 ring-white/40">
                    {m.photo && typeof m.photo === 'object' && (
                      <Media resource={m.photo} imgClassName="h-full w-full object-cover" />
                    )}
                  </div>
                  <CardTitle className="text-lg">{m.name}</CardTitle>
                  {m.role && <CardDescription className="text-gray-600">{m.role}</CardDescription>}
                </CardHeader>
              </Card>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelected(null)} />
          <div className="relative z-10 w-full max-w-md mx-4">
            <div className="glass-card p-6 rounded-2xl shadow-xl">
              <div className="flex items-start justify-end">
                <button
                  className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                  aria-label="Close"
                  onClick={() => setSelected(null)}
                >
                  <span className="sr-only">Close</span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="mt-2 flex flex-col items-center justify-center text-center">
                <div className="h-40 w-40 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                  {selected.photo && typeof selected.photo === 'object' ? (
                    <Media resource={selected.photo} imgClassName="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-2xl font-semibold">
                      {selected.name?.trim().charAt(0)}
                    </div>
                  )}
                </div>
                {selected.name && (
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{selected.name}</h3>
                )}
                {selected.role && (
                  <p className="mt-1 text-sm text-gray-700">{selected.role}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}


