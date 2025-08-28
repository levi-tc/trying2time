'use client'

import React, { useEffect, useState } from 'react'

import type { BackedByBlock as BackedByBlockProps } from '@/payload-types'
import { Media } from '@/components/Media'

type Props = BackedByBlockProps & { className?: string }

export const BackedByBlock: React.FC<Props> = ({ heading, description, supporters }) => {
  const [selected, setSelected] = useState<NonNullable<Props['supporters']>[number] | null>(null)
  const hasSupporters = Array.isArray(supporters) && supporters.length > 0

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelected(null)
    }
    if (selected) document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selected])

  return (
    <section className="bg-transparent section">
      <div className="container mx-auto px-4">
        {hasSupporters && (heading || description) && (
          <div className="mb-10 text-center">
            {heading && <h2 className="mb-2 text-2xl font-semibold text-gray-900">{heading}</h2>}
            {description && <p className="text-gray-600">{description}</p>}
          </div>
        )}
        {hasSupporters && (
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {supporters.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelected(s)}
              className="group flex flex-col items-center justify-center glass-card p-6 transition-all hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500/50 rounded-xl"
            >
              <div className="h-16 w-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                {s.logo && typeof s.logo === 'object' ? (
                  <Media resource={s.logo} imgClassName="h-full w-full object-cover" />
                ) : (
                  <div className="h-full w-full rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                    {s.name?.trim().charAt(0)}
                  </div>
                )}
              </div>
              {s.name && (
                <span className="mt-2 text-xs sm:text-sm text-gray-700 text-center line-clamp-2">
                  {s.name}
                </span>
              )}
            </button>
          ))}
        </div>
        )}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          />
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
                  {selected.logo && typeof selected.logo === 'object' ? (
                    <Media resource={selected.logo} imgClassName="h-full w-full object-cover" />
                  ) : (
                    <div className="h-full w-full rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-2xl font-semibold">
                      {selected.name?.trim().charAt(0)}
                    </div>
                  )}
                </div>
                {selected.name && (
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{selected.name}</h3>
                )}
                {selected.description && (
                  <p className="mt-2 text-sm text-gray-700 whitespace-pre-line">{selected.description}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )}


