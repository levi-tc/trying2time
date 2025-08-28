import React from 'react'

import type { TestimonialsBlock as TestimonialsBlockProps } from '@/payload-types'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import RichText from '@/components/RichText'

type Props = TestimonialsBlockProps & { className?: string }

export const TestimonialsBlock: React.FC<Props> = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <div className="container section">
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <Card className="glass-card" key={i}>
            <CardHeader>
              <CardTitle className="text-base">{item.author}</CardTitle>
              {item.meta && <CardDescription>{item.meta}</CardDescription>}
            </CardHeader>
            <CardContent className="pt-0 text-muted-foreground">
              {item.quote && <RichText data={item.quote} enableGutter={false} />}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}





