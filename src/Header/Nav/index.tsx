'use client'

import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import Link from 'next/link'
import { Menu } from 'lucide-react'

export const HeaderNav: React.FC<{ data: HeaderType }> = () => {
  // Fixed links only to avoid duplicates

  return (
    <nav className="flex gap-5 items-center">
      <Link href="/posts" className="hidden md:inline font-medium text-gray-700 hover:text-[hsl(8,99%,65%)]">
        Posts
      </Link>
      <Link href="/galerie" className="hidden md:inline font-medium text-gray-700 hover:text-[hsl(8,99%,65%)]">
        Galerie
      </Link>
      <Link href="/despre-noi" className="hidden md:inline font-medium text-gray-700 hover:text-[hsl(8,99%,65%)]">
        Despre noi
      </Link>
      <Link href="/contact" className="hidden md:inline font-medium text-gray-700 hover:text-[hsl(8,99%,65%)]">
        Contact
      </Link>
      <button
        aria-label="Open menu"
        className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:bg-card"
        onClick={() => {
          const el = document.getElementById('mobile-nav')
          if (el) {
            const isHidden = el.classList.contains('hidden')
            el.classList.toggle('hidden')
            try {
              document.documentElement.style.overflow = isHidden ? 'hidden' : ''
            } catch {}
          }
        }}
      >
        <Menu className="w-5" />
      </button>
    </nav>
  )
}
