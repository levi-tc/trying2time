import type { Block } from 'payload'

export const Photos: Block = {
  slug: 'photos',
  interfaceName: 'PhotosBlock',
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
        {
          name: 'alt',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}



