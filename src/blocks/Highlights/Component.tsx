import React from 'react'

import type { HighlightsBlock as HighlightsBlockProps } from '@/payload-types'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'

type Props = HighlightsBlockProps & { className?: string }

export const HighlightsBlock: React.FC<Props> = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <div className="container section">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <Card className="glass-card" key={i}>
            <CardHeader>
              <CardTitle className="text-lg">{item.title}</CardTitle>
              {item.description && <CardDescription>{item.description}</CardDescription>}
            </CardHeader>
            {item.richText && (
              <CardContent className="pt-0 text-muted-foreground">
                <RichText data={item.richText} enableGutter={false} />
              </CardContent>
            )}
            {item.link?.url || item.link?.reference ? (
              <CardContent className="pt-0">
                <CMSLink appearance="link" {...item.link}>
                  Mai mult
                </CMSLink>
              </CardContent>
            ) : null}
          </Card>
        ))}
      </div>
    </div>
  )
}





