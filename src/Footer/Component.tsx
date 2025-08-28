import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

// import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
// import { CMSLink } from '@/components/Link'
// import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  const _footerData: Footer = await getCachedGlobal('footer', 1)()

  // const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto bg-transparent text-black pt-4">
      <div className="container py-12">
        <div className="glass rounded-3xl p-8 text-center">
          <h2 className="mb-3 text-2xl font-bold">Contactează-ne</h2>
          <p className="mb-6 text-base text-black/70">Suntem aici să ajutăm. Scrie-ne și îți răspundem cât mai curând.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="rounded-xl px-5 py-2 border border-black/30 text-black/80 hover:bg-black/5 glass">
              Trimite mesaj
            </Link>
            <Link href="/donate" className="rounded-xl px-5 py-2 border border-black/30 text-black/80 hover:bg-black/5 glass">
              Susține misiunea
            </Link>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center">
          <p className="text-sm text-black/60">&copy; {new Date().getFullYear()} Asociația „Drogurile ucid visurile copiilor”</p>
        </div>
      </div>
    </footer>
  )
}
