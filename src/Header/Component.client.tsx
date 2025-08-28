'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { X } from 'lucide-react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  /* Storing the value in a useState to avoid hydration errors */
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [headerTheme])

  return (
    <header className="relative z-20 mt-3" {...(theme ? { 'data-theme': theme } : {})}>
      <div className="container">
        <div className="glass-strong rounded-2xl px-5 py-4 flex justify-between items-center shadow-lg border border-white/30">
          <Link href="/">
            <Logo loading="eager" priority="high" />
          </Link>
          <HeaderNav data={data} />
        </div>
        <div
          id="mobile-nav"
          className="md:hidden hidden fixed inset-0 z-40"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => document.getElementById('mobile-nav')?.classList.add('hidden')}
          />
          <div className="absolute inset-0 bg-background px-6 py-6 flex flex-col">
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => {
                document.getElementById('mobile-nav')?.classList.add('hidden')
              }}>
                <Logo loading="eager" priority="high" />
              </Link>
              <button
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border hover:bg-card"
                onClick={() => document.getElementById('mobile-nav')?.classList.add('hidden')}
              >
                <X className="w-5" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-6">
              <Link href="/posts" className="text-2xl font-semibold" onClick={() => document.getElementById('mobile-nav')?.classList.add('hidden')}>
                Posts
              </Link>
              <Link href="/galerie" className="text-2xl font-semibold" onClick={() => document.getElementById('mobile-nav')?.classList.add('hidden')}>
                Galerie
              </Link>
              <Link href="/despre-noi" className="text-2xl font-semibold" onClick={() => document.getElementById('mobile-nav')?.classList.add('hidden')}>
                Despre noi
              </Link>
              <Link href="/contact" className="text-2xl font-semibold" onClick={() => document.getElementById('mobile-nav')?.classList.add('hidden')}>
                Contact
              </Link>
            </nav>
            <div className="mt-auto text-sm text-muted-foreground">© {new Date().getFullYear()} Asociația Antidrog</div>
          </div>
        </div>
      </div>
    </header>
  )
}
