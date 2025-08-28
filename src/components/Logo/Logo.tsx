import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

export const Logo: React.FC<Props> = ({ className, loading = 'lazy', priority = 'low' }) => {
  return (
    /* eslint-disable @next/next/no-img-element */
    <img
      alt="Antidrog"
      src="/logo_black.png"
      width={200}
      height={40}
      loading={loading}
      fetchPriority={priority}
      decoding="async"
      className={clsx('h-8 w-auto', className)}
    />
  )
}
