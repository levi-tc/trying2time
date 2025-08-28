import type { BannerBlock as BannerBlockProps } from 'src/payload-types'

import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'

type Props = {
  className?: string
} & BannerBlockProps

export const BannerBlock: React.FC<Props> = ({ className, content, style }) => {
  return (
    <div className={cn('container section', className)}>
      <div
        className={cn(
          'rounded-2xl p-5 md:p-6 flex items-center shadow-sm',
          {
            'glass-card': style === 'info',
            'border border-error bg-error/30': style === 'error',
            'border border-success bg-success/30': style === 'success',
            'border border-warning bg-warning/30': style === 'warning',
          },
        )}
      >
        <RichText data={content} enableGutter={false} enableProse={false} />
      </div>
    </div>
  )
}
