import React from 'react'

import type { FAQBlock as FAQBlockProps } from '@/payload-types'

import * as Accordion from '@radix-ui/react-accordion'
import RichText from '@/components/RichText'

type Props = FAQBlockProps & { className?: string }

export const FAQBlock: React.FC<Props> = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <div className="container section">
      <div className="mx-auto max-w-3xl glass-card p-2 md:p-4">
        <Accordion.Root className="w-full" collapsible type="single">
          {items.map((item, i) => {
            const id = `faq-${i}`
            return (
              <Accordion.Item className="border-b border-border last:border-0" key={id} value={id}>
                <Accordion.Header>
                  <Accordion.Trigger className="flex w-full items-center justify-between py-4 text-left font-medium hover:bg-card px-2 rounded-lg">
                    {item.question}
                    <span className="ml-4 text-muted-foreground">+</span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="pb-4 text-muted-foreground px-2">
                  {item.answer && <RichText data={item.answer} enableGutter={false} />}
                </Accordion.Content>
              </Accordion.Item>
            )
          })}
        </Accordion.Root>
      </div>
    </div>
  )
}





