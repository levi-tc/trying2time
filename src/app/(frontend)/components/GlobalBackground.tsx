'use client'

import React, { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function GlobalBackground() {
  const { scrollYProgress } = useScroll()
  // Subtle parallax distances
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 90])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 70])
  const y4 = useTransform(scrollYProgress, [0, 1], [0, -60])
  const yCenter = useTransform(scrollYProgress, [0, 1], [0, 80])

  // Avoid hydration mismatch by deferring motion styles until mounted
  const [mounted, setMounted] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      setPrefersReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    } catch {}
  }, [])

  const animate = mounted && !prefersReducedMotion

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        aria-hidden
        style={animate ? { y: y1 } : undefined}
        className="absolute left-[-12rem] top-[-12rem] h-[22rem] w-[22rem] rounded-full bg-[hsl(210,100%,86%)]/80 blur-3xl will-change-transform"
      />
      <motion.div
        aria-hidden
        style={animate ? { y: y2 } : undefined}
        className="absolute right-[-10rem] bottom-[-10rem] h-[24rem] w-[24rem] rounded-full bg-[hsl(20,98%,70%)]/80 blur-3xl will-change-transform"
      />
      <motion.div aria-hidden style={animate ? { y: yCenter } : undefined}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[34rem] w-[34rem] rounded-full bg-[hsl(36,98%,77%)]/35 blur-2xl" />
      <motion.div aria-hidden style={animate ? { y: y3 } : undefined}
        className="absolute left-[10%] top-1/3 h-[18rem] w-[18rem] rounded-full bg-[hsl(210,100%,86%)]/50 blur-3xl" />
      <motion.div aria-hidden style={animate ? { y: y4 } : undefined}
        className="absolute right-[8%] top-[20%] h-[16rem] w-[16rem] rounded-full bg-[hsl(8,99%,65%)]/35 blur-3xl" />
    </div>
  )
}


