import React from 'react'

import type { PartnersBlock as PartnersBlockProps } from '@/payload-types'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Media } from '@/components/Media'

type Props = PartnersBlockProps & { className?: string }

export const PartnersBlock: React.FC<Props> = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <div className="container section">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <Card className="glass-card text-center transition-all hover:shadow-lg" key={i}>
            <CardHeader>
              {item.logo && typeof item.logo === 'object' && (
                <div className="mx-auto mb-4 h-16 w-16">
                  <Media resource={item.logo} className="h-full w-full object-contain" />
                </div>
              )}
              <CardTitle className="text-lg">{item.name}</CardTitle>
              {item.description && <CardDescription>{item.description}</CardDescription>}
            </CardHeader>
            {item.website && (
              <CardContent className="pt-0">
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  Vizitează site-ul
                </a>
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}



