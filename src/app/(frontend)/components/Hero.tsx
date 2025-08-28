'use client'

import Link from 'next/link'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Media } from '@/components/Media'
import type { Media as PayloadMedia } from '@/payload-types'
import React from 'react'

export function HeroSection({ media }: { media?: PayloadMedia | number | null }) {
  const sectionRef = React.useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 24])

  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false)
  React.useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPrefersReducedMotion(true)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-transparent min-h-[100dvh]">

      <div className="container relative mx-auto flex min-h-[100dvh] flex-col px-4">
        <div className="flex flex-1 items-center">
          <div className="mx-auto grid w-full max-w-6xl items-center justify-center gap-10 md:grid-cols-2 transform-gpu translate-y-0 md:-translate-y-[6vh] lg:-translate-y-[8vh]">
            <motion.div
              className="order-2 md:order-1"
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut', staggerChildren: 0.08 } },
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
            >
              <motion.h1
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl"
              >
                Suntem alături de tine{' '}
                <span className="text-[hsl(8,99%,65%)]">la fiecare pas</span>
              </motion.h1>
              <motion.p
                variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
                className="mb-8 max-w-xl text-lg leading-8 text-gray-600"
              >
                Primește sprijin gratuit și confidențial pentru prevenirea consumului de droguri. Suntem aici
                să te ajutăm să iei decizii sănătoase pentru viitorul tău.
              </motion.p>
              <motion.div variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }} className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-xl" asChild>
                  <Link href="/contact">Vorbește cu noi</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[hsl(204,100%,92%)] text-blue-700 hover:bg-[hsl(204,100%,92%)]/60 rounded-xl"
                  asChild
                >
                  <Link href="/posts">Află mai mult</Link>
                </Button>
              </motion.div>
            </motion.div>

            <div className="order-1 md:order-2">
              <HeroMedia media={typeof media === 'object' ? (media as PayloadMedia) : null} mediaY={prefersReducedMotion ? undefined : mediaY} />
            </div>
          </div>
        </div>

        {/* <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 mt-6 flex items-center justify-center"
        >
          <div className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-600 shadow-sm">
            Derulează pentru a explora
          </div>
        </motion.div> */}
      </div>
    </section>
  )
}

type HeroMediaProps = { media?: PayloadMedia | null; mediaY?: MotionValue | undefined }

function HeroMedia({ media, mediaY }: HeroMediaProps) {
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const rX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const rY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - bounds.left) / bounds.width
    const py = (e.clientY - bounds.top) / bounds.height
    // Tilt up to ~6 degrees
    rotateX.set((0.5 - py) * 6)
    rotateY.set((px - 0.5) * 6)
  }

  const handleLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      className="[&>*]:mx-auto"
      style={mediaY ? { y: mediaY } : undefined}
    >
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
        className="relative mx-auto w-full max-w-[640px] rounded-3xl border border-gray-200 bg-white p-2 shadow-xl will-change-transform"
      >
        <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl">
          {(() => {
            const resource: Partial<PayloadMedia> = media && typeof media === 'object'
              ? (media as PayloadMedia)
              : {
                  id: 0,
                  alt: 'Imagine erou',
                  filename: 'heroimage1.jpg',
                  mimeType: 'image/jpeg',
                  sizes: {},
                  url: '/heroimage1.jpg',
                  updatedAt: '',
                  createdAt: '',
                }
            return (
              <Media
                className="h-full w-full"
                fill
                priority
                pictureClassName="relative block h-full w-full"
                imgClassName="object-cover"
                resource={resource as PayloadMedia}
              />
            )
          })()}
        </div>
      </motion.div>
    </motion.div>
  )
}


