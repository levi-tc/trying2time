import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { HighlightsBlock } from '@/blocks/Highlights/Component'
import { TestimonialsBlock } from '@/blocks/Testimonials/Component'
import { PartnersBlock } from '@/blocks/Partners/Component'
import { PhotosBlock } from '@/blocks/Photos/Component'
import { TeamBlock } from '@/blocks/Team/Component'
import { BackedByBlock } from '@/blocks/BackedBy/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  faq: FAQBlock,
  highlights: HighlightsBlock,
  testimonials: TestimonialsBlock,
  partners: PartnersBlock,
  photos: PhotosBlock,
  team: TeamBlock,
  backedBy: BackedByBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className="section" key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
