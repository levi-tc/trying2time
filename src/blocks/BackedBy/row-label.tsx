'use client'

import type { BackedByBlock } from '@/payload-types'
import type { RowLabelProps } from '@payloadcms/ui'
import { useRowLabel } from '@payloadcms/ui'
import React from 'react'

export const BackedByRowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<NonNullable<BackedByBlock['supporters']>[number]>()

  const label = data?.data?.name
    ? `Supporter ${data.rowNumber !== undefined ? data.rowNumber + 1 : ''}: ${data.data.name}`
    : `Supporter ${data.rowNumber !== undefined ? data.rowNumber + 1 : ''}`

  return <div>{label}</div>
}


